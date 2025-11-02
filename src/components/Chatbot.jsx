import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { streamChatbotResponse } from '@/services/ai';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'model',
      parts: [{ text: '¡Hola! Soy el Ingeniero de HidroRima. ¿En qué puedo ayudarte hoy?' }]
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;
  
    const userMessage = { role: 'user', parts: [{ text: input }] };
    const contextMessages = [...messages, userMessage];
    setMessages(contextMessages);
    setInput('');
    setIsLoading(true);
  
    // Add a placeholder assistant message to stream into
    const assistantIndex = contextMessages.length;
    setMessages(prev => [...prev, { role: 'model', parts: [{ text: '' }] }]);
  
    let full = '';
    let hadError = false;
    try {
      const final = await streamChatbotResponse(contextMessages, {
        onStart: (res) => {
          console.log('[Chat] stream started', res.headers.get('content-type'));
          // Ensure placeholder isn't visually empty while waiting for first chunk
          setMessages(prev => {
            const updated = [...prev];
            const existing = updated[assistantIndex];
            if (existing?.parts?.[0]?.text === '') {
              updated[assistantIndex] = { role: 'model', parts: [{ text: '…' }] };
            }
            return updated;
          });
        },
        onChunk: (chunk) => {
          full += chunk;
          setMessages(prev => {
            const updated = [...prev];
            const existing = updated[assistantIndex];
            const currentText = existing?.parts?.[0]?.text ?? '';
            const base = (currentText === '…' || currentText === '...') ? '' : currentText;
            updated[assistantIndex] = {
              role: 'model',
              parts: [{ text: base + chunk }],
            };
            return updated;
          });
        },
        onEnd: (finalText) => {
          console.log('[Chat] stream ended. total chars=', finalText.length);
        },
        onError: (err) => {
          hadError = true;
          console.error('[Chat] stream error', err);
          setMessages(prev => {
            const updated = [...prev];
            updated[assistantIndex] = {
              role: 'model',
              parts: [{ text: 'Lo siento, hubo un error al procesar tu solicitud.' }],
            };
            return updated;
          });
        }
      });
  
      // Ensure the placeholder is replaced by the final text if no or partial chunks arrived
      if (!hadError) {
        const finalText = (typeof final === 'string' ? final : '') || full;
        if (finalText) {
          setMessages(prev => {
            const updated = [...prev];
            const existing = updated[assistantIndex];
            const currentText = existing?.parts?.[0]?.text ?? '';
            if (currentText !== finalText) {
              updated[assistantIndex] = { role: 'model', parts: [{ text: finalText }] };
            }
            return updated;
          });
        }
      }
    } catch (err) {
      console.error('[Chat] unexpected error', err);
      setMessages(prev => {
        const updated = [...prev];
        updated[assistantIndex] = {
          role: 'model',
          parts: [{ text: 'Lo siento, hubo un error al procesar tu solicitud.' }],
        };
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 md:right-8 w-[90vw] md:w-96 h-[70vh] max-h-[500px] bg-white rounded-lg shadow-2xl flex flex-col z-50 border border-gray-200"
          >
            <div className="bg-ocean-blue text-white p-4 rounded-t-lg flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bot className="h-5 w-5" />
                <span className="font-semibold">Asistente HidroRima</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-ocean-blue-light"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-end gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                   {message.role === 'model' && <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-accent text-white flex-shrink-0"><Bot size={20} /></div>}
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-ocean-blue text-white rounded-br-none'
                        : 'bg-gray-100 text-gray-dark rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm">{message.parts[0].text}</p>
                  </div>
                   {message.role === 'user' && <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-dark text-white flex-shrink-0"><User size={20} /></div>}
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 p-3 rounded-lg flex items-center gap-2">
                     <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-accent text-white flex-shrink-0"><Bot size={20} /></div>
                    <div className="flex space-x-1.5">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue text-sm"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="bg-ocean-blue hover:bg-ocean-blue-light"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-4 md:right-8 w-14 h-14 bg-orange-accent hover:bg-orange-accent-light text-white rounded-full shadow-lg flex items-center justify-center z-50 transition-colors"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
      </motion.button>
    </>
  );
};

export default Chatbot;