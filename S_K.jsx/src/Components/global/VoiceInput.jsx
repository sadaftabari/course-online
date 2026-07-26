import { useRef, useState } from "react";
import { pipeline, read_audio } from "@huggingface/transformers";

/**
 * برای بهترین نتیجه، این دو فونت رو در index.html یا index.css پروژه اضافه کن:
 *
 * <link rel="preconnect" href="https://fonts.googleapis.com">
 * <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
 *
 * پالت رنگی هماهنگ با برند سایت:
 *   بنفش برند: #9B0EE1
 *   آبی/تیل برند: #3C8B85
 *   قرمز صرفاً برای وضعیت خطا/توقف (سیمانتیک، نه رنگ برند)
 */

const BRAND_PURPLE = "#9B0EE1";
const BRAND_TEAL = "#3C8B85";
const DANGER = "#F0616B";

export default function VoiceInput() {
  const mediaRecorder = useRef(null);
  const chunks = useRef([]);
  const transcriberRef = useRef(null);

  const [audio, setAudio] = useState(null);
  const [recording, setRecording] = useState(false);

  const [text, setText] = useState("");
  const [answer, setAnswer] = useState("");
  const [inputText, setInputText] = useState("");

  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    mediaRecorder.current = new MediaRecorder(stream);
    chunks.current = [];

    mediaRecorder.current.ondataavailable = (e) => {
      chunks.current.push(e.data);
    };

    mediaRecorder.current.onstop = () => {
      const blob = new Blob(chunks.current, { type: "audio/webm" });
      setAudio(blob);
    };

    mediaRecorder.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorder.current.stop();
    mediaRecorder.current.stream.getTracks().forEach((track) => track.stop());
    setRecording(false);
  };

  const speak = (message) => {
    if (!("speechSynthesis" in window)) return;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "fa-IR";
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    speechSynthesis.speak(utterance);
  };

  const stopSpeak = () => {
    speechSynthesis.cancel();
    setSpeaking(false);
  };

  const askAI = async (prompt) => {
    try {
      setAiLoading(true);

      const response = await fetch(
        "https://router.huggingface.co/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_HF_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "meta-llama/Llama-3.1-8B-Instruct",
            messages: [{ role: "user", content: prompt }],
            max_tokens: 200,
          }),
        }
      );

      const data = await response.json();
      setAnswer(data.choices[0].message.content);
    } catch (error) {
      console.log(error);
    } finally {
      setAiLoading(false);
    }
  };

  const convertAudio = async () => {
    if (!audio) return;

    try {
      setLoading(true);

      if (!transcriberRef.current) {
        transcriberRef.current = await pipeline(
          "automatic-speech-recognition",
          "Xenova/whisper-tiny.en",
          { dtype: "fp32", device: "wasm" }
        );
      }

      const audioData = await read_audio(URL.createObjectURL(audio), 16000);
      const result = await transcriberRef.current(audioData);

      setText(result.text);
      await askAI(result.text);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTextSubmit = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || aiLoading) return;

    const value = inputText.trim();
    setText(value);
    setInputText("");
    await askAI(value);
  };

  return (
    <div
      dir="rtl"
      className="w-full flex items-center justify-center p-4 md:p-6 rounded-3xl overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 15% 0%, rgba(155, 14, 225, 0.18) 0%, transparent 45%), radial-gradient(circle at 100% 100%, rgba(60, 139, 133, 0.22) 0%, transparent 50%), #0B0F19",
        fontFamily: "'Vazirmatn', Tahoma, sans-serif",
      }}
    >
      <div className="w-full max-w-2xl">
        <div
          className="rounded-2xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] border"
          style={{ borderColor: "#231540", backgroundColor: "#12101F" }}
        >
          {/* نوار عنوان */}
          <div
            className="flex items-center justify-between px-4 py-3 border-b"
            style={{ backgroundColor: "#0D0B18", borderColor: "#231540" }}
          >
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: BRAND_PURPLE }} />
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: BRAND_TEAL }} />
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#C9A6F5" }} />
            </div>

            

            <span
              className="text-xs font-semibold px-2 py-1 rounded-md"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: BRAND_PURPLE,
                backgroundColor: "rgba(155, 14, 225, 0.12)",
              }}
            >
              دکتر&nbsp;کد
            </span>
          </div>

          {/* بدنهٔ اصلی */}
          <div className="p-5 md:p-8">
            {/* خوش‌آمدگویی */}
            <div className="mb-8 text-center">
          

              <h1
                className="text-2xl md:text-3xl font-extrabold leading-relaxed"
                style={{ color: "#E8ECF4" }}
              >
                به دستیار هوشمند آکادمی{" "}
                <span style={{ color: BRAND_PURPLE }}>دکتر کد</span> خوش اومدید 👋
              </h1>
              <p className="mt-2 text-sm" style={{ color: "#8A85A6" }}>
                سوالت رو با صدا بپرس یا مستقیم تایپ کن
              </p>
            </div>

            {/* ورودی صدا */}
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <button
                onClick={recording ? stopRecording : startRecording}
                className="flex-1 rounded-xl py-4 font-bold transition-all duration-200 flex items-center justify-center gap-2"
                style={{
                  backgroundColor: recording ? DANGER : BRAND_PURPLE,
                  color: "#FFFFFF",
                }}
              >
                {recording ? (
                  <>
                    <span className="flex items-end gap-[3px] h-4">
                      <span className="w-1 rounded-full bg-white animate-pulse" style={{ height: "60%" }} />
                      <span className="w-1 rounded-full bg-white animate-pulse" style={{ height: "100%", animationDelay: "150ms" }} />
                      <span className="w-1 rounded-full bg-white animate-pulse" style={{ height: "40%", animationDelay: "300ms" }} />
                      <span className="w-1 rounded-full bg-white animate-pulse" style={{ height: "80%", animationDelay: "450ms" }} />
                    </span>
                    در حال ضبط... (توقف)
                  </>
                ) : (
                  <>🎙️ شروع ضبط صدا</>
                )}
              </button>

              <button
                onClick={convertAudio}
                disabled={!audio || loading}
                className="flex-1 rounded-xl py-4 font-bold transition-all duration-200 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: !audio || loading ? "#241C36" : BRAND_TEAL,
                  color: !audio || loading ? "#7A7590" : "#FFFFFF",
                }}
              >
                {loading ? "در حال پردازش صدا..." : "ارسال صدا"}
              </button>
            </div>

            {audio && (
              <div className="mb-5">
                <audio controls src={URL.createObjectURL(audio)} className="w-full rounded-lg" />
              </div>
            )}

            {/* جداکننده */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px" style={{ backgroundColor: "#231540" }} />
              <span
                className="text-xs"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "#8A85A6" }}
              >
                یا تایپ کن
              </span>
              <div className="flex-1 h-px" style={{ backgroundColor: "#231540" }} />
            </div>

            {/* ورودی متنی */}
            <form onSubmit={handleTextSubmit} className="flex gap-2 mb-2">
              <div
                className="flex-1 flex items-center rounded-xl px-4 border transition-colors"
                style={{ backgroundColor: "#0D0B18", borderColor: "#231540" }}
                onFocus={(e) => (e.currentTarget.style.borderColor = BRAND_TEAL)}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#231540")}
              >
                <span
                  className="ml-2 select-none"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: BRAND_TEAL }}
                >
                  &gt;
                </span>
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="سوالت رو اینجا بنویس..."
                  className="flex-1 bg-transparent py-4 outline-none text-sm md:text-base"
                  style={{ color: "#E8ECF4" }}
                />
              </div>

              <button
                type="submit"
                disabled={!inputText.trim() || aiLoading}
                className="px-6 rounded-xl font-bold transition-all duration-200 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: !inputText.trim() || aiLoading ? "#241C36" : BRAND_TEAL,
                  color: !inputText.trim() || aiLoading ? "#7A7590" : "#FFFFFF",
                }}
              >
                ارسال
              </button>
            </form>

            {/* متن کاربر */}
            {text && (
              <div
                className="mt-6 rounded-xl p-5 border"
                style={{ backgroundColor: "#0D0B18", borderColor: "#231540" }}
              >
                <h3
                  className="mb-3 text-xs"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: BRAND_TEAL }}
                >
                  // متن شما
                </h3>
                <p className="whitespace-pre-wrap leading-relaxed" style={{ color: "#E8ECF4" }}>
                  {text}
                </p>
              </div>
            )}

            {/* پاسخ دستیار */}
            {(answer || aiLoading) && (
              <div
                className="mt-4 rounded-xl p-5 border"
                style={{
                  backgroundColor: "rgba(155, 14, 225, 0.07)",
                  borderColor: "rgba(155, 14, 225, 0.28)",
                }}
              >
                <h3
                  className="mb-3 text-xs flex items-center gap-2"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: BRAND_PURPLE }}
                >
                  <span>$</span> پاسخ دستیار
                  {aiLoading && <span className="w-2 h-4 animate-pulse" style={{ backgroundColor: BRAND_PURPLE }} />}
                </h3>

                {aiLoading && !answer ? (
                  <p className="text-sm" style={{ color: "#8A85A6" }}>
                    در حال فکر کردن...
                  </p>
                ) : (
                  <p
                    className="whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto"
                    style={{ color: "#E8ECF4" }}
                  >
                    {answer}
                  </p>
                )}

                {answer && (
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => speak(answer)}
                      className="rounded-lg px-4 py-2 font-semibold text-sm transition-colors"
                      style={{ backgroundColor: BRAND_PURPLE, color: "#FFFFFF" }}
                    >
                      🔊 پخش صدا
                    </button>

                    {speaking && (
                      <button
                        onClick={stopSpeak}
                        className="rounded-lg px-4 py-2 font-semibold text-sm transition-colors"
                        style={{ backgroundColor: DANGER, color: "#FFFFFF" }}
                      >
                        ⏹ توقف صدا
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}