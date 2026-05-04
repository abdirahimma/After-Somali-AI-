import { motion } from "motion/react";
import { User, MessageSquare, Volume2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface ChatMessageProps {
  role: "user" | "model";
  text: string;
}

export function ChatMessage({ role, text }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`flex w-full ${isUser ? "justify-end" : "justify-start"} mb-8`}
      id={`message-${isUser ? "user" : "model"}`}
    >
      <div
        className={`flex max-w-[85%] md:max-w-[75%] ${
          isUser ? "flex-row-reverse" : "flex-row"
        } items-start gap-4`}
      >
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
            isUser
              ? "bg-gray-700 text-gray-300"
              : "bg-brand-blue/20 border border-brand-blue/30 text-brand-blue"
          }`}
          id={`avatar-${role}`}
        >
          {isUser ? "U" : "A"}
        </div>
        <div className={`flex flex-col ${isUser ? "items-end" : "items-start"} space-y-1.5`}>
            <div
            className={`relative px-5 py-4 rounded-2xl text-sm leading-relaxed ${
                isUser
                ? "bg-brand-blue text-white rounded-tr-none shadow-lg shadow-brand-blue/10"
                : "bg-dark-card border border-white/5 text-gray-200 rounded-tl-none"
            }`}
            id={`bubble-${role}`}
            >
            {!isUser && (
                <button 
                  onClick={() => {
                    const utterance = new SpeechSynthesisUtterance(text);
                    utterance.lang = "so-SO";
                    // Attempt to find a Somali voice if available, otherwise browser defaults
                    const voices = window.speechSynthesis.getVoices();
                    const soVoice = voices.find(v => v.lang.includes("so"));
                    if (soVoice) utterance.voice = soVoice;
                    
                    window.speechSynthesis.cancel(); // Stop any current speech
                    window.speechSynthesis.speak(utterance);
                  }}
                  className="absolute -right-10 top-0 p-2 text-gray-500 hover:text-brand-blue transition-colors group"
                  title="Dhayso codka"
                >
                  <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                    <Volume2 size={16} className="group-hover:drop-shadow-[0_0_8px_rgba(65,137,221,0.5)]" />
                  </motion.div>
                </button>
            )}
            <div className={`markdown-body prose prose-sm max-w-none ${isUser ? "prose-invert" : ""}`}>
                <ReactMarkdown>{text}</ReactMarkdown>
            </div>
            </div>
            <p className="text-[9px] text-gray-600 font-medium uppercase tracking-widest px-1">
                {isUser ? "Xalkaaga" : "Af-Soomaali AI"} • Hadda
            </p>
        </div>
      </div>
    </motion.div>
  );
}
