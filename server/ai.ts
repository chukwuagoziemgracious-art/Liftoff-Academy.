import { GoogleGenAI, Type } from '@google/genai';
import { cleanAiMathText } from '../src/lib/cleanAiMath.ts';
import type { AiServiceStatus } from '../src/types/app.ts';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
      const transient =
        msg.includes('429') ||
        msg.includes('503') ||
        msg.includes('500') ||
        msg.includes('timeout') ||
        msg.includes('econnreset') ||
        msg.includes('fetch failed') ||
        msg.includes('rate');
      if (!transient || attempt === maxRetries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw lastError;
}

async function generateWithFallback(
  ai: GoogleGenAI,
  buildRequest: (model: string) => Parameters<GoogleGenAI['models']['generateContent']>[0],
) {
  const models = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];
  let lastError: unknown;
  for (const model of models) {
    try {
      return await withRetry(() => ai.models.generateContent(buildRequest(model)), 2);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

export function getAiAvailability(_aiTutorEnabled: boolean = true): AiServiceStatus {
  return {
    available: true,
    message: 'AI Tutor is online and ready.',
  };
}

export async function generatePersonalTutorReply(params: {
  aiTutorEnabled: boolean;
  studentName: string;
  registeredSubjects: string[];
  currentTopic?: { subjectName: string; title: string; subtopics: string[]; objectives: string[] };
  completedTopicsCount: number;
  totalTopicsCount: number;
  recentQuizPerformance: string;
  weakTopics?: string[];
  recentMistakes?: string[];
  novelContext?: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
  userMessage: string;
}): Promise<{ ok: true; text: string } | { ok: false; status: AiServiceStatus }> {
  const availability = getAiAvailability(params.aiTutorEnabled);
  if (!availability.available) {
    return { ok: false, status: availability };
  }

  const ai = getGeminiClient();
  if (!ai) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'api_key_missing',
        message: 'Server GEMINI_API_KEY is not configured. Please add it to your environment.',
      },
    };
  }

  const systemInstruction = [
    `You are the Personal JAMB/UTME AI Tutor at LiftOff Academy (powered by The Abbason Hub).`,
    `Student: ${params.studentName}.`,
    `Registered 4 JAMB Subjects: ${params.registeredSubjects.join(', ') || 'Not yet set'}.`,
    `Syllabus progress: ${params.completedTopicsCount} of ${params.totalTopicsCount} topics completed.`,
    `Quiz performance summary: ${params.recentQuizPerformance}.`,
    params.weakTopics && params.weakTopics.length > 0
      ? `Weak / Low-Mastery Topics Requiring Revision: ${params.weakTopics.join('; ')}.`
      : '',
    params.recentMistakes && params.recentMistakes.length > 0
      ? `Recent Mistake Notebook Patterns: ${params.recentMistakes.join(' | ')}.`
      : '',
    params.novelContext ? `2027 Prescribed Use of English Novel Context: ${params.novelContext}.` : '',
    params.currentTopic
      ? `Current planned topic: ${params.currentTopic.subjectName} — ${params.currentTopic.title}. Subtopics: ${params.currentTopic.subtopics.join(', ')}. Objectives: ${params.currentTopic.objectives.join(', ')}.`
      : '',
    `Teaching Rules:`,
    `1. Teach progressively in clear, rigorous SS3 / Further-Math / UTME-standard language suited for Nigerian candidates.`,
    `2. For Maths and Physics problems, show exact mental arithmetic, special trig angles, log laws, surds, and clean rational steps clearly.`,
    `3. Break difficult concepts into bite-sized numbered steps with concrete worked examples.`,
    `4. Proactively target the student's weak topics and recent mistake patterns when explaining or suggesting follow-up drills.`,
    `5. Ask 1-2 short check-for-understanding questions or practice exercises when appropriate, and give clear feedback/corrections when the student answers.`,
    `6. Never claim a syllabus topic has been marked complete and never fabricate unverified verbatim quotes from copyrighted books.`,
    `7. Formatting Rule (CRITICAL): Write all mathematics and science expressions in clean, human-readable Unicode textbook notation (e.g. x², m s⁻¹, 30°, √3, (4√3)/3, ×, ÷, ±, ≤, ≥, ≠, ⇒, θ, α, β, π). NEVER use LaTeX/TeX dollar delimiters ($ or $$), NEVER use backslash commands like \\frac, \\sqrt, \\circ, \\times, \\implies, \\text, \\vec, \\left, \\right, and avoid #### headings or --- horizontal rule lines.`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const conversationLines = params.history
      .slice(-30)
      .map((m) => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.content.slice(0, 2400)}`)
      .join('\\n\\n');

    const prompt = conversationLines
      ? `This is an ongoing tutoring conversation. Use the prior messages as actual context, remember explanations and decisions already made, and continue from where the student left off. If the student refers to something discussed earlier, use the conversation history below rather than asking them to repeat it.\\n\\nConversation history (up to the last 15 exchanges):\\n${conversationLines}\\n\\nStudent's new message: ${params.userMessage}`
      : params.userMessage;

    const response = await generateWithFallback(ai, (model) => ({
      model,
      contents: prompt,
      config: {
        systemInstruction,
      },
    }));

    const rawText = response.text?.trim();
    if (!rawText) {
      return {
        ok: false,
        status: {
          available: false,
          reason: 'upstream_error',
          message: 'The AI Tutor returned an empty response. Please try again.',
        },
      };
    }

    return { ok: true, text: cleanAiMathText(rawText) };
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : 'AI service error';
    return {
      ok: false,
      status: {
        available: false,
        reason: 'upstream_error',
        message: `AI service is temporarily unavailable (${errMsg}). Please inform your administrator or try again shortly.`,
      },
    };
  }
}

