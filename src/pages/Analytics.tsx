import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { TrendingUp, Users, FileText, CheckCircle2, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const examData = [
  { name: 'Jan', exams: 400, passRate: 85 },
  { name: 'Feb', exams: 300, passRate: 82 },
  { name: 'Mar', exams: 550, passRate: 88 },
  { name: 'Apr', exams: 450, passRate: 86 },
  { name: 'May', exams: 600, passRate: 90 },
  { name: 'Jun', exams: 700, passRate: 92 },
  { name: 'Jul', exams: 650, passRate: 89 },
];

const clientUtilization = [
  { name: 'Acme Corp', exams: 4200, students: 1200, passRate: 88, hours: 3150, trend: '+12%' },
  { name: 'Globex', exams: 3100, students: 800, passRate: 92, hours: 2400, trend: '+8%' },
  { name: 'Initech', exams: 2800, students: 600, passRate: 75, hours: 1950, trend: '-3%' },
  { name: 'Soylent', exams: 1500, students: 400, passRate: 85, hours: 1100, trend: '+15%' },
  { name: 'Umbrella', exams: 950, students: 300, passRate: 90, hours: 800, trend: '+5%' },
];

const passFailData = [
  { name: 'Passed', value: 85 },
  { name: 'Failed', value: 15 },
];

const COLORS = ['#18181b', '#e4e4e7']; // zinc-900, zinc-200

const StatCard = ({ title, value, change, trend, icon: Icon }: any) => (
  <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-sm font-medium text-zinc-500">{title}</h3>
      <div className="p-2 bg-zinc-50 rounded-lg">
        <Icon className="w-5 h-5 text-zinc-700" />
      </div>
    </div>
    <div className="flex items-baseline space-x-2">
      <span className="text-3xl font-bold text-zinc-900">{value}</span>
      <span className={`flex items-center text-xs font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
        {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
        {change}
      </span>
    </div>
  </div>
);

export default function Analytics() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 max-w-7xl mx-auto space-y-8"
    >
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Analytics</h1>
          <p className="text-sm text-zinc-500 mt-1">Detailed insights into platform usage and performance.</p>
        </div>
        <div className="flex items-center space-x-2">
          <select className="px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 shadow-sm">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Year</option>
            <option>All Time</option>
          </select>
          <button className="px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors shadow-sm">
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Exams Taken" value="12,450" change="+14.5%" trend="up" icon={FileText} />
        <StatCard title="Average Pass Rate" value="88.2%" change="+2.1%" trend="up" icon={CheckCircle2} />
        <StatCard title="Active Students" value="8,234" change="+5.4%" trend="up" icon={Users} />
        <StatCard title="Avg. Completion Time" value="42m" change="-1.2%" trend="down" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h3 className="text-base font-semibold text-zinc-900 mb-6">Exams Administered Over Time</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={examData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorExams" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#18181b" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#18181b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} />
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e4e4e7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#e4e4e7', strokeWidth: 2 }}
                />
                <Area type="monotone" dataKey="exams" stroke="#18181b" strokeWidth={2} fillOpacity={1} fill="url(#colorExams)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pass/Fail Donut */}
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm flex flex-col">
          <h3 className="text-base font-semibold text-zinc-900 mb-6">Pass vs Fail Ratio</h3>
          <div className="flex-1 min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={passFailData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {passFailData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e4e4e7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-bold text-zinc-900">85%</span>
              <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Passed</span>
            </div>
          </div>
          <div className="flex justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-zinc-900"></div>
              <span className="text-sm text-zinc-600">Passed (85%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-zinc-200"></div>
              <span className="text-sm text-zinc-600">Failed (15%)</span>
            </div>
          </div>
        </div>

        {/* Top Clients Bar Chart */}
        <div className="lg:col-span-3 bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h3 className="text-base font-semibold text-zinc-900 mb-6">Top Clients by Exam Volume (Utilization)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={clientUtilization} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e4e4e7" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} width={100} />
                <RechartsTooltip 
                  cursor={{ fill: '#f4f4f5' }}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e4e4e7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="exams" fill="#18181b" radius={[0, 4, 4, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Client Utilization & Performance Table */}
        <div className="lg:col-span-3 bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h3 className="text-base font-semibold text-zinc-900 mb-6">Client Utilization & Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-zinc-500 uppercase bg-zinc-50 border-b border-zinc-200">
                <tr>
                  <th className="px-4 py-3 font-medium">Client</th>
                  <th className="px-4 py-3 font-medium">Exams Conducted</th>
                  <th className="px-4 py-3 font-medium">Active Students</th>
                  <th className="px-4 py-3 font-medium">Avg Pass Rate</th>
                  <th className="px-4 py-3 font-medium">Proctoring Hours</th>
                  <th className="px-4 py-3 font-medium">Usage Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {clientUtilization.map((client, i) => (
                  <tr key={i} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-zinc-900">{client.name}</td>
                    <td className="px-4 py-3 text-zinc-600">{client.exams.toLocaleString()}</td>
                    <td className="px-4 py-3 text-zinc-600">{client.students.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-600">{client.passRate}%</span>
                        <div className="w-16 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${client.passRate >= 80 ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                            style={{ width: `${client.passRate}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-zinc-600">{client.hours.toLocaleString()}h</td>
                    <td className={`px-4 py-3 font-medium ${client.trend.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {client.trend}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
