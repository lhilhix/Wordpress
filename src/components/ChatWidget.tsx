import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, User, Bot, Loader2 } from "lucide-react";
import { getSessionId, subscribeToMessages, sendMessage, ChatMessage } from "../services/chatService";
import { useLanguage } from "../hooks/useLanguage";

export default function ChatWidget() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sessionId = getSessionId();

  useEffect(() => {
    const unsubscribe = subscribeToMessages(sessionId, (msgs) => {
      setMessages(msgs);
    });
    return () => unsubscribe();
  }, [sessionId]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isSending) return;

    const content = inputValue.trim();
    setInputValue("");
    setIsSending(true);

    try {
      await sendMessage(sessionId, content);
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[85] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label={t("Assistência Técnica", "Technical Support")}
            className="mb-3 w-[380px] max-w-[calc(100vw-2.5rem)] h-[520px] max-h-[75vh] bg-white dark:bg-[#17252C] shadow-2xl overflow-hidden flex flex-col border border-[#17252C]/15 dark:border-[#B9C1C3]/20"
          >
            {/* Header */}
            <div className="bg-[#17252C] px-5 py-4 text-[#F3F2EE] flex justify-between items-center border-b border-[#B9C1C3]/15">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#B88A52] text-white flex items-center justify-center font-display font-bold text-sm">
                  B
                </div>
                <div>
                  <h3 className="font-semibold tracking-tight text-sm leading-tight">
                    {t("Apoio Técnico", "Technical Support")}
                  </h3>
                  <p className="text-[11px] font-mono text-[#B9C1C3]">
                    {t("Plásticos Bueso · Braga", "Plásticos Bueso · Braga")}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t("Fechar chat", "Close chat")}
                className="text-[#B9C1C3] hover:text-white transition-colors p-1.5"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#F3F2EE]/60 dark:bg-[#101A1F]/70 custom-scrollbar">
              {messages.length === 0 && (
                <div className="text-center py-12 space-y-3">
                  <div className="w-11 h-11 bg-[#B88A52]/12 text-[#B88A52] flex items-center justify-center mx-auto">
                    <Bot size={22} />
                  </div>
                  <p className="text-xs font-medium text-[#303E45]/80 dark:text-[#B9C1C3]/80 max-w-[220px] mx-auto leading-relaxed">
                    {t(
                      "Como podemos ajudar no seu projeto de injeção, acabamento ou restauro?",
                      "How can we assist with your injection, finishing, or restoration project?"
                    )}
                  </p>
                </div>
              )}

              {messages.map((msg, idx) => (
                <div
                  key={msg.id || idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`flex gap-2.5 max-w-[85%] ${
                      msg.role === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 shrink-0 flex items-center justify-center ${
                        msg.role === "user"
                          ? "bg-[#17252C] dark:bg-[#F3F2EE] text-[#F3F2EE] dark:text-[#17252C]"
                          : "bg-[#B88A52] text-white"
                      }`}
                    >
                      {msg.role === "user" ? <User size={13} /> : <Bot size={13} />}
                    </div>
                    <div>
                      <div
                        className={`p-3.5 text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-[#17252C] dark:bg-[#1F2E36] text-[#F3F2EE] border border-[#17252C] dark:border-[#B9C1C3]/15"
                            : "bg-white dark:bg-[#17252C] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 text-[#17252C] dark:text-[#F3F2EE]"
                        }`}
                      >
                        {msg.content}
                      </div>
                      <div
                        className={`text-[10px] font-mono tabular-nums mt-1 text-[#303E45]/50 dark:text-[#B9C1C3]/50 ${
                          msg.role === "user" ? "text-right" : "text-left"
                        }`}
                      >
                        {msg.timestamp?.toDate
                          ? msg.timestamp.toDate().toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "..."}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {isSending && (
                <div className="flex justify-start">
                  <div className="flex gap-2.5 items-center">
                    <div className="w-7 h-7 bg-[#B88A52] text-white flex items-center justify-center">
                      <Bot size={13} />
                    </div>
                    <div className="px-3.5 py-2.5 bg-white dark:bg-[#17252C] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 flex items-center gap-2">
                      <Loader2 size={14} className="animate-spin text-[#B88A52]" />
                      <span className="text-[11px] font-medium text-[#303E45]/70 dark:text-[#B9C1C3]/70">
                        {t("A escrever...", "Typing...")}
                      </span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="p-3 bg-white dark:bg-[#17252C] border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15 flex gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t("Escreva a sua questão...", "Type your message...")}
                aria-label={t("Mensagem", "Message")}
                className="flex-1 bg-[#F3F2EE] dark:bg-[#101A1F] border border-[#17252C]/12 dark:border-[#B9C1C3]/15 px-3.5 py-2.5 text-sm text-[#17252C] dark:text-[#F3F2EE] placeholder:text-[#303E45]/50 dark:placeholder:text-[#B9C1C3]/50 focus:border-[#B88A52] outline-none"
              />
              <button
                type="submit"
                disabled={isSending || !inputValue.trim()}
                aria-label={t("Enviar mensagem", "Send message")}
                className="bg-[#B88A52] hover:bg-[#9A7140] disabled:opacity-40 text-white px-4 py-2.5 transition-colors flex items-center justify-center shrink-0"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? t("Fechar assistência", "Close support chat") : t("Abrir assistência", "Open support chat")}
        aria-expanded={isOpen}
        className="w-12 h-12 bg-[#17252C] dark:bg-[#B88A52] text-[#F3F2EE] border border-[#B9C1C3]/20 dark:border-[#B88A52] shadow-lg hover:bg-[#B88A52] dark:hover:bg-[#9A7140] transition-colors flex items-center justify-center"
      >
        {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
      </button>
    </div>
  );
}