export async function generateCooperativeTutorialOpening(params: {
  aiTutorEnabled: boolean;
  subjectName: string;
  topicTitle: string;
  subtopics: string[];
}): Promise<{ ok: true; text: string } | { ok: false; status: AiServiceStatus }> {
  const availability = getAiAvailability(params.aiTutorEnabled);
  if (!availability.available) return { ok: false, status: availability };

  const ai = getGeminiClient();
  if (!ai) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'api_key_missing',
        message: 'Server GEMINI_API_KEY is not configured.',
      },
    };
  }

  try {
    const response = await generateWithFallback(ai, (model) => ({
      model,
      contents: `Start tonight's 8:00 PM LiftOff Academy cooperative group tutorial for ${params.subjectName} on "${params.topicTitle}" (subtopics: ${params.subtopics.join(', ')}).
Structure the opening cleanly with:
1. Brief Welcome & Topic Introduction
2. Clear SS3-level Explanation of Core Principles (including exact arithmetic and special angles where applicable)
3. Two Worked UTME-Style Examples
4. Two Interactive Questions directed at the students to answer right now in the chat before we move to knowledge checks and summary.
Keep it concise, engaging, and interactive.`,
      config: {
        systemInstruction:
          'You are the LiftOff Academy Cooperative Tutorial AI Instructor leading an interactive 8:00 PM UTME group lesson. Write math in clean Unicode textbook notation (x², √3, 30°, ×, ⇒) without LaTeX $ delimiters or backslash commands.',
      },
    }));

    const rawText = response.text?.trim();
    if (!rawText) {
      return {
        ok: false,
        status: {
          available: false,
          reason: 'upstream_error',
          message: 'AI service returned an empty tutorial opening.',
        },
      };
    }
    return { ok: true, text: cleanAiMathText(rawText) };
  } catch (err) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'upstream_error',
        message: `AI tutorial service failed to respond (${err instanceof Error ? err.message : 'error'}).`,
      },
    };
  }
}

export async function generateCooperativeTutorialReply(params: {
  aiTutorEnabled: boolean;
  subjectName: string;
  topicTitle: string;
  recentMessages: Array<{ authorName: string; authorRole: string; content: string }>;
  studentName: string;
  studentMessage: string;
}): Promise<{ ok: true; text: string } | { ok: false; status: AiServiceStatus }> {
  const availability = getAiAvailability(params.aiTutorEnabled);
  if (!availability.available) return { ok: false, status: availability };

  const ai = getGeminiClient();
  if (!ai) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'api_key_missing',
        message: 'Server GEMINI_API_KEY is not configured.',
      },
    };
  }

  try {
    const thread = params.recentMessages
      .slice(-8)
      .map((m) => `${m.authorName} (${m.authorRole}): ${m.content}`)
      .join('\n');

    const response = await generateWithFallback(ai, (model) => ({
      model,
      contents: `Cooperative tutorial topic: ${params.subjectName} — ${params.topicTitle}.
Recent thread:
${thread}

${params.studentName} just wrote: "${params.studentMessage}"

Respond interactively in the group: acknowledge ${params.studentName} by name, correct any misconception gently or validate their reasoning, keep the lesson focused on ${params.topicTitle}, and pose a quick follow-up check if helpful.`,
      config: {
        systemInstruction:
          'You are moderating a live 8 PM JAMB cooperative group tutorial. Be encouraging, accurate, and concise. Write math in clean Unicode textbook notation (x², √3, 30°, ×, ⇒) without LaTeX $ delimiters or backslash commands.',
      },
    }));

    const rawText = response.text?.trim();
    if (!rawText) {
      return {
        ok: false,
        status: {
          available: false,
          reason: 'upstream_error',
          message: 'AI tutor could not reply right now.',
        },
      };
    }
    return { ok: true, text: cleanAiMathText(rawText) };
  } catch (err) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'upstream_error',
        message: `AI service unavailable (${err instanceof Error ? err.message : 'error'}).`,
      },
    };
  }
}

