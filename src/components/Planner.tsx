import { useState } from 'react';
import { motion } from 'motion/react';
import { BrainCircuit, Plus, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Subject } from '../types';
import { geminiService } from '../services/gemini';

export default function Planner({ subjects }: { subjects: Subject[] }) {
  const [goals, setGoals] = useState('');
  const [hours, setHours] = useState(4);
  const [isGenerating, setIsGenerating] = useState(false);
  const [plan, setPlan] = useState<any[]>([]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await geminiService.generateStudyPlan({
        subjects: subjects.map(s => s.name),
        goals,
        availableHours: hours
      });
      setPlan(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold">Lộ trình học tập AI</h1>
          <p className="text-zinc-500">Tạo kế hoạch học tập tối ưu dựa trên mục tiêu của bạn.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border-none shadow-sm h-fit">
          <CardHeader>
            <CardTitle>Cấu hình lộ trình</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Mục tiêu chính</label>
              <Input 
                placeholder="VD: Thi đại học khối A1, IELTS 7.0..." 
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Thời gian học mỗi ngày (giờ)</label>
              <Input 
                type="number" 
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Môn học ưu tiên</label>
              <div className="flex flex-wrap gap-2">
                {subjects.map(s => (
                  <Badge key={s.id} variant="secondary" className="cursor-pointer hover:bg-zinc-200">
                    {s.name}
                  </Badge>
                ))}
              </div>
            </div>
            <Button 
              className="w-full gap-2" 
              onClick={handleGenerate}
              disabled={isGenerating || !goals}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Đang tính toán...
                </>
              ) : (
                <>
                  <BrainCircuit size={18} />
                  Tạo lộ trình mới
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
           {plan.length > 0 ? (
             <div className="space-y-4">
               <h3 className="font-bold text-xl">Lộ trình đề xuất</h3>
               {plan.map((item, i) => (
                 <Card key={i} className="border-none shadow-sm">
                   <CardContent className="p-4 flex items-start gap-4">
                     <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center shrink-0">
                       <span className="font-bold text-zinc-900">{i + 1}</span>
                     </div>
                     <div className="flex-1">
                       <div className="flex items-center justify-between mb-1">
                         <h4 className="font-bold">{item.title}</h4>
                         <Badge variant="outline">{item.duration} phút</Badge>
                       </div>
                       <p className="text-sm text-zinc-500 mb-2">{item.description}</p>
                       <Badge className="bg-zinc-900">{item.subject}</Badge>
                     </div>
                   </CardContent>
                 </Card>
               ))}
             </div>
           ) : (
             <div className="h-full flex flex-col items-center justify-center py-20 text-center space-y-4 border-2 border-dashed rounded-3xl border-zinc-200">
               <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center">
                 <BrainCircuit className="text-zinc-300" size={32} />
               </div>
               <div>
                 <h3 className="font-bold text-lg">Chưa có lộ trình</h3>
                 <p className="text-zinc-500 max-w-xs">Hãy nhập mục tiêu và nhấn nút tạo để AI giúp bạn lập kế hoạch.</p>
               </div>
             </div>
           )}
        </div>
      </div>
    </motion.div>
  );
}

