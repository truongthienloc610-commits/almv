import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Layout, Server, Binary, MoreHorizontal, ArrowRight, ChevronLeft, Shield, Zap, TrendingUp, Award, Clock, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import Logo from './Logo';

interface ITField {
  id: string;
  title: string;
  description: string;
  icon: any;
}

interface Level {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
}

const IT_FIELDS: ITField[] = [
  { id: 'frontend', title: 'Frontend', description: 'HTML, CSS, JavaScript, UI/UX', icon: Layout },
  { id: 'backend', title: 'Backend', description: 'Server, Database, API', icon: Server },
  { id: 'dsa', title: 'Cấu trúc dữ liệu & giải thuật', description: 'DSA, Problem Solving', icon: Binary },
  { id: 'other', title: 'Khác', description: 'AI, Mobile, DevOps...', icon: MoreHorizontal },
];

const LEVELS: Level[] = [
  { id: 'newbie', title: 'Bắt đầu từ vạch xuất phát', description: 'Tôi chưa biết gì cả', icon: Shield, color: 'text-emerald-500' },
  { id: 'beginner', title: 'Bắt đầu', description: 'Tôi đã biết một chút, nhưng về cơ bản là không nói được gì', icon: Zap, color: 'text-blue-500' },
  { id: 'intermediate', title: 'Đang tiến bộ đều', description: 'Tôi có thể nói chuyện cơ bản về một số chủ đề', icon: TrendingUp, color: 'text-amber-500' },
  { id: 'advanced', title: 'Đang cải thiện các kỹ năng', description: 'Tôi hiểu kha khá nhưng vẫn muốn giỏi hơn', icon: Award, color: 'text-purple-500' },
];

const GOALS = [
  { id: 'career', title: 'Phát triển sự nghiệp & thăng tiến' },
  { id: 'school', title: 'Phục vụ việc học tập tại trường' },
  { id: 'project', title: 'Xây dựng dự án cá nhân (Side Project)' },
  { id: 'interview', title: 'Chuẩn bị phỏng vấn xin việc' },
  { id: 'logic', title: 'Rèn luyện tư duy & trí óc' },
  { id: 'hobby', title: 'Khám phá công nghệ mới' },
];

const STUDY_TIMES = [
  { id: 'light', title: 'Dễ dàng', time: '5 phút / ngày', description: 'Dành cho người cực kỳ bận rộn', icon: Clock, color: 'text-emerald-500' },
  { id: 'regular', title: 'Vừa sức', time: '15 phút / ngày', description: 'Tạo thói quen học tập đều đặn', icon: Zap, color: 'text-blue-500' },
  { id: 'serious', title: 'Nghiêm túc', time: '30 phút / ngày', description: 'Tiến bộ nhanh chóng mỗi ngày', icon: TrendingUp, color: 'text-amber-500' },
  { id: 'intense', title: 'Siêu cấp', time: '60 phút / ngày', description: 'Dành cho người muốn bứt phá', icon: Flame, color: 'text-orange-500' },
];

