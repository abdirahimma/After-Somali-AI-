import { useState, useRef, useEffect } from "react";
import { SendHorizontal, Mic, MicOff } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

// Declare SpeechRecognition types for TS
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<any>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput("");
      setErrorStatus(null);
      if (isListening) {
        stopListening();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [input]);

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setErrorStatus("Aaladdaadu ma taageerto codka.");
      return;
    }

    setErrorStatus(null);

    if (!recognitionRef.current) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = "so-SO"; // Somali

      recognitionRef.current.onresult = (event: any) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript);
        setErrorStatus(null);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        if (event.error === "network") {
          setErrorStatus("Cilad dhinaca internet-ka ah (Network error).");
        } else if (event.error === "no-speech") {
          setErrorStatus("Cod lama maqal.");
        } else {
          setErrorStatus(`Cilad: ${event.error}`);
        }
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    try {
      recognitionRef.current.start();
      setIsListening(true);
    } catch (err) {
      console.error("Error starting speech recognition:", err);
      setErrorStatus("Waa lala xiriiri waayay makarafoonka.");
      setIsListening(false);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // Ignore stop errors
      }
      setIsListening(false);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className="bg-dark-bg/95 border-t border-white/5 p-6 backdrop-blur-md" id="chat-input-container">
      {errorStatus && (
        <div className="max-w-4xl mx-auto mb-3 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-[11px] text-red-400 flex justify-between items-center animate-in fade-in slide-in-from-bottom-2">
          <span>{errorStatus}</span>
          <button onClick={() => setErrorStatus(null)} className="hover:text-white">X</button>
        </div>
      )}
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto flex gap-4 items-center bg-dark-card border border-white/10 rounded-2xl p-2 transition-all focus-within:ring-2 focus-within:ring-brand-blue/30 focus-within:border-brand-blue/50 shadow-2xl shadow-black/50"
        id="chat-form"
      >
        <button
          type="button"
          onClick={toggleListening}
          disabled={isLoading}
          className={`flex-shrink-0 w-10 h-10 rounded-xl transition-all flex items-center justify-center ${
            isListening 
              ? "bg-red-500/20 text-red-500 animate-pulse border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]" 
              : "text-gray-500 hover:bg-white/5 disabled:opacity-50"
          }`}
          title={isListening ? "Jooji codka" : "Isticmaal codka"}
          id="voice-button"
        >
          {isListening ? <MicOff size={18} /> : <Mic size={18} />}
        </button>

        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isListening ? "Hadda waan ku maqlayaa..." : "Farriintaada halkan ku qor..."}
          className="flex-1 bg-transparent border-none focus:ring-0 resize-none py-3 px-1 text-gray-200 text-sm max-h-[120px] outline-none placeholder:text-gray-600"
          rows={1}
          disabled={isLoading}
          id="chat-textarea"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-brand-blue hover:bg-brand-blue/90 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-xl w-10 h-10 transition-all flex items-center justify-center shrink-0 mb-1 mr-1"
          id="send-button"
        >
          <SendHorizontal size={18} />
        </button>
      </form>
      <p className="text-[10px] text-center mt-5 text-gray-700 font-medium uppercase tracking-[0.3em]">
        Af-Soomaali AI 2026 — Codkaaga, Dhaqankaaga
      </p>
    </div>
  );
}
