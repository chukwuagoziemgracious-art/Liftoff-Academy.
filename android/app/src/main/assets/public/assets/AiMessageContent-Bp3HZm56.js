import { E as require_jsx_runtime } from "./index-Df1FCJhi.js";
// src/lib/cleanAiMath.ts
var SUPERSCRIPT_MAP = {
	"0": "⁰",
	"1": "¹",
	"2": "²",
	"3": "³",
	"4": "⁴",
	"5": "⁵",
	"6": "⁶",
	"7": "⁷",
	"8": "⁸",
	"9": "⁹",
	"+": "⁺",
	"-": "⁻",
	"−": "⁻",
	"=": "⁼",
	"(": "⁽",
	")": "⁾",
	a: "ᵃ",
	b: "ᵇ",
	c: "ᶜ",
	d: "ᵈ",
	e: "ᵉ",
	f: "ᶠ",
	g: "ᵍ",
	h: "ʰ",
	i: "ⁱ",
	j: "ʲ",
	k: "ᵏ",
	l: "ˡ",
	m: "ᵐ",
	n: "ⁿ",
	o: "ᵒ",
	p: "ᵖ",
	r: "ʳ",
	s: "ˢ",
	t: "ᵗ",
	u: "ᵘ",
	v: "ᵛ",
	w: "ʷ",
	x: "ˣ",
	y: "ʸ",
	z: "ᶻ"
};
var SUBSCRIPT_MAP = {
	"0": "₀",
	"1": "₁",
	"2": "₂",
	"3": "₃",
	"4": "₄",
	"5": "₅",
	"6": "₆",
	"7": "₇",
	"8": "₈",
	"9": "₉",
	"+": "₊",
	"-": "₋",
	"=": "₌",
	"(": "₍",
	")": "₎",
	a: "ₐ",
	e: "ₑ",
	h: "ₕ",
	i: "ᵢ",
	j: "ⱼ",
	k: "ₖ",
	l: "ₗ",
	m: "ₘ",
	n: "ₙ",
	o: "ₒ",
	p: "ₚ",
	r: "ᵣ",
	s: "ₛ",
	t: "ₜ",
	u: "ᵤ",
	v: "ᵥ",
	x: "ₓ"
};
function toSuperscript(expr) {
	const cleaned = expr.trim();
	if (!cleaned) return "";
	const mapped = [...cleaned].map((ch) => SUPERSCRIPT_MAP[ch] ?? null);
	if (mapped.every((m) => m !== null)) return mapped.join("");
	return cleaned.length === 1 ? `^${cleaned}` : `^(${cleaned})`;
}
function toSubscript(expr) {
	const cleaned = expr.trim();
	if (!cleaned) return "";
	if (/^[0-9]+$/.test(cleaned)) return [...cleaned].map((ch) => SUBSCRIPT_MAP[ch] ?? ch).join("");
	if (!cleaned.includes("'") && /^[a-z0-9]{1,3}$/.test(cleaned) && [...cleaned].every((ch) => ch in SUBSCRIPT_MAP)) return [...cleaned].map((ch) => SUBSCRIPT_MAP[ch]).join("");
	return `(${cleaned})`;
}
function readBalancedBraces(input, startIndex) {
	if (input[startIndex] !== "{") return null;
	let depth = 0;
	for (let i = startIndex; i < input.length; i += 1) if (input[i] === "{") depth += 1;
	else if (input[i] === "}") {
		depth -= 1;
		if (depth === 0) return {
			content: input.slice(startIndex + 1, i),
			nextIndex: i + 1
		};
	}
	return null;
}
function replaceLatexCommandWithOneArg(input, command, formatter) {
	let out = input;
	const token = `\\${command}`;
	let idx = out.indexOf(token);
	while (idx !== -1) {
		let cursor = idx + token.length;
		while (cursor < out.length && out[cursor] === " ") cursor += 1;
		const braced = readBalancedBraces(out, cursor);
		if (!braced) {
			idx = out.indexOf(token, idx + token.length);
			continue;
		}
		const replacement = formatter(braced.content);
		out = out.slice(0, idx) + replacement + out.slice(braced.nextIndex);
		idx = out.indexOf(token, idx + replacement.length);
	}
	return out;
}
function replaceFractions(input) {
	let out = input;
	for (const cmd of [
		"\\dfrac",
		"\\tfrac",
		"\\frac"
	]) {
		let idx = out.indexOf(cmd);
		while (idx !== -1) {
			let cursor = idx + cmd.length;
			while (cursor < out.length && out[cursor] === " ") cursor += 1;
			const num = readBalancedBraces(out, cursor);
			if (!num) {
				idx = out.indexOf(cmd, idx + cmd.length);
				continue;
			}
			cursor = num.nextIndex;
			while (cursor < out.length && out[cursor] === " ") cursor += 1;
			const den = readBalancedBraces(out, cursor);
			if (!den) {
				idx = out.indexOf(cmd, idx + cmd.length);
				continue;
			}
			const n = replaceFractions(num.content.trim());
			const d = replaceFractions(den.content.trim());
			const simpleAtom = /^(?:\d+|[A-Za-zπθαβ]|√\d+|√[A-Za-z])$/;
			const numPart = simpleAtom.test(n) ? n : `(${n})`;
			const denPart = simpleAtom.test(d) ? d : `(${d})`;
			const prevChar = idx > 0 ? out[idx - 1] : "";
			const nextChar = den.nextIndex < out.length ? out[den.nextIndex] : "";
			const replacement = `${/\d/.test(prevChar) ? " " : ""}${numPart}/${denPart}${/[A-Za-z]/.test(nextChar) ? " " : ""}`;
			out = out.slice(0, idx) + replacement + out.slice(den.nextIndex);
			idx = out.indexOf(cmd, idx + replacement.length);
		}
	}
	return out;
}
function replaceSquareRoots(input) {
	let out = input;
	out = out.replace(/\\sqrt\[([^\]]+)\]\{([^{}]+)\}/g, (_m, n, body) => {
		const sup = toSuperscript(n);
		const inner = body.trim();
		return /^[A-Za-z0-9]$/.test(inner) ? `${sup}√${inner}` : `${sup}√(${inner})`;
	});
	let idx = out.indexOf("\\sqrt");
	while (idx !== -1) {
		let cursor = idx + 5;
		while (cursor < out.length && out[cursor] === " ") cursor += 1;
		const braced = readBalancedBraces(out, cursor);
		if (!braced) {
			idx = out.indexOf("\\sqrt", idx + 5);
			continue;
		}
		const inner = replaceSquareRoots(braced.content.trim());
		const replacement = /^[A-Za-z0-9]+$/.test(inner) ? `√${inner}` : `√(${inner})`;
		out = out.slice(0, idx) + replacement + out.slice(braced.nextIndex);
		idx = out.indexOf("\\sqrt", idx + replacement.length);
	}
	return out;
}
var TEX_SYMBOL_REPLACEMENTS = [
	[/\\left\s*([(\[{|.])/g, "$1"],
	[/\\right\s*([)\]}|.])/g, "$1"],
	[/\\left\s*\\\{/g, "{"],
	[/\\right\s*\\\}/g, "}"],
	[/\\left\s*/g, ""],
	[/\\right\s*/g, ""],
	[/\\qquad/g, "  "],
	[/\\quad/g, " "],
	[/\\[,;:!]/g, " "],
	[/\^\s*\\circ/g, "°"],
	[/\\circ/g, "°"],
	[/\\degree/g, "°"],
	[/\\times/g, " × "],
	[/\\cdot/g, " · "],
	[/\\div/g, " ÷ "],
	[/\\pm/g, " ± "],
	[/\\mp/g, " ∓ "],
	[/\\implies/g, " ⇒ "],
	[/\\Longrightarrow/g, " ⇒ "],
	[/\\Rightarrow/g, " ⇒ "],
	[/\\iff/g, " ⇔ "],
	[/\\Leftrightarrow/g, " ⇔ "],
	[/\\rightarrow/g, " → "],
	[/\\to(?![A-Za-z])/g, " → "],
	[/\\leftarrow/g, " ← "],
	[/\\neq|\\ne(?![A-Za-z])/g, " ≠ "],
	[/\\approx/g, " ≈ "],
	[/\\equiv/g, " ≡ "],
	[/\\leq|\\le(?![A-Za-z])/g, " ≤ "],
	[/\\geq|\\ge(?![A-Za-z])/g, " ≥ "],
	[/\\propto/g, " ∝ "],
	[/\\infty/g, "∞"],
	[/\\therefore/g, "∴ "],
	[/\\because/g, "∵ "],
	[/\\cdots|\\ldots|\\dots/g, "…"],
	[/\\alpha(?![A-Za-z])/g, "α"],
	[/\\beta(?![A-Za-z])/g, "β"],
	[/\\gamma(?![A-Za-z])/g, "γ"],
	[/\\delta(?![A-Za-z])/g, "δ"],
	[/\\Delta(?![A-Za-z])/g, "Δ"],
	[/\\varepsilon|\\epsilon(?![A-Za-z])/g, "ε"],
	[/\\theta(?![A-Za-z])/g, "θ"],
	[/\\Theta(?![A-Za-z])/g, "Θ"],
	[/\\lambda(?![A-Za-z])/g, "λ"],
	[/\\mu(?![A-Za-z])/g, "μ"],
	[/\\pi(?![A-Za-z])/g, "π"],
	[/\\rho(?![A-Za-z])/g, "ρ"],
	[/\\sigma(?![A-Za-z])/g, "σ"],
	[/\\Sigma(?![A-Za-z])/g, "Σ"],
	[/\\phi(?![A-Za-z])/g, "φ"],
	[/\\omega(?![A-Za-z])/g, "ω"],
	[/\\Omega(?![A-Za-z])/g, "Ω"],
	[/\\sin(?![A-Za-z])/g, "sin"],
	[/\\cos(?![A-Za-z])/g, "cos"],
	[/\\tan(?![A-Za-z])/g, "tan"],
	[/\\csc(?![A-Za-z])/g, "csc"],
	[/\\sec(?![A-Za-z])/g, "sec"],
	[/\\cot(?![A-Za-z])/g, "cot"],
	[/\\log(?![A-Za-z])/g, "log"],
	[/\\ln(?![A-Za-z])/g, "ln"],
	[/\\lim(?![A-Za-z])/g, "lim"],
	[/\\sum(?![A-Za-z])/g, "Σ"],
	[/\\int(?![A-Za-z])/g, "∫"],
	[/\\in(?![A-Za-z])/g, " ∈ "],
	[/\\notin(?![A-Za-z])/g, " ∉ "],
	[/\\subset(?![A-Za-z])/g, " ⊂ "],
	[/\\cup(?![A-Za-z])/g, " ∪ "],
	[/\\cap(?![A-Za-z])/g, " ∩ "],
	[/\\emptyset/g, "∅"],
	[/\\forall/g, "∀"],
	[/\\exists/g, "∃"]
];
function convertMathExpression(expr) {
	let out = expr.trim();
	for (const cmd of [
		"text",
		"mathrm",
		"mathbf",
		"mathit",
		"mathsf",
		"operatorname",
		"vec",
		"hat",
		"bar",
		"overline",
		"underline",
		"boxed"
	]) out = replaceLatexCommandWithOneArg(out, cmd, (arg) => arg);
	for (const [pattern, replacement] of TEX_SYMBOL_REPLACEMENTS) out = out.replace(pattern, replacement);
	out = replaceSquareRoots(out);
	out = replaceFractions(out);
	let supIdx = out.indexOf("^{");
	while (supIdx !== -1) {
		const braced = readBalancedBraces(out, supIdx + 1);
		if (!braced) break;
		const replacement = toSuperscript(braced.content);
		out = out.slice(0, supIdx) + replacement + out.slice(braced.nextIndex);
		supIdx = out.indexOf("^{", supIdx + replacement.length);
	}
	out = out.replace(/\^([0-9A-Za-z])/g, (_m, ch) => toSuperscript(ch));
	let subIdx = out.indexOf("_{");
	while (subIdx !== -1) {
		const braced = readBalancedBraces(out, subIdx + 1);
		if (!braced) break;
		const replacement = toSubscript(braced.content);
		out = out.slice(0, subIdx) + replacement + out.slice(braced.nextIndex);
		subIdx = out.indexOf("_{", subIdx + replacement.length);
	}
	out = out.replace(/_([0-9])/g, (_m, ch) => toSubscript(ch));
	out = out.replace(/\\([A-Za-z]+)/g, "$1");
	out = out.replace(/\s{2,}/g, " ").trim();
	out = out.replace(/\(\s+/g, "(").replace(/\s+\)/g, ")");
	return out;
}
function cleanAiMathText(raw) {
	if (!raw) return "";
	let text = raw.replace(/\r\n/g, "\n");
	text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_m, inner) => {
		return `\n${convertMathExpression(inner)}\n`;
	});
	text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_m, inner) => {
		return `\n${convertMathExpression(inner)}\n`;
	});
	text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_m, inner) => convertMathExpression(inner));
	text = text.replace(/\$([^$\n]+?)\$/g, (full, inner) => {
		if (/^\s|\s$/.test(inner)) return full;
		return convertMathExpression(inner);
	});
	text = text.split("\n").map((line) => /\\(?:frac|dfrac|tfrac|sqrt|times|cdot|circ|implies|Rightarrow|text|vec|alpha|beta|gamma|theta|pi|pm|leq|le|geq|ge|neq|ne|approx)\b/.test(line) ? convertMathExpression(line) : line).join("\n");
	text = text.replace(/\n{3,}/g, "\n\n").trim();
	return text;
}
// src/components/AiMessageContent.tsx
var import_jsx_runtime = require_jsx_runtime();
function renderInline(str) {
	return str.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g).map((part, idx) => {
		if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			className: "font-bold text-slate-900",
			children: part.slice(2, -2)
		}, idx);
		if (part.startsWith("*") && part.endsWith("*") && part.length > 2 && !part.startsWith("**")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
			className: "italic text-slate-800",
			children: part.slice(1, -1)
		}, idx);
		if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: "px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-900 font-mono text-xs",
			children: part.slice(1, -1)
		}, idx);
		return part.replace(/\*\*/g, "");
	});
}
function AiMessageContent({ text, isUser = false }) {
	if (isUser) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "whitespace-pre-wrap",
		children: text
	});
	const lines = cleanAiMathText(text).split("\n");
	const elements = [];
	let bulletBuffer = [];
	let orderedBuffer = [];
	let quoteBuffer = [];
	function flushLists() {
		if (bulletBuffer.length > 0) {
			const items = [...bulletBuffer];
			bulletBuffer = [];
			elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "my-1.5 ml-4 list-disc space-y-1.5 text-slate-800",
				children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "pl-1 leading-relaxed",
					children: renderInline(item)
				}, idx))
			}, `ul-${elements.length}`));
		}
		if (orderedBuffer.length > 0) {
			const items = [...orderedBuffer];
			orderedBuffer = [];
			elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "my-1.5 space-y-1.5 text-slate-800",
				children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2 leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-semibold text-emerald-800 shrink-0 tabular-nums",
						children: [item.num, "."]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1",
						children: renderInline(item.text)
					})]
				}, idx))
			}, `ol-${elements.length}`));
		}
	}
	function flushQuote() {
		if (quoteBuffer.length === 0) return;
		const quoteLines = [...quoteBuffer];
		quoteBuffer = [];
		elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "my-2 border-l-4 border-emerald-600 bg-emerald-50/60 rounded-r-xl px-3.5 py-2.5 space-y-1.5 text-slate-800",
			children: quoteLines.map((qLine, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "leading-relaxed",
				children: renderInline(qLine)
			}, idx))
		}, `q-${elements.length}`));
	}
	for (let i = 0; i < lines.length; i += 1) {
		const trimmed = lines[i].trim();
		if (!trimmed) {
			flushLists();
			flushQuote();
			continue;
		}
		if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
			flushLists();
			flushQuote();
			elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "border-slate-200 my-2.5" }, `hr-${i}`));
			continue;
		}
		if (trimmed.startsWith(">")) {
			flushLists();
			const inner = trimmed.replace(/^>+\s?/, "").trim();
			if (inner) quoteBuffer.push(inner);
			continue;
		}
		flushQuote();
		const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
		if (headingMatch) {
			flushLists();
			const level = headingMatch[1].length;
			const title = headingMatch[2];
			if (level <= 2) elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display font-bold text-emerald-950 text-base pt-2",
				children: renderInline(title)
			}, `h-${i}`));
			else elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "font-display font-bold text-slate-900 text-sm pt-1.5",
				children: renderInline(title)
			}, `h-${i}`));
			continue;
		}
		const bulletMatch = trimmed.match(/^(?:[-*•])\s+(.+)$/);
		if (bulletMatch) {
			if (orderedBuffer.length > 0) flushLists();
			bulletBuffer.push(bulletMatch[1]);
			continue;
		}
		const orderedMatch = trimmed.match(/^(\d+)[.)]\s+(.+)$/);
		if (orderedMatch) {
			if (bulletBuffer.length > 0) flushLists();
			orderedBuffer.push({
				num: orderedMatch[1],
				text: orderedMatch[2]
			});
			continue;
		}
		flushLists();
		elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "leading-relaxed text-slate-800",
			children: renderInline(trimmed)
		}, `p-${i}`));
	}
	flushLists();
	flushQuote();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2",
		children: elements
	});
}
export { AiMessageContent as t };