export default function Onboarding({ onComplete }: { onComplete: (name: string, isIT: boolean, field: string, level: string, goals: string[], studyTime: string) => void }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const toggleGoal = (goalId: string) => {
    setSelectedGoals(prev => 
      prev.includes(goalId) ? prev.filter(id => id !== goalId) : [...prev, goalId]
    );
  };

  const handleNext = () => {
    if (step === 1 && name.trim() && selectedField) {
      setStep(2);
    } else if (step === 2 && selectedLevel) {
      setStep(3);
    } else if (step === 3 && selectedGoals.length > 0) {
      setStep(4);
    } else if (step === 4 && selectedTime) {
      const isIT = selectedField !== 'other';
      onComplete(name, isIT, selectedField!, selectedLevel!, selectedGoals, selectedTime);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 p-4 font-sans">
      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="max-w-xl w-full"
          >
            <Card className="border-none shadow-2xl overflow-hidden rounded-[2.5rem] bg-white">
              <div className="h-2 bg-blue-600 w-full" />
              <CardHeader className="text-center pt-12 pb-8">
                <Logo className="mx-auto mb-6" showTagline />
                <CardDescription className="text-zinc-500 mt-2 text-lg">Trợ lý học tập thông minh cho thế hệ số</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-8 pb-12 px-10">
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 ml-1">Tên của bạn</label>
                  <Input 
                    placeholder="Nhập tên hoặc nickname..." 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-14 rounded-2xl border-zinc-100 bg-zinc-50/50 focus:bg-white focus:ring-2 focus:ring-zinc-900 transition-all text-lg px-6"
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 ml-1">Lĩnh vực học tập</label>
                  <div className="grid grid-cols-2 gap-4">
                    {IT_FIELDS.map((field) => (
                      <button
                        key={field.id}
                        onClick={() => setSelectedField(field.id)}
                        className={`group p-6 rounded-3xl border-2 transition-all text-left flex flex-col gap-3 h-full ${
                          selectedField === field.id 
                          ? 'border-zinc-900 bg-zinc-900 text-white shadow-lg shadow-zinc-200' 
                          : 'border-zinc-50 bg-zinc-50/50 text-zinc-900 hover:border-zinc-200 hover:bg-white'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                          selectedField === field.id ? 'bg-white/10' : 'bg-white shadow-sm'
                        }`}>
                          <field.icon size={24} className={selectedField === field.id ? 'text-white' : 'text-zinc-900'} />
                        </div>
                        <div>
                          <h3 className="font-bold text-sm mb-1">{field.title}</h3>
                          <p className={`text-[10px] leading-tight line-clamp-2 ${
                            selectedField === field.id ? 'text-zinc-400' : 'text-zinc-500'
                          }`}>
                            {field.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <Button 
                  className="w-full h-16 text-lg font-bold rounded-2xl shadow-xl shadow-zinc-200 hover:translate-y-[-4px] active:translate-y-0 transition-all flex gap-2 mt-4"
                  onClick={handleNext}
                  disabled={!name.trim() || !selectedField}
                >
                  Tiếp tục
                  <ArrowRight size={20} />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : step === 2 ? (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-2xl w-full"
          >
            <div className="text-center mb-10">
              <Logo className="mx-auto mb-6 scale-75" />
              <h2 className="text-4xl font-display font-bold tracking-tight mb-4">Trình độ kỹ năng của bạn hiện tại là gì?</h2>
              <p className="text-zinc-500 text-lg">Để KMA-RES AI có thể lên kế hoạch cho các bài học của bạn</p>
            </div>

            <div className="space-y-4 mb-10">
              {LEVELS.map((level) => (
                <motion.button
                  key={level.id}
                  whileHover={{ scale: 1.01, x: 5 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedLevel(level.id)}
                  className={`w-full p-6 rounded-2xl border-2 text-left transition-all flex items-center gap-6 ${
                    selectedLevel === level.id 
                    ? 'border-zinc-900 bg-zinc-900 text-white shadow-xl' 
                    : 'border-zinc-100 bg-white text-zinc-900 hover:border-zinc-200'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    selectedLevel === level.id ? 'bg-white/10' : 'bg-zinc-50'
                  }`}>
                    <level.icon size={24} className={selectedLevel === level.id ? 'text-white' : level.color} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{level.title}</h3>
                    <p className={`text-sm ${selectedLevel === level.id ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      {level.description}
                    </p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedLevel === level.id ? 'border-white bg-white' : 'border-zinc-200'
                  }`}>
                    {selectedLevel === level.id && <div className="w-2.5 h-2.5 rounded-full bg-zinc-900" />}
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4">
              <Button 
                variant="ghost" 
                onClick={() => setStep(1)}
                className="h-16 px-8 text-lg font-bold rounded-2xl flex gap-2"
              >
                <ChevronLeft size={20} />
                Quay lại
              </Button>
              <Button 
                className="h-16 px-12 text-lg font-bold rounded-2xl shadow-2xl shadow-zinc-200 hover:translate-y-[-4px] active:translate-y-0 transition-all flex gap-3 min-w-[200px]"
                onClick={handleNext}
                disabled={!selectedLevel}
              >
                Tiếp tục
                <ArrowRight size={20} />
              </Button>
            </div>
          </motion.div>
        ) : step === 3 ? (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-4xl w-full"
          >
            <div className="text-center mb-12">
              <Logo className="mx-auto mb-6 scale-75" />
              <h2 className="text-5xl font-display font-bold tracking-tight mb-4 text-zinc-900">Mục tiêu học tập của bạn là gì?</h2>
              <p className="text-zinc-500 text-xl">Chúng tôi sẽ cá nhân hoá nội dung học tập của bạn<br/>nên bạn có thể chọn nhiều hơn một nhé</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {GOALS.map((goal) => (
                <button
                  key={goal.id}
                  onClick={() => toggleGoal(goal.id)}
                  className={`p-6 rounded-2xl border-2 transition-all flex items-center gap-4 text-left group ${
                    selectedGoals.includes(goal.id)
                    ? 'border-blue-600 bg-blue-50/50 text-blue-900'
                    : 'border-zinc-100 bg-white text-zinc-700 hover:border-zinc-200'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all ${
                    selectedGoals.includes(goal.id)
                    ? 'border-blue-600 bg-blue-600'
                    : 'border-zinc-200 bg-white group-hover:border-zinc-300'
                  }`}>
                    {selectedGoals.includes(goal.id) && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2 h-2 rounded-full bg-white"
                      />
                    )}
                  </div>
                  <span className="text-lg font-bold">{goal.title}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 max-w-2xl mx-auto">
              <Button 
                variant="ghost" 
                onClick={() => setStep(2)}
                className="h-16 px-8 text-lg font-bold rounded-2xl flex gap-2"
              >
                <ChevronLeft size={20} />
                Quay lại
              </Button>
              <Button 
                className="h-16 px-12 text-lg font-bold rounded-2xl bg-blue-600 hover:bg-blue-700 shadow-2xl shadow-blue-100 hover:translate-y-[-4px] active:translate-y-0 transition-all flex gap-3 min-w-[240px]"
                onClick={handleNext}
                disabled={selectedGoals.length === 0}
              >
                Tiếp tục
                <ArrowRight size={20} />
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="step4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="max-w-2xl w-full"
          >
            <div className="text-center mb-10">
              <Logo className="mx-auto mb-6 scale-75" />
              <h2 className="text-4xl font-display font-bold tracking-tight mb-4">Bạn muốn dành bao nhiêu thời gian mỗi ngày?</h2>
              <p className="text-zinc-500 text-lg">KMA-RES AI sẽ nhắc nhở bạn để duy trì thói quen</p>
            </div>

            <div className="space-y-4 mb-10">
              {STUDY_TIMES.map((time) => (
                <motion.button
                  key={time.id}
                  whileHover={{ scale: 1.01, x: 5 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedTime(time.id)}
                  className={`w-full p-6 rounded-2xl border-2 text-left transition-all flex items-center gap-6 ${
                    selectedTime === time.id 
                    ? 'border-blue-600 bg-blue-600 text-white shadow-xl shadow-blue-100' 
                    : 'border-zinc-100 bg-white text-zinc-900 hover:border-zinc-200'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    selectedTime === time.id ? 'bg-white/20' : 'bg-zinc-50'
                  }`}>
                    <time.icon size={24} className={selectedTime === time.id ? 'text-white' : time.color} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold">{time.title}</h3>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        selectedTime === time.id ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-500'
                      }`}>
                        {time.time}
                      </span>
                    </div>
                    <p className={`text-sm ${selectedTime === time.id ? 'text-blue-100' : 'text-zinc-500'}`}>
                      {time.description}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4">
              <Button 
                variant="ghost" 
                onClick={() => setStep(3)}
                className="h-16 px-8 text-lg font-bold rounded-2xl flex gap-2"
              >
                <ChevronLeft size={20} />
                Quay lại
              </Button>
              <Button 
                className="h-16 px-12 text-lg font-bold rounded-2xl bg-zinc-900 text-white shadow-2xl shadow-zinc-200 hover:translate-y-[-4px] active:translate-y-0 transition-all flex gap-3 min-w-[200px]"
                onClick={handleNext}
                disabled={!selectedTime}
              >
                Hoàn tất hành trình
                <ArrowRight size={20} />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