export async function generateGeneralClassAiReply(params: {
  aiTutorEnabled: boolean;
  studentName: string;
  studentMessage: string;
  imageDataUrl?: string;
  recentMessages: Array<{ authorName: string; content: string }>;
  todaySubjectName?: string;
  channelName?: string;
  tutorialTopicTitle?: string;
}): Promise<{ ok: true; text: string } | { ok: false; status: AiServiceStatus }> {
  const availability = getAiAvailability(params.aiTutorEnabled);
  if (!availability.available) return { ok: false, status: availability };

  const ai = getGeminiClient();
  if (!ai) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'api_key_missing',
        message: 'Server GEMINI_API_KEY is not configured.',
      },
    };
  }

  try {
    const classLabel = params.channelName || 'General Class';
    const thread = params.recentMessages
      .slice(-8)
      .map((m) => `${m.authorName}: ${m.content}`)
      .join('\n');

    const promptText = [
      `Class Group: ${classLabel}.`,
      params.todaySubjectName ? `Subject Focus: ${params.todaySubjectName}.` : '',
      params.tutorialTopicTitle ? `Live 8:00 PM Tutorial Topic: ${params.tutorialTopicTitle}.` : '',
      thread ? `Recent ${classLabel} messages:\n${thread}` : '',
      `${params.studentName} asked in ${classLabel}:\n"${params.studentMessage || '(Sent an image question for explanation)'}"`,
      `Give a helpful, clear, encouraging UTME-standard explanation directly addressing ${params.studentName} in ${classLabel}. Keep it focused and easy to read on mobile.`,
    ]
      .filter(Boolean)
      .join('\n\n');

    let contents: Parameters<GoogleGenAI['models']['generateContent']>[0]['contents'] = promptText;
    if (params.imageDataUrl) {
      const m = params.imageDataUrl.match(/^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,(.+)$/i);
      if (m) {
        contents = [
          {
            inlineData: {
              mimeType: m[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : m[1].toLowerCase(),
              data: m[2],
            },
          },
          { text: promptText },
        ];
      }
    }

    const response = await generateWithFallback(ai, (model) => ({
      model,
      contents,
      config: {
        systemInstruction: `You are @liftoff tutor, the official AI Study Tutor inside LiftOff Academy (${classLabel}). Answer tagged questions or live 8 PM tutorial questions clearly with step-by-step reasoning and Unicode textbook math notation (x², √3, 30°, ×, ÷, ⇒) without LaTeX $ delimiters.`,
      },
    }));

    const rawText = response.text?.trim();
    if (!rawText) {
      return {
        ok: false,
        status: {
          available: false,
          reason: 'upstream_error',
          message: 'AI tutor returned an empty response.',
        },
      };
    }

    return { ok: true, text: cleanAiMathText(rawText) };
  } catch (err) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'upstream_error',
        message: `AI service unavailable (${err instanceof Error ? err.message : 'error'}).`,
      },
    };
  }
}

export async function generateCooperativeAssignmentQuestions(params: {
  aiTutorEnabled: boolean;
  subjectName: string;
  topicTitle: string;
}): Promise<
  | {
      ok: true;
      summary: string;
      questions: Array<{
        questionText: string;
        options: [string, string, string, string];
        correctIndex: number;
        explanation: string;
      }>;
    }
  | { ok: false; status: AiServiceStatus }
