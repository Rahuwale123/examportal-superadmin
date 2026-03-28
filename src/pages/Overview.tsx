import React from "react";
import { motion } from "motion/react";
import { Users, CheckCircle, Clock, FileText, Activity, ArrowUpRight, ArrowDownRight } from "lucide-react";

const metrics = [
  { name: "Total Clients", value: "142", trend: "+12%", trendUp: true, icon: Users },
  { name: "Active Clients", value: "118", trend: "+8%", trendUp: true, icon: CheckCircle },
  { name: "Pending Clients", value: "12", trend: "-2%", trendUp: false, icon: Clock },
  { name: "Exams Conducted", value: "4,209", trend: "+24%", trendUp: true, icon: FileText },
];

const secondaryMetrics = [
  { name: "Total Students Attempted", value: "89,402" },
  { name: "Today's Activity", value: "+342" },
  { name: "Recent Client Activity", value: "12 mins ago" },
];

const activities = [
  { id: 1, content: "Client A created 2 exams", time: "10 mins ago", type: "exam" },
  { id: 2, content: "Client B got approved", time: "1 hour ago", type: "approval" },
  { id: 3, content: "Client C reached 1000 attempts", time: "3 hours ago", type: "milestone" },
  { id: 4, content: "Client D suspended due to policy violation", time: "5 hours ago", type: "suspension" },
  { id: 5, content: "Client E upgraded to Pro Plan", time: "1 day ago", type: "upgrade" },
];

export default function Overview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="p-8 max-w-7xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Overview</h1>
        <p className="text-sm text-zinc-500 mt-1">A high-level view of your platform's performance.</p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((item, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
            key={item.name}
            className="bg-white border border-zinc-200/80 rounded-xl p-5 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] flex flex-col"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-zinc-500">{item.name}</p>
              <div className="p-2 bg-zinc-50 rounded-lg border border-zinc-100">
                <item.icon className="h-4 w-4 text-zinc-600" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-semibold text-zinc-900 tracking-tight">{item.value}</p>
              <span className={`text-xs font-medium flex items-center ${item.trendUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                {item.trendUp ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
                {item.trend}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Secondary Metrics */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {secondaryMetrics.map((item) => (
              <div
                key={item.name}
                className="bg-white border border-zinc-200/80 rounded-xl p-5 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)]"
              >
                <p className="text-sm font-medium text-zinc-500">{item.name}</p>
                <p className="mt-2 text-xl font-semibold text-zinc-900 tracking-tight">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Chart Placeholder */}
          <div className="bg-white border border-zinc-200/80 rounded-xl p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] h-80 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-semibold text-zinc-900">Platform Activity</h3>
              <select className="text-xs border-zinc-200 rounded-md text-zinc-500 bg-zinc-50 px-2 py-1 outline-none">
                <option>Last 30 Days</option>
                <option>Last 7 Days</option>
              </select>
            </div>
            <div className="flex-1 border border-dashed border-zinc-200 rounded-lg flex items-center justify-center bg-zinc-50/50">
              <div className="text-center">
                <Activity className="mx-auto h-6 w-6 text-zinc-400 mb-2" />
                <p className="text-xs font-medium text-zinc-500">Activity visualization</p>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white border border-zinc-200/80 rounded-xl shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] flex flex-col h-[500px]">
          <div className="p-5 border-b border-zinc-100">
            <h3 className="text-sm font-semibold text-zinc-900">Activity Feed</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-5">
            <ul className="space-y-6">
              {activities.map((activity, activityIdx) => (
                <li key={activity.id} className="relative flex gap-x-4">
                  <div
                    className={
                      activityIdx === activities.length - 1
                        ? "h-6 absolute left-0 top-0 flex w-6 justify-center"
                        : "h-full absolute left-0 top-0 flex w-6 justify-center"
                    }
                  >
                    <div className="w-px bg-zinc-200" />
                  </div>
                  <div className="relative flex h-6 w-6 flex-none items-center justify-center bg-white">
                    <div className="h-2 w-2 rounded-full bg-zinc-300 ring-2 ring-white" />
                  </div>
                  <div className="flex-auto py-0.5 text-sm leading-5">
                    <span className="font-medium text-zinc-900">{activity.content}</span>
                    <span className="ml-2 text-xs text-zinc-500">{activity.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
