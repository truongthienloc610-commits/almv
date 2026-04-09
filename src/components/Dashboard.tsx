import { Dispatch, SetStateAction, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BookOpen, CheckCircle2, Clock, Plus, Sparkles, BrainCircuit } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Subject, DailyGoal, UserProfile } from '../types';
import { geminiService } from '../services/gemini';

export default function Dashboard({ user, subjects, goals, setGoals }: { 
  user: UserProfile, 
  subjects: Subject[], 
  goals: DailyGoal[],
  setGoals: Dispatch<SetStateAction<DailyGoal[]>>
}) {
  const [aiInsight, setAiInsight] = useState<string>('');
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  useEffect(() => {
    const fetchInsight = async () => {
      setIsLoadingInsight(true);
      try {
        const prompt = `Dựa trên thông tin học sinh: Tên ${user.name}, Lớp ${user.grade}, Trình độ ${user.level || 'Chưa xác định'}, Mục tiêu: ${user.goals.join(', ')}, Thời gian học: ${user.studyTime || 'Chưa xác định'}. Hãy đưa ra 1 lời khuyên học tập ngắn gọn (dưới 30 từ) và truyền cảm hứng cho ngày hôm nay, phù hợp với trình độ và thời gian họ có.`;
        const response = await geminiService.getTutorResponse([], prompt);
        setAiInsight(response || 'Hãy bắt đầu ngày mới với sự tập trung cao độ nhé!');
      } catch (error) {
        setAiInsight('Học tập là một hành trình, hãy kiên trì mỗi ngày!');
      } finally {
        setIsLoadingInsight(false);
      }
    };
    fetchInsight();
  }, [user.name, user.grade]);

  const toggleGoal = (id: string) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const getUpcomingSchedule = () => {
    if (user.grade === '12') {
      return [
        { time: '14:00', task: 'Học Toán - Tích phân', duration: '60p' },
        { time: '15:30', task: 'Luyện nghe Tiếng Anh', duration: '45p' },
        { time: '19:00', task: 'Viết bài luận Văn học', duration: '90p' },
      ];
    }

    const levelPrefix = user.level === 'newbie' ? 'Cơ bản' : user.level === 'advanced' ? 'Nâng cao' : 'Thực hành';
    
    if (subjects.some(s => s.name.includes('HTML'))) {
      return [
        { time: '14:00', task: `${levelPrefix} HTML & CSS`, duration: '60p' },
        { time: '16:00', task: 'Luyện tập JavaScript', duration: '45p' },
        { time: '20:00', task: 'Xây dựng UI Component', duration: '90p' },
      ];
    }
    
    if (subjects.some(s => s.name.includes('Node'))) {
      return [
        { time: '14:00', task: `${levelPrefix} Node.js`, duration: '60p' },
        { time: '16:00', task: 'Thiết kế Database', duration: '45p' },
        { time: '20:00', task: 'Viết API Endpoint', duration: '90p' },
      ];
    }

    if (subjects.some(s => s.name.includes('Cấu trúc'))) {
      return [
        { time: '14:00', task: `${levelPrefix} DSA`, duration: '60p' },
        { time: '16:00', task: 'Giải bài tập LeetCode', duration: '45p' },
        { time: '20:00', task: 'Tối ưu thuật toán', duration: '90p' },
      ];
    }

    return [
      { time: '14:00', task: 'Ôn tập kiến thức', duration: '60p' },
      { time: '16:00', task: 'Luyện tập kỹ năng', duration: '45p' },
      { time: '20:00', task: 'Dự án cá nhân', duration: '90p' },
    ];
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Chào buổi sáng, {user.name}! 👋</h1>
          <p className="text-zinc-500">Hôm nay bạn có {goals.filter(g => !g.completed).length} mục tiêu cần hoàn thành.</p>
        </div>
        <Button className="rounded-full gap-2 w-fit">
          <Plus size={18} />
          Thêm nhiệm vụ
        </Button>
      </div>

      {/* AI Insight Card */}
      <Card className="border-none bg-zinc-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <BrainCircuit size={120} />
        </div>
        <CardContent className="p-8 relative z-10">
          <div className="flex items-center gap-2 mb-4 text-zinc-400">
            <Sparkles size={18} className="text-amber-400" />
            <span className="text-sm font-bold uppercase tracking-wider">AI Insight</span>
          </div>
          <p className="text-xl font-medium leading-relaxed max-w-2xl">
            {isLoadingInsight ? 'Đang phân tích dữ liệu học tập của bạn...' : aiInsight}
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {subjects.map((subject) => (
          <Card key={subject.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${subject.color}15`, color: subject.color }}
                >
                  <BookOpen size={20} />
                </div>
                <Badge variant="secondary" className="bg-zinc-100 text-zinc-600 border-none">
                  {subject.completedHours}/{subject.targetHours}h
                </Badge>
              </div>
              <div>
                <h3 className="font-bold text-lg">{subject.name}</h3>
                <p className="text-sm text-zinc-500">Tiến độ tuần này</p>
              </div>
              <Progress 
                value={(subject.completedHours / subject.targetHours) * 100} 
                className="h-2"
              />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="text-zinc-400" size={20} />
              Mục tiêu hôm nay
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {goals.length > 0 ? goals.map((goal) => (
              <div 
                key={goal.id}
                onClick={() => toggleGoal(goal.id)}
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                  goal.completed ? 'bg-zinc-50 border-zinc-100 opacity-60' : 'bg-white hover:border-zinc-300'
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  goal.completed ? 'bg-zinc-900 border-zinc-900' : 'border-zinc-200'
                }`}>
                  {goal.completed && <CheckCircle2 size={14} className="text-white" />}
                </div>
                <span className={`flex-1 font-medium ${goal.completed ? 'line-through text-zinc-400' : ''}`}>
                  {goal.title}
                </span>
                {goal.subjectId && (
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
                    {subjects.find(s => s.id === goal.subjectId)?.name}
                  </Badge>
                )}
              </div>
            )) : (
              <div className="text-center py-8 text-zinc-400">Chưa có mục tiêu nào cho hôm nay.</div>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="text-zinc-400" size={20} />
              Lịch học sắp tới
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {getUpcomingSchedule().map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 text-sm font-bold text-zinc-400 pt-1">{item.time}</div>
                  <div className="flex-1 pb-6 border-l pl-6 relative">
                    <div className="absolute -left-1.5 top-2 w-3 h-3 rounded-full bg-zinc-900" />
                    <h4 className="font-bold">{item.task}</h4>
                    <p className="text-sm text-zinc-500">{item.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}

