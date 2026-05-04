import { useState, useRef, useEffect } from "react";
import { Header } from "./components/Header";
import { ChatMessage } from "./components/ChatMessage";
import { ChatInput } from "./components/ChatInput";
import { sendMessageStream, type ChatMessage as MessageType } from "./services/geminiService";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";

export default function App() {
  const [messages, setMessages] = useState<MessageType[]>([
    {
      role: "model",
      text: "Asc! Soo dhawoow. Magacaygu waa Af-Soomaali AI. Sideen maanta kuu caawin karaa? Ma rabtaa inaynu ka sheekaysano taariikhda, dhaqanka, ama aad rabto inaan wax kaa caawiyo?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    const newUserMessage: MessageType = { role: "user", text };
    setMessages((prev) => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      // Add an empty model message that we will stream into
      const modelMessage: MessageType = { role: "model", text: "" };
      setMessages((prev) => [...prev, modelMessage]);

      let fullResponse = "";
      const stream = sendMessageStream([...messages, newUserMessage], text);

      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages((prev) => {
          const updated = [...prev];
          const lastIdx = updated.length - 1;
          updated[lastIdx] = { ...updated[lastIdx], text: fullResponse };
          return updated;
        });
      }
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-dark-bg text-gray-200 font-sans selection:bg-brand-blue/30" id="main-layout">
      <Header />

      <main className="flex-1 overflow-y-auto px-6 pt-28 pb-8" id="chat-viewport">
        <div className="max-w-5xl mx-auto flex flex-col min-h-full">
          {messages.length === 1 && (
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-6"
                id="welcome-hero"
            >
                <div className="w-16 h-16 bg-brand-blue/10 border border-brand-blue/20 rounded-full flex items-center justify-center text-brand-blue mb-4">
                    <Sparkles size={32} />
                </div>
                <h2 className="text-3xl font-serif text-white italic">Kusoo dhawaaw Af-Soomaali AI</h2>
                <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
                    Waxaan halkan u joogaa inaan kugu caawiyo su'aalaha ku saabsan afka Soomaaliga, taariikhda, iyo dhaqanka suuban. Maxaad jeclaan lahayd inaan maanta ka wada hadalno?
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-xl mt-10">
                    {[
                        "Iiga sheekee taariikhda Muqdisho",
                        "Ma i bari kartaa maahmaahyo?",
                        "Sidee loo kariyaa canjeerada?",
                        "Iigu qor gabay jacayl ah"
                    ].map((suggestion) => (
                        <button
                            key={suggestion}
                            onClick={() => handleSendMessage(suggestion)}
                            className="text-left p-4 bg-dark-card border border-white/5 rounded-xl text-xs text-gray-400 hover:border-brand-blue/30 hover:bg-white/5 transition-all shadow-xl shadow-black/20"
                        >
                            {suggestion}
                        </button>
                    ))}
                </div>
            </motion.div>
          )}

          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {messages.map((msg, index) => (
                <ChatMessage key={index} role={msg.role} text={msg.text} />
              ))}
            </AnimatePresence>
            
            {isLoading && messages[messages.length-1].text === "" && (
                <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="flex justify-start mb-10"
                >
                    <div className="bg-dark-card border border-white/5 px-5 py-4 rounded-2xl rounded-tl-none shadow-sm">
                        <div className="flex gap-1.5">
                            <span className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-pulse"></span>
                            <span className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-pulse [animation-delay:0.2s]"></span>
                            <span className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-pulse [animation-delay:0.4s]"></span>
                        </div>
                    </div>
                </motion.div>
            )}
          </div>
          <div ref={messagesEndRef} />
        </div>
      </main>

      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/5 rounded-full filter blur-[120px] opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-blue/5 rounded-full filter blur-[120px] opacity-10"></div>
      </div>
    </div>
  );
}