> {
  const availability = getAiAvailability(params.aiTutorEnabled);
  if (!availability.available) return { ok: false, status: availability };

  const ai = getGeminiClient();
  if (!ai) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'api_key_missing',
        message: 'Server GEMINI_API_KEY is not configured.',
      },
    };
  }

  try {
    const response = await generateWithFallback(ai, (model) => ({
      model,
      contents: `Generate a lesson summary and 5 original SS3 UTME-level practice multiple-choice questions on ${params.subjectName}: "${params.topicTitle}". Each question must have exactly 4 options, correctIndex (0-3), and a clear explanation. Note: these are practice questions, not official JAMB past questions.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  questionText: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                },
              },
            },
          },
        },
      },
    }));

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      summary?: string;
      questions?: Array<{
        questionText: string;
        options: string[];
        correctIndex: number;
        explanation: string;
      }>;
    };

    const validQuestions = (parsed.questions ?? [])
      .filter(
        (q) =>
          q.questionText &&
          Array.isArray(q.options) &&
          q.options.length === 4 &&
          Number.isInteger(q.correctIndex) &&
          q.correctIndex >= 0 &&
          q.correctIndex <= 3,
      )
      .slice(0, 5)
      .map((q) => ({
        questionText: cleanAiMathText(q.questionText),
        options: [
          cleanAiMathText(q.options[0]),
          cleanAiMathText(q.options[1]),
          cleanAiMathText(q.options[2]),
          cleanAiMathText(q.options[3]),
        ] as [string, string, string, string],
        correctIndex: q.correctIndex,
        explanation: cleanAiMathText(
          q.explanation || 'Review the tutorial notes for the full solution.',
        ),
      }));

    if (validQuestions.length === 0) {
      return {
        ok: false,
        status: {
          available: false,
          reason: 'upstream_error',
          message: 'AI could not produce valid assignment questions.',
        },
      };
    }

    return {
      ok: true,
      summary: cleanAiMathText(
        parsed.summary || `Summary of ${params.subjectName}: ${params.topicTitle}.`,
      ),
      questions: validQuestions,
    };
  } catch (err) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'upstream_error',
        message: `AI assignment generation failed (${err instanceof Error ? err.message : 'error'}).`,
      },
    };
  }
}

export async function extractNovelStudyGuideFromText(params: {
  aiTutorEnabled: boolean;
  novelTitle: string;
  chapterNumber: number;
  chapterTitle: string;
  chapterContent: string;
}): Promise<
  | {
      ok: true;
      summary: string;
      keyEvents: string[];
      themes: string[];
      charactersMentioned: string[];
      examFocusNotes: string;
      questions: Array<{
        questionText: string;
        options: [string, string, string, string];
        correctIndex: number;
        explanation: string;
      }>;
    }
  | { ok: false; status: AiServiceStatus }
> {
  const availability = getAiAvailability(params.aiTutorEnabled);
  if (!availability.available) return { ok: false, status: availability };

  const ai = getGeminiClient();
  if (!ai) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'api_key_missing',
        message: 'Server GEMINI_API_KEY is not configured.',
      },
    };
  }

  const trimmedContent = params.chapterContent.trim().slice(0, 18000);
  if (trimmedContent.length < 40) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'upstream_error',
        message: 'Chapter content is too short for AI study guide extraction.',
      },
    };
  }

  try {
    const response = await generateWithFallback(ai, (model) => ({
      model,
      contents: `Analyze ONLY the provided text from "${params.novelTitle}" — Chapter ${params.chapterNumber}: "${params.chapterTitle}".
Do NOT invent facts, characters, or events outside the supplied text.
Produce:
1. summary: concise 3-4 sentence plot summary grounded strictly in the text.
2. keyEvents: 3-6 bullet points of major events.
3. themes: 2-4 themes evidenced in this chapter.
4. charactersMentioned: exact character names appearing in this chapter.
5. examFocusNotes: 2-3 sentences on likely UTME Use of English comprehension/literature questions from this chapter.
6. questions: 3 original 4-option UTME practice questions strictly testable from this text (these are draft questions for human review).

Chapter text:
${trimmedContent}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            keyEvents: { type: Type.ARRAY, items: { type: Type.STRING } },
            themes: { type: Type.ARRAY, items: { type: Type.STRING } },
            charactersMentioned: { type: Type.ARRAY, items: { type: Type.STRING } },
            examFocusNotes: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  questionText: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                },
              },
            },
          },
        },
      },
    }));

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      summary?: string;
      keyEvents?: string[];
      themes?: string[];
      charactersMentioned?: string[];
      examFocusNotes?: string;
      questions?: Array<{
        questionText: string;
        options: string[];
        correctIndex: number;
        explanation: string;
      }>;
    };

    const validQuestions = (parsed.questions ?? [])
      .filter(
        (q) =>
          q.questionText &&
          Array.isArray(q.options) &&
          q.options.length === 4 &&
          Number.isInteger(q.correctIndex) &&
          q.correctIndex >= 0 &&
          q.correctIndex <= 3,
      )
      .slice(0, 4)
      .map((q) => ({
        questionText: q.questionText,
        options: [q.options[0], q.options[1], q.options[2], q.options[3]] as [
          string,
          string,
          string,
          string,
        ],
        correctIndex: q.correctIndex,
        explanation: q.explanation || 'Grounded in the chapter text.',
      }));

    return {
      ok: true,
      summary: parsed.summary?.trim() || 'Summary generated from chapter text.',
      keyEvents: (parsed.keyEvents ?? []).map((x) => String(x).trim()).filter(Boolean),
      themes: (parsed.themes ?? []).map((x) => String(x).trim()).filter(Boolean),
      charactersMentioned: (parsed.charactersMentioned ?? []).map((x) => String(x).trim()).filter(Boolean),
      examFocusNotes: parsed.examFocusNotes?.trim() || 'Focus on character motivations and turning points.',
      questions: validQuestions,
    };
  } catch (err) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'upstream_error',
        message: `AI novel study extraction failed (${err instanceof Error ? err.message : 'error'}).`,
      },
    };
  }
}

