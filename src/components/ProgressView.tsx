import { motion } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  AreaChart,
  Area,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Legend
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Subject } from '../types';

export default function ProgressView({ subjects }: { subjects: Subject[] }) {
  // Mock data for progress over time across subjects
  const timeData = [
    { day: 'T2', ...subjects.reduce((acc, s) => ({ ...acc, [s.name]: Math.floor(Math.random() * 60) + 30 }), {}) },
    { day: 'T3', ...subjects.reduce((acc, s) => ({ ...acc, [s.name]: Math.floor(Math.random() * 60) + 30 }), {}) },
    { day: 'T4', ...subjects.reduce((acc, s) => ({ ...acc, [s.name]: Math.floor(Math.random() * 60) + 30 }), {}) },
    { day: 'T5', ...subjects.reduce((acc, s) => ({ ...acc, [s.name]: Math.floor(Math.random() * 60) + 30 }), {}) },
    { day: 'T6', ...subjects.reduce((acc, s) => ({ ...acc, [s.name]: Math.floor(Math.random() * 60) + 30 }), {}) },
    { day: 'T7', ...subjects.reduce((acc, s) => ({ ...acc, [s.name]: Math.floor(Math.random() * 60) + 30 }), {}) },
    { day: 'CN', ...subjects.reduce((acc, s) => ({ ...acc, [s.name]: Math.floor(Math.random() * 60) + 30 }), {}) },
  ];

  const radarData = subjects.map(s => ({
    subject: s.name,
    A: (s.completedHours / s.targetHours) * 100,
    fullMark: 100,
  }));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Tiến độ theo thời gian</CardTitle>
            <CardDescription>Phân bổ thời gian học các môn trong tuần (Phút)</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="top" height={36}/>
                {subjects.map((s, i) => (
                  <Area 
                    key={s.id}
                    type="monotone" 
                    dataKey={s.name} 
                    stackId="1"
                    stroke={s.color} 
                    fill={s.color} 
                    fillOpacity={0.6}
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Cân bằng môn học</CardTitle>
            <CardDescription>Tỷ lệ hoàn thành mục tiêu (%)</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#f0f0f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Tiến độ"
                  dataKey="A"
                  stroke="#18181b"
                  fill="#18181b"
                  fillOpacity={0.5}
                />
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Tổng quan hoàn thành</CardTitle>
            <CardDescription>So sánh giờ học thực tế và mục tiêu</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjects} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="completedHours" name="Đã học" stackId="a" fill="#18181b" radius={[0, 0, 0, 0]} />
                <Bar dataKey="targetHours" name="Mục tiêu" stackId="a" fill="#f4f4f5" radius={[0, 4, 4, 0]} />
                <Legend />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle>Phân tích hiệu suất AI</CardTitle>
          <CardDescription>Dựa trên thói quen học tập của bạn</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-zinc-50 rounded-2xl space-y-2">
              <p className="text-sm text-zinc-500 font-medium">Giờ học hiệu quả nhất</p>
              <h4 className="text-2xl font-bold">19:00 - 21:00</h4>
              <p className="text-xs text-green-600 font-medium">↑ 15% tập trung</p>
            </div>
            <div className="p-6 bg-zinc-50 rounded-2xl space-y-2">
              <p className="text-sm text-zinc-500 font-medium">Môn học cần cải thiện</p>
              <h4 className="text-2xl font-bold">Ngữ văn</h4>
              <p className="text-xs text-amber-600 font-medium">Cần thêm 2h/tuần</p>
            </div>
            <div className="p-6 bg-zinc-50 rounded-2xl space-y-2">
              <p className="text-sm text-zinc-500 font-medium">Chuỗi ngày học tập</p>
              <h4 className="text-2xl font-bold">12 Ngày</h4>
              <p className="text-xs text-zinc-400 font-medium">Kỷ lục: 15 ngày</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
