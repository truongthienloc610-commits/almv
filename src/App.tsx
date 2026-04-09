import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  MessageSquare, 
  TrendingUp, 
  LogOut,
  BrainCircuit
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Subject, 
  DailyGoal, 
  UserProfile, 
  ChatMessage 
} from './types';
import Dashboard from './components/Dashboard';
import Tutor from './components/Tutor';
import ProgressView from './components/ProgressView';
import Planner from './components/Planner';
import Onboarding from './components/Onboarding';
import Logo from './components/Logo';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [goals, setGoals] = useState<DailyGoal[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('kma_user');
    const savedSubjects = localStorage.getItem('kma_subjects');
    const savedGoals = localStorage.getItem('kma_goals');

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedSubjects) setSubjects(JSON.parse(savedSubjects));
    if (savedGoals) setGoals(JSON.parse(savedGoals));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('kma_user', JSON.stringify(user));
    localStorage.setItem('kma_subjects', JSON.stringify(subjects));
    localStorage.setItem('kma_goals', JSON.stringify(goals));
  }, [user, subjects, goals]);

  if (!user) {
    return <Onboarding onComplete={(name, isIT, field, level, selectedGoals, studyTime) => {
      setUser({ name, grade: isIT ? 'Đại học' : '12', level, goals: selectedGoals, studyTime, onboardingCompleted: true });
      
      if (isIT) {
        let specializedSubjects: Subject[] = [];
        let specializedGoals: DailyGoal[] = [];

        // Adjust hours based on level and study time
        const levelMultiplier = level === 'newbie' ? 0.7 : level === 'beginner' ? 1 : level === 'intermediate' ? 1.3 : 1.6;
        const timeMultiplier = studyTime === 'light' ? 0.3 : studyTime === 'regular' ? 1 : studyTime === 'serious' ? 2 : 4;
        const multiplier = levelMultiplier * timeMultiplier;

        if (field === 'frontend') {
          specializedSubjects = [
            { id: 'f1', name: 'HTML & CSS', color: '#e44d26', targetHours: Math.round(10 * multiplier), completedHours: 2 },
            { id: 'f2', name: 'JavaScript ES6', color: '#f7df1e', targetHours: Math.round(15 * multiplier), completedHours: 4 },
            { id: 'f3', name: 'React.js', color: '#61dafb', targetHours: Math.round(20 * multiplier), completedHours: 0 },
            { id: 'f4', name: 'UI/UX Design', color: '#ff7262', targetHours: Math.round(8 * multiplier), completedHours: 1 },
          ];

          if (level === 'newbie') {
            specializedGoals = [
              { id: 'fg1', title: 'Học các thẻ HTML cơ bản (h1, p, a)', completed: false, subjectId: 'f1' },
              { id: 'fg2', title: 'Cách nhúng CSS vào trang web', completed: false, subjectId: 'f1' },
              { id: 'fg3', title: 'Làm quen với biến trong JavaScript', completed: false, subjectId: 'f2' },
            ];
          } else if (level === 'beginner') {
            specializedGoals = [
              { id: 'fg1', title: 'Xây dựng layout bằng Flexbox/Grid', completed: false, subjectId: 'f1' },
              { id: 'fg2', title: 'Học về Promise & Async/Await', completed: false, subjectId: 'f2' },
              { id: 'fg3', title: 'Cài đặt môi trường Vite + React', completed: true, subjectId: 'f3' },
            ];
          } else if (level === 'intermediate') {
            specializedGoals = [
              { id: 'fg1', title: 'Quản lý state với Zustand/Redux', completed: false, subjectId: 'f3' },
              { id: 'fg2', title: 'Tối ưu hóa Performance React (useMemo, useCallback)', completed: false, subjectId: 'f3' },
              { id: 'fg3', title: 'Thiết kế hệ thống Design System cơ bản', completed: false, subjectId: 'f4' },
            ];
          } else {
            specializedGoals = [
              { id: 'fg1', title: 'Xây dựng kiến trúc Micro-frontends', completed: false, subjectId: 'f3' },
              { id: 'fg2', title: 'Tối ưu hóa Core Web Vitals', completed: false, subjectId: 'f1' },
              { id: 'fg3', title: 'Triển khai Server Side Rendering (Next.js)', completed: false, subjectId: 'f3' },
            ];
          }
        } else if (field === 'backend') {
          specializedSubjects = [
            { id: 'b1', name: 'Node.js & Express', color: '#339933', targetHours: Math.round(15 * multiplier), completedHours: 3 },
            { id: 'b2', name: 'SQL & Databases', color: '#4479a1', targetHours: Math.round(12 * multiplier), completedHours: 2 },
            { id: 'b3', name: 'RESTful API Design', color: '#005571', targetHours: Math.round(10 * multiplier), completedHours: 1 },
            { id: 'b4', name: 'Authentication', color: '#ff9900', targetHours: Math.round(8 * multiplier), completedHours: 0 },
          ];

          if (level === 'newbie') {
            specializedGoals = [
              { id: 'bg1', title: 'Cài đặt Node.js và chạy Hello World', completed: true, subjectId: 'b1' },
              { id: 'bg2', title: 'Tìm hiểu về HTTP Methods (GET, POST)', completed: false, subjectId: 'b3' },
            ];
          } else if (level === 'beginner') {
            specializedGoals = [
              { id: 'bg1', title: 'Tạo server Express cơ bản', completed: true, subjectId: 'b1' },
              { id: 'bg2', title: 'Viết câu lệnh JOIN trong SQL', completed: false, subjectId: 'b2' },
            ];
          } else if (level === 'intermediate') {
            specializedGoals = [
              { id: 'bg1', title: 'Triển khai JWT Authentication', completed: false, subjectId: 'b4' },
              { id: 'bg2', title: 'Tối ưu hóa câu lệnh Query SQL', completed: false, subjectId: 'b2' },
            ];
          } else {
            specializedGoals = [
              { id: 'bg1', title: 'Thiết kế kiến trúc Microservices', completed: false, subjectId: 'b1' },
              { id: 'bg2', title: 'Sử dụng Redis cho Caching', completed: false, subjectId: 'b2' },
            ];
          }
        } else if (field === 'dsa') {
          specializedSubjects = [
            { id: 'd1', name: 'Cấu trúc dữ liệu', color: '#10b981', targetHours: Math.round(20 * multiplier), completedHours: 5 },
            { id: 'd2', name: 'Giải thuật cơ bản', color: '#3b82f6', targetHours: Math.round(15 * multiplier), completedHours: 3 },
            { id: 'd3', name: 'LeetCode / Codeforces', color: '#f59e0b', targetHours: Math.round(25 * multiplier), completedHours: 2 },
          ];

          if (level === 'newbie') {
            specializedGoals = [
              { id: 'dg1', title: 'Tìm hiểu về Mảng (Array)', completed: false, subjectId: 'd1' },
              { id: 'dg2', title: 'Học về vòng lặp và điều kiện', completed: true, subjectId: 'd2' },
            ];
          } else if (level === 'beginner') {
            specializedGoals = [
              { id: 'dg1', title: 'Cài đặt Linked List', completed: false, subjectId: 'd1' },
              { id: 'dg2', title: 'Giải 3 bài toán Two Pointers', completed: false, subjectId: 'd3' },
            ];
          } else if (level === 'intermediate') {
            specializedGoals = [
              { id: 'dg1', title: 'Học về Cây nhị phân (Binary Tree)', completed: false, subjectId: 'd1' },
              { id: 'dg2', title: 'Giải bài toán Quy hoạch động cơ bản', completed: false, subjectId: 'd3' },
            ];
          } else {
            specializedGoals = [
              { id: 'dg1', title: 'Cấu trúc dữ liệu nâng cao (Segment Tree)', completed: false, subjectId: 'd1' },
              { id: 'dg2', title: 'Giải các bài toán Hard trên LeetCode', completed: false, subjectId: 'd3' },
            ];
          }
        } else {
          specializedSubjects = [
            { id: 'o1', name: 'Công nghệ mới', color: '#8b5cf6', targetHours: Math.round(10 * multiplier), completedHours: 1 },
            { id: 'o2', name: 'Kỹ năng mềm', color: '#ec4899', targetHours: Math.round(5 * multiplier), completedHours: 2 },
          ];
          specializedGoals = [
            { id: 'og1', title: 'Tìm hiểu về Docker cơ bản', completed: false, subjectId: 'o1' },
          ];
        }

        setSubjects(specializedSubjects);
        setGoals(specializedGoals);
      } else {
        setSubjects([
          { id: '1', name: 'Toán học', color: '#ef4444', targetHours: 10, completedHours: 4 },
          { id: '2', name: 'Ngữ văn', color: '#3b82f6', targetHours: 8, completedHours: 2 },
          { id: '3', name: 'Tiếng Anh', color: '#10b981', targetHours: 12, completedHours: 6 },
        ]);
        setGoals([
          { id: '1', title: 'Giải 5 bài toán tích phân', completed: false, subjectId: '1' },
          { id: '2', title: 'Học 20 từ vựng IELTS', completed: true, subjectId: '3' },
          { id: '3', title: 'Đọc tác phẩm Vợ Chồng A Phủ', completed: false, subjectId: '2' },
        ]);
      }
    }} />;
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      <aside className="w-64 border-r bg-white hidden md:flex flex-col">
        <div className="p-6">
          <Logo className="scale-90 origin-left" />
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Tổng quan' },
            { id: 'planner', icon: BookOpen, label: 'Lộ trình học' },
            { id: 'tutor', icon: MessageSquare, label: 'Trợ lý AI' },
            { id: 'progress', icon: TrendingUp, label: 'Tiến độ' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                ? 'bg-zinc-900 text-white shadow-lg shadow-zinc-200' 
                : 'text-zinc-500 hover:bg-zinc-100'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center font-bold">
              {user.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{user.name}</p>
              <p className="text-xs text-zinc-500">Lớp {user.grade}</p>
            </div>
            <button onClick={() => setUser(null)} className="text-zinc-400 hover:text-red-500">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-hidden flex flex-col">
        <ScrollArea className="flex-1">
          <div className="p-8 max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' && <Dashboard user={user} subjects={subjects} goals={goals} setGoals={setGoals} />}
              {activeTab === 'planner' && <Planner subjects={subjects} />}
              {activeTab === 'tutor' && <Tutor user={user} chatHistory={chatHistory} setChatHistory={setChatHistory} />}
              {activeTab === 'progress' && <ProgressView subjects={subjects} />}
            </AnimatePresence>
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}
