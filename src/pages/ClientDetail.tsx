import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, AlertCircle, Trash2, Edit3, Activity, FileText, Users, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data
const clientsData: Record<string, any> = {
  "1": { id: "1", name: "Acme Corp", email: "admin@acme.com", status: "active", plan: "Pro", created: "Oct 12, 2023" },
  "2": { id: "2", name: "Globex Inc", email: "hello@globex.com", status: "pending", plan: "Basic", created: "Oct 24, 2023" },
  "3": { id: "3", name: "Soylent Corp", email: "hr@soylent.com", status: "active", plan: "Enterprise", created: "Aug 05, 2023" },
};

const mockChartData = [
  { name: 'Jan', exams: 4, attempts: 120 },
  { name: 'Feb', exams: 3, attempts: 210 },
  { name: 'Mar', exams: 7, attempts: 450 },
  { name: 'Apr', exams: 5, attempts: 380 },
  { name: 'May', exams: 12, attempts: 890 },
  { name: 'Jun', exams: 8, attempts: 650 },
];

const mockRecentExams = [
  { id: 1, name: "Q3 Compliance Training", attempts: 450, avgScore: "85%", created: "Oct 01, 2023" },
  { id: 2, name: "New Hire Onboarding", attempts: 120, avgScore: "92%", created: "Sep 15, 2023" },
  { id: 3, name: "Security Awareness 2023", attempts: 890, avgScore: "78%", created: "Aug 20, 2023" },
];

export default function ClientDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [client, setClient] = useState(clientsData[id || "1"] || clientsData["1"]);

  const handleAction = (action: string) => {
    if (action === "approve") {
      setClient({ ...client, status: "active" });
      toast.success("Client Approved");
    } else if (action === "suspend") {
      setClient({ ...client, status: "suspended" });
      toast.error("Client Suspended", { description: "Login access has been blocked." });
    } else if (action === "delete") {
      toast.success("Client Deleted", { description: "This action is irreversible." });
      navigate("/clients");
    }
  };

  if (!client) return <div className="p-8">Client not found</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="p-8 max-w-7xl mx-auto space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start space-x-4">
          <button
            onClick={() => navigate("/clients")}
            className="mt-1 p-2 -ml-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">{client.name}</h1>
            <div className="flex flex-wrap items-center mt-2 gap-3 text-sm text-zinc-500">
              <span>{client.email}</span>
              <span className="hidden sm:inline">•</span>
              <span>Joined {client.created}</span>
              <span className="hidden sm:inline">•</span>
              <span className={cn(
                "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ring-1 ring-inset",
                client.status === "active" && "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
                client.status === "pending" && "bg-amber-50 text-amber-700 ring-amber-600/20",
                client.status === "suspended" && "bg-rose-50 text-rose-700 ring-rose-600/20"
              )}>
                {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-zinc-100 text-zinc-700 ring-1 ring-inset ring-zinc-500/10">
                {client.plan} Plan
              </span>
            </div>
          </div>
        </div>

        {/* Actions Panel */}
        <div className="flex items-center space-x-3">
          {client.status === "pending" && (
            <button
              onClick={() => handleAction("approve")}
              className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg text-white bg-zinc-900 hover:bg-zinc-800 transition-colors shadow-sm"
            >
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Approve
            </button>
          )}
          {client.status === "active" && (
            <button
              onClick={() => handleAction("suspend")}
              className="inline-flex items-center px-4 py-2 border border-zinc-200 text-sm font-medium rounded-lg text-zinc-700 bg-white hover:bg-zinc-50 transition-colors shadow-sm"
            >
              <AlertCircle className="mr-2 h-4 w-4 text-zinc-400" />
              Suspend
            </button>
          )}
          <button
            onClick={() => toast.info("Change Plan Modal")}
            className="inline-flex items-center px-4 py-2 border border-zinc-200 text-sm font-medium rounded-lg text-zinc-700 bg-white hover:bg-zinc-50 transition-colors shadow-sm"
          >
            <Edit3 className="mr-2 h-4 w-4 text-zinc-400" />
            Plan
          </button>
          <button
            onClick={() => handleAction("delete")}
            className="inline-flex items-center px-4 py-2 border border-rose-200 text-sm font-medium rounded-lg text-rose-700 bg-rose-50 hover:bg-rose-100 transition-colors shadow-sm"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { name: "Total Exams Created", value: "39", icon: FileText },
          { name: "Total Exams Conducted", value: "1,460", icon: Activity },
          { name: "Total Students Attempted", value: "8,940", icon: Users },
          { name: "Avg Score", value: "82%", icon: TrendingUp },
        ].map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
            key={stat.name}
            className="bg-white border border-zinc-200/80 rounded-xl p-5 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] flex flex-col"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-zinc-500">{stat.name}</p>
              <div className="p-2 bg-zinc-50 rounded-lg border border-zinc-100">
                <stat.icon className="h-4 w-4 text-zinc-600" />
              </div>
            </div>
            <p className="text-3xl font-semibold text-zinc-900 tracking-tight">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Activity Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-zinc-200/80 rounded-xl p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)]">
          <h3 className="text-sm font-semibold text-zinc-900 mb-6">Exams Created Over Time</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} dx={-10} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e4e4e7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                  itemStyle={{ color: '#18181b', fontWeight: 500 }}
                />
                <Line type="monotone" dataKey="exams" stroke="#18181b" strokeWidth={2} dot={{ r: 4, fill: '#18181b', strokeWidth: 0 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white border border-zinc-200/80 rounded-xl p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)]">
          <h3 className="text-sm font-semibold text-zinc-900 mb-6">Student Attempts Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} dx={-10} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e4e4e7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                  itemStyle={{ color: '#18181b', fontWeight: 500 }}
                />
                <Line type="monotone" dataKey="attempts" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 0 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Exams Table */}
      <div className="bg-white border border-zinc-200/80 rounded-xl shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] overflow-hidden">
        <div className="px-6 py-5 border-b border-zinc-100">
          <h3 className="text-sm font-semibold text-zinc-900">Recent Exams</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-100">
            <thead className="bg-zinc-50/50">
              <tr>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">Exam Name</th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">Attempts</th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">Avg Score</th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">Created Date</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-zinc-100">
              {mockRecentExams.map((exam) => (
                <tr key={exam.id} className="hover:bg-zinc-50/80 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">{exam.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">{exam.attempts}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                      {exam.avgScore}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">{exam.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
