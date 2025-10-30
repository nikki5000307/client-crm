"use client";
import React, { useEffect, useRef, useState } from "react";
import { Mic, X, Settings, Send, Sparkles } from "lucide-react";

const SpeechRecognition =
  (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

interface VoiceOption {
  name: string;
  lang: string;
  gender: "Male" | "Female" | "Unknown";
}

export default function VoicePageNavigator() {
  const [supported] = useState<boolean>(
    !!SpeechRecognition && !!window.speechSynthesis
  );
  const recognitionRef = useRef<any>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [expanded, setExpanded] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [textInput, setTextInput] = useState("");
  const [status, setStatus] = useState("Click mic to start");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] =
    useState<SpeechSynthesisVoice | null>(null);
  const [language, setLanguage] = useState<"hi-IN" | "en-IN">("hi-IN");

  // ---------- Close on outside click ----------
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node)
      ) {
        setExpanded(false);
        setShowSettings(false);
      }
    }

    if (expanded) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [expanded]);

  // ---------- Load Voices ----------
  useEffect(() => {
    const savedVoiceName = sessionStorage.getItem("assistantVoice");
    const savedLang =
      (sessionStorage.getItem("assistantLang") as "hi-IN" | "en-IN") || "hi-IN";
    setLanguage(savedLang);

    function loadVoices() {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);

      if (list.length) {
        const saved = list.find((v) => v.name === savedVoiceName);
        const def =
          saved ||
          list.find((v) => v.lang.startsWith("hi")) ||
          list.find((v) => v.lang.startsWith("en-IN")) ||
          list[0];
        setSelectedVoice(def || null);
      }
    }

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // ---------- Localized text ----------
  const text = {
    title: language === "en-IN" ? "Voice Assistant" : "Voice Assistant",
    listening: language === "en-IN" ? "🎧 Listening..." : "🎧 सुन रहा हूँ...",
    speak: language === "en-IN" ? "🎙️ Speak" : "🎙️ बोलिए",
    status: language === "en-IN" ? "Click mic to start" : "Click mic to start",
    youSaid: language === "en-IN" ? "You said:" : "आपने कहा:",
    trySaying:
      language === "en-IN" ? "Try saying:" : "Try saying (मिश्र भाषा में):",
    placeholder:
      language === "en-IN"
        ? "Type your command here... (Press Enter to send)"
        : "अपना कमांड यहाँ लिखें... (भेजने के लिए Enter दबाएं)",
    commands:
      language === "en-IN"
        ? [
            "Open dashboard",
            "Show transactions",
            "Open accounts",
            "Open settings",
          ]
        : [
            "डैशबोर्ड खोलो / Open dashboard",
            "ट्रांजेक्शन दिखाओ / Show transactions",
            "अकाउंट खोलो / Open accounts",
            "सेटिंग खोलो / Open settings",
          ],
    listeningStatus:
      language === "en-IN" ? "Listening... Speak now" : "Listening... बोलिए",
    errorStatus: language === "en-IN" ? "Error: try again" : "Error: try again",
    readyStatus:
      language === "en-IN"
        ? "Click mic to speak again"
        : "Click mic to speak again",
  };

  // ---------- Speak ----------
  function speak(text: string) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = language === "en-IN" ? "en-IN" : "hi-IN";
    if (selectedVoice) u.voice = selectedVoice;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  // ---------- Start Listening ----------
  function startListening() {
    if (!supported) {
      const msg =
        language === "en-IN"
          ? "Your browser doesn't support voice recognition."
          : "आपका ब्राउज़र वॉइस रिकग्निशन सपोर्ट नहीं करता।";
      return speak(msg);
    }

    const r = new SpeechRecognition();
    r.lang = language;
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.continuous = false;

    r.onstart = () => {
      setListening(true);
      setStatus(text.listeningStatus);
    };

    r.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript.trim();
      setHeard(transcript);
      handleCommand(transcript.toLowerCase());
    };

    r.onerror = () => {
      setListening(false);
      setStatus(text.errorStatus);
    };

    r.onend = () => {
      setListening(false);
      setStatus(text.readyStatus);
    };

    recognitionRef.current = r;
    r.start();
  }

  // ---------- Handle Commands ----------
  function handleCommand(text: string) {
    console.log("Heard:", text);

    const actions = [
      {
        keywords: /dashboard|डैशबोर्ड|डेसबोर्ड/,
        url: "/dashboard",
        speak:
          language === "en-IN" ? "Opening dashboard." : "डैशबोर्ड खोल रहा हूँ।",
      },
      {
        keywords: /transaction|ट्रांजेक्शन|लेनदेन/,
        url: "/transfer-history",
        speak:
          language === "en-IN"
            ? "Opening transaction-history page."
            : "ट्रांजेक्शन-history पेज खोल रहा हूँ।",
      },
      {
        keywords: /accounts|खाता|अकाउंट/,
        url: "/account-list",
        speak:
          language === "en-IN"
            ? "Opening accounts page."
            : "खाता पेज खोल रहा हूँ।",
      },
      {
        keywords: /deposit|सेटिंग|सेटिंग्स/,
        url: "/deposit",
        speak:
          language === "en-IN"
            ? "Opening deposit page."
            : "डिपॉजिट पेज खोल रहा हूँ।",
      },
      {
        keywords: /home|होम/,
        url: "/",
        speak:
          language === "en-IN" ? "Opening home page." : "होम पेज खोल रहा हूँ।",
      },
    ];

    const match = actions.find((a) => text.match(a.keywords));

    if (match) {
      speak(match.speak);
      setTimeout(() => {
        window.location.href = match.url;
        setExpanded(false);
      }, 1200);
    } else {
      const msg =
        language === "en-IN"
          ? "Sorry, I didn't understand that."
          : "माफ़ कीजिए, मैं समझ नहीं पाया।";
      speak(msg);
    }
  }

  // ---------- Handle Text Submit ----------
  function handleTextSubmit() {
    if (textInput.trim()) {
      setHeard(textInput);
      handleCommand(textInput.toLowerCase());
      setTextInput("");
    }
  }

  // ---------- Save Preferences ----------
  function handleVoiceChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const v = voices.find((vo) => vo.name === e.target.value);
    setSelectedVoice(v || null);
    if (v) sessionStorage.setItem("assistantVoice", v.name);
  }

  function handleLanguageChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const lang = e.target.value as "hi-IN" | "en-IN";
    setLanguage(lang);
    sessionStorage.setItem("assistantLang", lang);
  }

  // ---------- UI ----------
  return (
    <div className="fixed bottom-6 right-6 z-50" ref={panelRef}>
      <style>{`
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(147, 51, 234, 0.4), 0 0 40px rgba(147, 51, 234, 0.2);
          }
          50% {
            box-shadow: 0 0 30px rgba(147, 51, 234, 0.6), 0 0 60px rgba(147, 51, 234, 0.3);
          }
        }
        @keyframes listening-pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 30px rgba(239, 68, 68, 0.6), 0 0 60px rgba(239, 68, 68, 0.3);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 40px rgba(239, 68, 68, 0.8), 0 0 80px rgba(239, 68, 68, 0.4);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        .pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .listening-pulse {
          animation: listening-pulse 1.5s ease-in-out infinite;
        }
        .fade-in {
          animation: fadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .slide-in {
          animation: slideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .slide-down {
          animation: slideDown 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .float {
          animation: float 3s ease-in-out infinite;
        }
        .rotate {
          animation: rotate 2s linear infinite;
        }
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
        .mic-wave {
          position: absolute;
          border-radius: 50%;
          border: 2px solid rgba(147, 51, 234, 0.3);
          animation: wave 2s ease-out infinite;
        }
        @keyframes wave {
          0% {
            width: 100%;
            height: 100%;
            opacity: 1;
          }
          100% {
            width: 200%;
            height: 200%;
            opacity: 0;
          }
        }
      `}</style>

      {/* Floating Mic Button */}
      {!expanded && (
        <div className="relative">
          <div className="mic-wave" style={{ animationDelay: "0s" }}></div>
          <div className="mic-wave" style={{ animationDelay: "1s" }}></div>
          <button
            onClick={() => setExpanded(true)}
            className={`relative w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-purple-700 text-white shadow-xl hover:from-purple-700 hover:to-purple-800 flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
              listening ? "listening-pulse" : "pulse-glow"
            }`}
            title="Open Voice Assistant"
          >
            <Mic className={`w-7 h-7 ${listening ? "rotate" : ""}`} />
            <Sparkles className="w-4 h-4 absolute -top-1 -right-1 text-yellow-300 float" />
          </button>
        </div>
      )}

      {/* Expanded Panel */}
      {expanded && (
        <div className="bg-gradient-to-br from-white via-purple-50 to-white w-96 p-5 rounded-3xl shadow-2xl border-2 border-purple-200 fade-in backdrop-blur-sm relative overflow-hidden">
          {/* Animated background overlay */}
          <div className="absolute inset-0 shimmer opacity-10 pointer-events-none"></div>

          {/* Header */}
          <div className="flex justify-between items-center mb-4 relative z-10">
            <div className="flex items-center gap-2">
              <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center pulse-glow">
                <Mic
                  className={`w-5 h-5 text-white ${listening ? "rotate" : ""}`}
                />
              </div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                {text.title}
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className={`p-2 rounded-xl transition-all duration-300 transform hover:scale-110 ${
                  showSettings
                    ? "bg-purple-600 text-white shadow-lg rotate"
                    : "bg-purple-100 text-purple-600 hover:bg-purple-200"
                }`}
                title="Settings"
              >
                <Settings size={18} />
              </button>
              <button
                onClick={() => setExpanded(false)}
                className="p-2 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-300 transform hover:scale-110 hover:rotate-90"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Settings Panel */}
          {showSettings && (
            <div className="mb-4 p-4 bg-white rounded-2xl border-2 border-purple-200 shadow-lg slide-down relative z-10">
              <h3 className="text-sm font-semibold text-purple-700 mb-3 flex items-center gap-2">
                <Settings size={16} />
                Settings
              </h3>

              {/* Language Selector */}
              <div className="mb-3">
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Recognition Language
                </label>
                <select
                  className="w-full border-2 border-purple-200 rounded-xl text-sm p-2 bg-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all hover:border-purple-300"
                  onChange={handleLanguageChange}
                  value={language}
                >
                  <option value="hi-IN">Hindi / Hinglish (hi-IN)</option>
                  <option value="en-IN">English (en-IN)</option>
                </select>
              </div>

              {/* Voice Selection */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Voice Output
                </label>
                <select
                  className="w-full border-2 border-purple-200 rounded-xl text-sm p-2 bg-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all hover:border-purple-300"
                  onChange={handleVoiceChange}
                  value={selectedVoice?.name || ""}
                >
                  {voices.map((v) => (
                    <option key={v.name} value={v.name}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Text Input Area */}
          <div className="mb-4 relative z-10">
            <div className="relative group">
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleTextSubmit();
                  }
                }}
                placeholder={text.placeholder}
                className="w-full border-2 border-purple-200 rounded-2xl text-sm p-3 pr-12 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all bg-white group-hover:border-purple-300"
                rows={3}
              />
              <button
                onClick={handleTextSubmit}
                disabled={!textInput.trim()}
                className={`absolute bottom-3 right-3 p-2 rounded-xl transition-all duration-300 transform hover:scale-110 ${
                  textInput.trim()
                    ? "bg-purple-600 text-white hover:bg-purple-700 shadow-lg"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                <Send size={16} />
              </button>
            </div>
          </div>

          {/* Speak Button */}
          <button
            onClick={startListening}
            disabled={listening}
            className={`w-full py-3 rounded-2xl text-white font-semibold transition-all duration-300 transform hover:scale-105 relative z-10 overflow-hidden ${
              listening
                ? "bg-gradient-to-r from-red-500 to-red-600 listening-pulse"
                : "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg hover:shadow-xl"
            }`}
          >
            <span className="relative z-10">
              {listening ? text.listening : text.speak}
            </span>
            {!listening && <div className="absolute inset-0 shimmer"></div>}
          </button>

          {/* Feedback */}
          <div className="mt-4 p-3 bg-white rounded-2xl border-2 border-purple-100 shadow-sm relative z-10 slide-in">
            <div className="text-sm">
              <div className="flex items-center gap-2 mb-2">
                <div
                  className={`w-2 h-2 rounded-full ${listening ? "bg-red-500 animate-pulse" : "bg-green-500"}`}
                ></div>
                <strong className="text-gray-700">Status:</strong>
                <span className="text-gray-600">{status}</span>
              </div>
              {heard && (
                <div className="mt-2 p-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-100 slide-down">
                  <strong className="text-purple-700">{text.youSaid}</strong>{" "}
                  <span className="text-gray-900 font-medium">{heard}</span>
                </div>
              )}
            </div>
          </div>

          {/* Command Tips */}
          {!listening && !showSettings && (
            <div className="mt-4 p-3 bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 rounded-2xl border-2 border-purple-100 shadow-sm relative z-10 slide-in">
              <p className="text-xs font-semibold text-purple-700 mb-2 flex items-center gap-1">
                <Sparkles size={14} className="text-purple-500" />
                {text.trySaying}
              </p>
              <ul className="text-xs text-gray-600 space-y-1.5">
                {text.commands.map((cmd, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 hover:text-purple-700 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"></span>
                    {cmd}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
