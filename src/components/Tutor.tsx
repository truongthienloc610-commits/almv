import { useState, Dispatch, SetStateAction, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { BrainCircuit, MessageSquare, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage, UserProfile } from '../types';
import { geminiService } from '../services/gemini';

export default function Tutor({ user, chatHistory, setChatHistory }: { 
  user: UserProfile,
  chatHistory: ChatMessage[], 
  setChatHistory: Dispatch<SetStateAction<ChatMessage[]>> 
}) {
  const [inputMessage, setInputMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [chatHistory, isGenerating]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const newUserMessage: ChatMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: Date.now()
    };

    setChatHistory(prev => [...prev, newUserMessage]);
    setInputMessage('');
    setIsGenerating(true);

    try {
      const response = await geminiService.getTutorResponse(
        chatHistory.map(m => ({ role: m.role, content: m.content })),
        inputMessage,
        user
      );
      
      const modelMessage: ChatMessage = {
        role: 'model',
        content: response || 'Xin lỗi, mình gặp chút trục trặc. Bạn thử lại nhé!',
        timestamp: Date.now()
      };
      setChatHistory(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const clearChat = () => {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử trò chuyện?')) {
      setChatHistory([]);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="h-[calc(100vh-120px)] flex flex-col"
    >
      <Card className="flex-1 flex flex-col border-none shadow-sm overflow-hidden">
        <CardHeader className="border-b bg-white z-10 flex flex-row items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center">
              <BrainCircuit className="text-white" />
            </div>
            <div>
              <CardTitle>Trợ lý KMA-RES AI</CardTitle>
              <CardDescription>Hỏi mình bất cứ điều gì về bài học hoặc định hướng nhé!</CardDescription>
            </div>
          </div>
          {chatHistory.length > 0 && (
            <Button variant="ghost" size="icon" onClick={clearChat} className="text-zinc-400 hover:text-red-500">
              <Trash2 size={20} />
            </Button>
          )}
        </CardHeader>
        
        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          <div className="space-y-6 max-w-3xl mx-auto">
            {chatHistory.length === 0 && (
              <div className="text-center py-12 space-y-4">
                <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center mx-auto">
                  <MessageSquare className="text-zinc-300" size={40} />
                </div>
                <h3 className="text-xl font-bold">Bắt đầu trò chuyện</h3>
                <p className="text-zinc-500 max-w-xs mx-auto">
                  Bạn có thể nhờ mình tóm tắt bài học, giải bài tập hoặc tư vấn chọn trường.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['Tóm tắt bài Vợ Chồng A Phủ', 'Cách học giỏi Toán hình', 'Lộ trình thi IELTS 7.0'].map(q => (
                    <Button key={q} variant="outline" size="sm" onClick={() => setInputMessage(q)}>
                      {q}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl ${
                  msg.role === 'user' 
                  ? 'bg-zinc-900 text-white rounded-tr-none' 
                  : 'bg-zinc-100 text-zinc-900 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
            {isGenerating && (
              <div className="flex justify-start">
                <div className="bg-zinc-100 p-4 rounded-2xl rounded-tl-none flex gap-1">
                  <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-6 border-t bg-white">
          <div className="max-w-3xl mx-auto flex gap-3">
            <Input 
              placeholder="Nhập câu hỏi của bạn..." 
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="h-12 rounded-xl"
            />
            <Button 
              onClick={handleSendMessage} 
              disabled={isGenerating || !inputMessage.trim()}
              className="h-12 px-6 rounded-xl"
            >
              Gửi
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
