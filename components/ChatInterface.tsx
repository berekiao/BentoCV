import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Paperclip, Mic, ArrowUp, Bot, User, Loader2, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { analyzeChatMessages, hasEnoughData } from '../services/cvAnalysisService';
import { generateCVSiteData, CVProfileData } from '../services/cvGenerator';
import { CV_EXAMPLES } from '../services/cvExamples';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface ChatInterfaceProps {
  onAnalysisComplete?: (data: any) => void;
  onStartBuilder?: (cvData?: any) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  onAnalysisComplete,
  onStartBuilder,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content:
        "Hello! I'm BentoCV AI. Tell me about yourself - your work experience, education, skills, and what kind of job you're looking for. I'll help you create a stunning CV!",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showExamples, setShowExamples] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = '56px';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    // Simulate AI analysis delay
    setTimeout(() => {
      const allMessages = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      // Check if we have enough data to generate CV
      const enoughData = hasEnoughData(allMessages);

      if (enoughData) {
        // Analyze and generate CV
        const profileData = analyzeChatMessages(allMessages);
        const cvSiteData = generateCVSiteData(profileData);

        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content:
            "Perfect! I've analyzed your profile and created your CV. Click the button below to view and customize it with drag & drop!",
          timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setIsLoading(false);

        // Call callbacks with generated CV data
        if (onAnalysisComplete) {
          onAnalysisComplete(cvSiteData);
        }

        // Auto-redirect to builder after a short delay
        setTimeout(() => {
          if (onStartBuilder) {
            onStartBuilder(cvSiteData);
          }
        }, 2000);
      } else {
        // Ask for more information
        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content:
            "Thank you for sharing! I'm analyzing your profile. Can you tell me more about your work experience? For example, what companies have you worked for and what were your main responsibilities?",
          timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setIsLoading(false);
      }
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleLoadExample = (examplePrompt: string) => {
    setInput(examplePrompt);
    setShowExamples(false);
    textareaRef.current?.focus();
  };

  return (
    <div className="w-full max-w-xl mx-auto mb-12 relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-emerald-100 via-teal-50 to-emerald-100 rounded-2xl blur opacity-40 group-hover:opacity-60 transition duration-500"></div>
      
      <div className="relative bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-200 flex flex-col overflow-hidden">
        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto max-h-[400px] min-h-[200px] p-4 space-y-4">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-emerald-600" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-emerald-950 text-white'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
                {message.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-slate-600" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Loading Indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3 justify-start"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="bg-slate-100 rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <Loader2 className="w-4 h-4 text-slate-400 animate-spin" />
                  <span className="text-sm text-slate-500">Analyzing your profile...</span>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="border-t border-slate-100">
          <div className="flex items-start p-3 gap-3">
            <div className="pt-2">
              <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 fill-emerald-600" />
              </div>
            </div>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              className="w-full bg-transparent resize-none text-base text-slate-800 placeholder-slate-400 outline-none min-h-[56px] max-h-[200px] py-1.5"
              placeholder="Tell me about your experience, skills, education..."
              rows={1}
            />
          </div>
          {/* Toolbar */}
          <div className="flex items-center justify-between px-3 pb-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
                title="Attach file"
              >
                <Paperclip className="w-4 h-4" />
              </button>
              <button
                type="button"
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
                title="Voice input"
              >
                <Mic className="w-4 h-4" />
              </button>
            </div>
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="bg-emerald-950 hover:bg-black disabled:bg-slate-300 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-all active:scale-95 shadow-md"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      <div className="text-center mt-3 text-xs text-slate-400 font-medium relative">
        AI-powered CV analysis •{' '}
        <button
          onClick={() => setShowExamples(!showExamples)}
          className="text-emerald-600 cursor-pointer hover:underline"
        >
          Try examples
        </button>
        {showExamples && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-4 z-50"
          >
            <div className="text-left">
              <h4 className="text-sm font-semibold text-slate-900 mb-3">Example Profiles</h4>
              <div className="space-y-2">
                {CV_EXAMPLES.map((example, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleLoadExample(example.prompt)}
                    className="w-full text-left p-3 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-emerald-600" />
                      <span className="text-sm font-medium text-slate-900 group-hover:text-emerald-900">
                        {example.name}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ChatInterface;

