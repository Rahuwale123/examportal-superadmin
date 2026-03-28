import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Search, AlertCircle, PlayCircle, Filter, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

// Mock Data
const initialClients = [
  { id: "1", name: "Acme Corp", email: "admin@acme.com", status: "active", plan: "Pro", exams: 12, students: 450, created: "Oct 12, 2023" },
  { id: "2", name: "Globex Inc", email: "hello@globex.com", status: "pending", plan: "Basic", exams: 0, students: 0, created: "Oct 24, 2023" },
  { id: "3", name: "Soylent Corp", email: "hr@soylent.com", status: "active", plan: "Enterprise", exams: 45, students: 2100, created: "Aug 05, 2023" },
  { id: "4", name: "Initech", email: "lumbergh@initech.com", status: "suspended", plan: "Pro", exams: 5, students: 120, created: "Sep 15, 2023" },
  { id: "5", name: "Umbrella Corp", email: "admin@umbrella.com", status: "pending", plan: "Enterprise", exams: 0, students: 0, created: "Oct 25, 2023" },
];

export default function Clients() {
  const navigate = useNavigate();
  const [clients, setClients] = useState(initialClients);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("all");

  // Modal State
  const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);
  const [clientToApprove, setClientToApprove] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newClient, setNewClient] = useState({ name: "", email: "", plan: "Basic" });

  const filteredClients = clients.filter((client) => {
    const matchesSearch = client.name.toLowerCase().includes(search.toLowerCase()) || client.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || client.status === statusFilter;
    const matchesPlan = planFilter === "all" || client.plan.toLowerCase() === planFilter.toLowerCase();
    return matchesSearch && matchesStatus && matchesPlan;
  });

  const handleApproveClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setClientToApprove(id);
    setIsApproveModalOpen(true);
  };

  const confirmApprove = () => {
    if (clientToApprove) {
      setClients(clients.map(c => c.id === clientToApprove ? { ...c, status: "active" } : c));
      toast.success("Client Approved", { description: "An email has been sent to the client." });
    }
    setIsApproveModalOpen(false);
    setClientToApprove(null);
  };

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClient.name || !newClient.email) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const client = {
      id: Math.random().toString(36).substr(2, 9),
      name: newClient.name,
      email: newClient.email,
      status: "active",
      plan: newClient.plan,
      exams: 0,
      students: 0,
      created: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    };
    setClients([client, ...clients]);
    setIsAddModalOpen(false);
    setNewClient({ name: "", email: "", plan: "Basic" });
    toast.success("Client Added", { description: `${client.name} has been successfully added.` });
  };

  const handleAction = (e: React.MouseEvent, id: string, action: string) => {
    e.stopPropagation();
    if (action === "suspend") {
      setClients(clients.map(c => c.id === id ? { ...c, status: "suspended" } : c));
      toast.error("Client Suspended", { description: "Login access has been blocked." });
    } else if (action === "reactivate") {
      setClients(clients.map(c => c.id === id ? { ...c, status: "active" } : c));
      toast.success("Client Reactivated");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="p-8 max-w-7xl mx-auto space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Clients</h1>
          <p className="text-sm text-zinc-500 mt-1">Manage your platform's clients and their access.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors shadow-sm"
        >
          Add Client
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-zinc-200/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all shadow-sm"
          />
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-40">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full appearance-none pl-3 pr-8 py-2 text-sm bg-white border border-zinc-200/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 shadow-sm"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-3 w-3 text-zinc-400 pointer-events-none" />
          </div>
          <div className="relative w-full sm:w-40">
            <select
              value={planFilter}
              onChange={(e) => setPlanFilter(e.target.value)}
              className="w-full appearance-none pl-3 pr-8 py-2 text-sm bg-white border border-zinc-200/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 shadow-sm"
            >
              <option value="all">All Plans</option>
              <option value="basic">Basic</option>
              <option value="pro">Pro</option>
              <option value="enterprise">Enterprise</option>
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-3 w-3 text-zinc-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-zinc-200/80 rounded-xl shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-100">
            <thead className="bg-zinc-50/50">
              <tr>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">Client</th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">Plan</th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">Exams</th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">Students</th>
                <th scope="col" className="px-6 py-3.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">Created</th>
                <th scope="col" className="relative px-6 py-3.5"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 bg-white">
              {filteredClients.map((client) => (
                <tr
                  key={client.id}
                  onClick={() => navigate(`/clients/${client.id}`)}
                  className={cn(
                    "cursor-pointer transition-colors hover:bg-zinc-50/80 group",
                    client.status === "pending" && "bg-amber-50/30 hover:bg-amber-50/50"
                  )}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-9 w-9 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-600 font-semibold text-xs">
                        {client.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-zinc-900">{client.name}</div>
                        <div className="text-xs text-zinc-500">{client.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ring-1 ring-inset",
                      client.status === "active" && "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
                      client.status === "pending" && "bg-amber-50 text-amber-700 ring-amber-600/20",
                      client.status === "suspended" && "bg-rose-50 text-rose-700 ring-rose-600/20"
                    )}>
                      {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-600 font-medium">{client.plan}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">{client.exams}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">{client.students}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">{client.created}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {client.status === "pending" ? (
                      <button
                        onClick={(e) => handleApproveClick(e, client.id)}
                        className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md text-white bg-zinc-900 hover:bg-zinc-800 transition-colors shadow-sm"
                      >
                        Approve
                      </button>
                    ) : (
                      <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {client.status === "active" && (
                          <button onClick={(e) => handleAction(e, client.id, "suspend")} className="p-1.5 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors" title="Suspend">
                            <AlertCircle className="h-4 w-4" />
                          </button>
                        )}
                        {client.status === "suspended" && (
                          <button onClick={(e) => handleAction(e, client.id, "reactivate")} className="p-1.5 text-zinc-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors" title="Reactivate">
                            <PlayCircle className="h-4 w-4" />
                          </button>
                        )}
                        <button onClick={(e) => { e.stopPropagation(); }} className="p-1.5 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-md transition-colors">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredClients.length === 0 && (
            <div className="p-12 text-center">
              <p className="text-sm font-medium text-zinc-900">No clients found</p>
              <p className="text-sm text-zinc-500 mt-1">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>

      {/* Approve Modal */}
      <AnimatePresence>
        {isApproveModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/20 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 border border-zinc-200/50"
            >
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">Approve Client</h3>
              <p className="text-sm text-zinc-500 mb-6 leading-relaxed">
                Are you sure you want to approve this client? They will be granted access to the platform and an email notification will be sent.
              </p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setIsApproveModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmApprove}
                  className="px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors shadow-sm"
                >
                  Approve Client
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Add Client Modal */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/20 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 border border-zinc-200/50"
            >
              <h3 className="text-lg font-semibold text-zinc-900 mb-6">Add New Client</h3>
              <form onSubmit={handleAddClient} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-zinc-700 mb-1">Client Name</label>
                  <input
                    id="name"
                    type="text"
                    value={newClient.name}
                    onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white border border-zinc-200/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all shadow-sm"
                    placeholder="e.g. Acme Corp"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-zinc-700 mb-1">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    value={newClient.email}
                    onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white border border-zinc-200/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all shadow-sm"
                    placeholder="admin@acme.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="plan" className="block text-xs font-medium text-zinc-700 mb-1">Plan</label>
                  <select
                    id="plan"
                    value={newClient.plan}
                    onChange={(e) => setNewClient({ ...newClient, plan: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white border border-zinc-200/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all shadow-sm"
                  >
                    <option value="Basic">Basic</option>
                    <option value="Pro">Pro</option>
                    <option value="Enterprise">Enterprise</option>
                  </select>
                </div>
                <div className="flex justify-end space-x-3 mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors shadow-sm"
                  >
                    Add Client
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