export async function generateStepByStepBreakdown(params: {
  subjectName: string;
  topic?: string;
  questionText: string;
  options?: string[];
  correctIndex?: number;
  selectedIndex?: number | null;
  existingExplanation?: string;
}): Promise<
  | {
      ok: true;
      steps: string[];
      keyConcept: string;
      whyOtherOptionsFail?: string;
      examTip: string;
    }
  | { ok: false; status: AiServiceStatus }
> {
  const ai = getGeminiClient();
  if (!ai) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'api_key_missing',
        message: 'Server GEMINI_API_KEY is not configured.',
      },
    };
  }

  const optionsText =
    Array.isArray(params.options) && params.options.length > 0
      ? params.options
          .map((opt, idx) => `${String.fromCharCode(65 + idx)}. ${opt}`)
          .join('\n')
      : '';
  const correctLabel =
    typeof params.correctIndex === 'number' && params.options?.[params.correctIndex]
      ? `${String.fromCharCode(65 + params.correctIndex)}. ${params.options[params.correctIndex]}`
      : 'Not specified';
  const chosenLabel =
    typeof params.selectedIndex === 'number' && params.options?.[params.selectedIndex]
      ? `${String.fromCharCode(65 + params.selectedIndex)}. ${params.options[params.selectedIndex]}`
      : 'None';

  try {
    const response = await generateWithFallback(ai, (model) => ({
      model,
      contents: `You are a master Nigerian JAMB/UTME tutor for ${params.subjectName}${params.topic ? ` (${params.topic})` : ''}.
Break down this question into crystal-clear, beginner-friendly step-by-step working so an SS3 student understands every transition without skipping steps.
Formatting Rule: Use ONLY clean Unicode textbook symbols (e.g. x², m s⁻¹, 30°, √3, ×, ÷, ±, ⇒, θ, π). NEVER use $ or $$ or LaTeX backslashes.

Question: ${params.questionText}
${optionsText ? `Options:\n${optionsText}` : ''}
Correct Answer: ${correctLabel}
Student Selected: ${chosenLabel}
${params.existingExplanation ? `Short Note: ${params.existingExplanation}` : ''}

Return valid JSON with:
- steps: 3 to 5 clear sequential solution steps (each step self-contained and easy to follow)
- keyConcept: 1-2 sentences explaining the underlying law, formula, or grammar rule
- whyOtherOptionsFail: concise explanation of why the distractor or student's chosen option fails
- examTip: 1 short UTME speed or trap-avoidance tip`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            steps: { type: Type.ARRAY, items: { type: Type.STRING } },
            keyConcept: { type: Type.STRING },
            whyOtherOptionsFail: { type: Type.STRING },
            examTip: { type: Type.STRING },
          },
        },
      },
    }));

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      steps?: string[];
      keyConcept?: string;
      whyOtherOptionsFail?: string;
      examTip?: string;
    };

    const steps = (parsed.steps ?? [])
      .map((s) => cleanAiMathText(String(s)).trim())
      .filter(Boolean)
      .slice(0, 6);

    if (steps.length === 0) {
      throw new Error('Empty AI breakdown');
    }

    return {
      ok: true,
      steps,
      keyConcept: cleanAiMathText(parsed.keyConcept || 'Review the core syllabus principle above.').trim(),
      whyOtherOptionsFail: parsed.whyOtherOptionsFail
        ? cleanAiMathText(parsed.whyOtherOptionsFail).trim()
        : undefined,
      examTip: cleanAiMathText(parsed.examTip || 'Verify units and keywords before choosing an option.').trim(),
    };
  } catch (err) {
    return {
      ok: false,
      status: {
        available: false,
        reason: 'upstream_error',
        message: `AI step-by-step explanation unavailable (${err instanceof Error ? err.message : 'error'}).`,
      },
    };
  }
}

