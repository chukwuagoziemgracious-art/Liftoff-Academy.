package com.abbasonhub.liftoffacademy;

import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.media.AudioAttributes;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Locale;

@CapacitorPlugin(name = "NativeSpeech")
public class NativeSpeechPlugin extends Plugin {
    private TextToSpeech engine;
    private boolean ready = false;
    private PluginCall pendingCall;
    private String pendingText = "";
    private String pendingLanguage = "en-NG";
    private float pendingRate = 0.95f;

    @Override
    public void load() {
        initializeEngine();
    }

    private synchronized void initializeEngine() {
        if (engine != null) return;
        engine = new TextToSpeech(getContext(), status -> {
            synchronized (NativeSpeechPlugin.this) {
                if (status != TextToSpeech.SUCCESS || engine == null) {
                    ready = false;
                    if (pendingCall != null) {
                        pendingCall.reject("Android text-to-speech could not initialise. Check that a speech engine is installed.");
                        pendingCall = null;
                    }
                    return;
                }
                ready = true;
                engine.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
                engine.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String utteranceId) { }
                    @Override public void onDone(String utteranceId) { emitSpeechFinished(false); }
                    @Override public void onError(String utteranceId) { emitSpeechFinished(true); }
                });
                if (pendingCall != null) {
                    PluginCall call = pendingCall;
                    String text = pendingText;
                    String language = pendingLanguage;
                    float rate = pendingRate;
                    pendingCall = null;
                    speakNow(call, text, language, rate);
                }
            }
        });
    }

    @PluginMethod
    public synchronized void speak(PluginCall call) {
        String text = call.getString("text", "").trim();
        String language = call.getString("language", "en-NG");
        Double requestedRate = call.getDouble("rate", 0.95);
        float rate = requestedRate == null ? 0.95f : Math.max(0.5f, Math.min(2.0f, requestedRate.floatValue()));
        if (text.isEmpty()) {
            call.reject("There is no chapter text to read.");
            return;
        }
        if (engine == null) initializeEngine();
        if (!ready) {
            if (pendingCall != null) pendingCall.reject("A previous read-aloud request was replaced.");
            pendingCall = call;
            pendingText = text;
            pendingLanguage = language == null ? "en-NG" : language;
            pendingRate = rate;
            return;
        }
        speakNow(call, text, language, rate);
    }

    private void speakNow(PluginCall call, String text, String language, float rate) {
        try {
            Locale locale = Locale.forLanguageTag(language == null ? "en-NG" : language);
            int languageResult = engine.setLanguage(locale);
            if (languageResult == TextToSpeech.LANG_MISSING_DATA || languageResult == TextToSpeech.LANG_NOT_SUPPORTED) languageResult = engine.setLanguage(Locale.UK);
            if (languageResult == TextToSpeech.LANG_MISSING_DATA || languageResult == TextToSpeech.LANG_NOT_SUPPORTED) languageResult = engine.setLanguage(Locale.US);
            if (languageResult == TextToSpeech.LANG_MISSING_DATA || languageResult == TextToSpeech.LANG_NOT_SUPPORTED) {
                call.reject("No English voice is installed. Enable or install a Text-to-speech engine in Android Settings.");
                return;
            }
            engine.setSpeechRate(rate);
            engine.stop();
            int result = engine.speak(text, TextToSpeech.QUEUE_FLUSH, null, "liftoff-novel-chapter");
            if (result == TextToSpeech.ERROR) {
                call.reject("Android could not start speech. Check the installed text-to-speech voice.");
                return;
            }
            call.resolve();
        } catch (Exception error) {
            call.reject("Unable to start chapter read-aloud.", error);
        }
    }

    private void emitSpeechFinished(boolean failed) {
        JSObject event = new JSObject();
        event.put("failed", failed);
        notifyListeners("speechFinished", event);
    }

    @PluginMethod
    public synchronized void stop(PluginCall call) {
        try {
            if (pendingCall != null) {
                pendingCall.reject("Read-aloud was stopped.");
                pendingCall = null;
            }
            if (engine != null) engine.stop();
            emitSpeechFinished(false);
            call.resolve();
        } catch (Exception error) {
            call.reject("Unable to stop chapter read-aloud.", error);
        }
    }

    @Override
    protected void handleOnDestroy() {
        synchronized (this) {
            if (pendingCall != null) {
                pendingCall.reject("The app closed before read-aloud could start.");
                pendingCall = null;
            }
            if (engine != null) {
                engine.stop();
                engine.shutdown();
                engine = null;
                ready = false;
            }
        }
        super.handleOnDestroy();
    }
}
