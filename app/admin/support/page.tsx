"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { DEMO_TICKETS, type SupportTicket } from "@/lib/admin-demo-data";

export default function AdminSupportPage() {
 const [tickets, setTickets] = useState<SupportTicket[]>(DEMO_TICKETS);
 const [selectedId, setSelectedId] = useState<string>(DEMO_TICKETS[0].id);
 const [statusFilter, setStatusFilter] = useState<string>("All");
 const [reply, setReply] = useState("");

 const filteredTickets = tickets.filter(
 (t) => statusFilter === "All" || t.status === statusFilter,
 );
 const activeTicket =
 tickets.find((t) => t.id === selectedId) ?? filteredTickets[0] ?? null;

 function handleSendReply(e: React.FormEvent) {
 e.preventDefault();
 if (!activeTicket || !reply.trim()) return;
 const text = reply.trim();
 setTickets((prev) =>
 prev.map((t) =>
 t.id === activeTicket.id
 ? {
 ...t,
 status: t.status === "Open" ? "In Progress" : t.status,
 updatedAt: "Just now",
 messages: [
 ...t.messages,
 {
 sender: "Support",
 author: "Daniel Mathews (Demo)",
 time: "Just now",
 body: text,
 },
 ],
 }
 : t,
 ),
 );
 setReply("");
 }

 function updateStatus(id: string, nextStatus: SupportTicket["status"]) {
 setTickets((prev) =>
 prev.map((t) =>
 t.id === id ? { ...t, status: nextStatus, updatedAt: "Just now" } : t,
 ),
 );
 }

 return (
 <AdminShell
 title="Support"
 subtitle="Respond to church leaders and walkers — private walk notes remain hidden from support staff"
 >
 <div className="grid grid-cols-1 gap-6 lg:grid-cols-[360px_1fr]">
 {/* Left Ticket List */}
 <section className="rounded-3xl bg-[#101013] p-4">
 <div className="flex flex-wrap gap-1.5 pb-3">
 {(["All", "Open", "In Progress", "Closed"] as const).map((tab) => (
 <button
 key={tab}
 type="button"
 onClick={() => setStatusFilter(tab)}
 className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
 statusFilter === tab
 ? "bg-[#0015ff] text-white"
 : "bg-[#08080b] text-zinc-400 hover:text-white"
 }`}
 >
 {tab}
 </button>
 ))}
 </div>

 <div className="space-y-2">
 {filteredTickets.map((ticket) => {
 const selected = activeTicket?.id === ticket.id;
 return (
 <button
 key={ticket.id}
 type="button"
 onClick={() => setSelectedId(ticket.id)}
 className={`w-full cursor-pointer rounded-2xl p-3.5 text-left transition-all ${
 selected
 ? " bg-[#0015ff]/10"
 : " bg-[#08080b] "
 }`}
 >
 <div className="flex items-center justify-between gap-2">
 <span className="font-mono text-[11px] text-blue-400">
 #{ticket.id}
 </span>
 <span
 className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
 ticket.status === "Open"
 ? "bg-amber-500/15 text-amber-300"
 : ticket.status === "In Progress"
 ? "bg-[#0015ff]/20 text-blue-300"
 : "bg-emerald-500/15 text-emerald-300"
 }`}
 >
 {ticket.status}
 </span>
 </div>
 <p className="mt-1.5 text-xs font-medium text-white">
 {ticket.subject}
 </p>
 <p className="mt-1 text-[11px] text-zinc-400">
 {ticket.requesterName} · {ticket.church}
 </p>
 </button>
 );
 })}
 </div>
 </section>

 {/* Right Ticket Conversation */}
 <section className="flex flex-col justify-between rounded-3xl bg-[#101013] p-6">
 {activeTicket ? (
 <>
 <div>
 <div className="flex flex-wrap items-start justify-between gap-3 pb-4">
 <div>
 <div className="flex items-center gap-2 text-xs text-zinc-400">
 <span className="font-mono text-blue-400">
 #{activeTicket.id}
 </span>
 <span>·</span>
 <span>{activeTicket.category}</span>
 <span>·</span>
 <span>Assigned to {activeTicket.assignedTo}</span>
 </div>
 <h2 className="mt-1 font-display text-lg font-medium text-white">
 {activeTicket.subject}
 </h2>
 <p className="mt-0.5 text-xs text-zinc-400">
 {activeTicket.requesterName} (
 {activeTicket.requesterEmail})
 </p>
 </div>

 <select
 aria-label="Ticket status"
 value={activeTicket.status}
 onChange={(e) =>
 updateStatus(
 activeTicket.id,
 e.target.value as SupportTicket["status"],
 )
 }
 className="rounded-full bg-[#08080b] px-3 py-1.5 text-xs text-white focus:outline-none"
 >
 <option value="Open">Open</option>
 <option value="In Progress">In Progress</option>
 <option value="Closed">Closed</option>
 </select>
 </div>

 <div className="mt-5 space-y-3">
 {activeTicket.messages.map((msg, idx) => (
 <div
 key={idx}
 className={`rounded-2xl p-4 ${
 msg.sender === "Support"
 ? "ml-6 bg-[#0015ff]/10"
 : "mr-6 bg-[#08080b]"
 }`}
 >
 <div className="flex items-center justify-between text-[11px] text-zinc-400">
 <span className="font-medium text-white">
 {msg.author}
 </span>
 <span>{msg.time}</span>
 </div>
 <p className="mt-2 text-xs leading-relaxed text-zinc-200 sm:text-sm">
 {msg.body}
 </p>
 </div>
 ))}
 </div>
 </div>

 <form
 onSubmit={handleSendReply}
 className="mt-6 flex items-center gap-2 pt-4"
 >
 <input
 type="text"
 value={reply}
 onChange={(e) => setReply(e.target.value)}
 placeholder="Write a demo reply to this ticket..."
 className="flex-1 rounded-full bg-[#08080b] px-4 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
 />
 <button
 type="submit"
 className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0015ff] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#0004ff]"
 >
 <Send className="h-3.5 w-3.5" />
 Send
 </button>
 </form>
 </>
 ) : (
 <p className="py-12 text-center text-xs text-zinc-500">
 Select a ticket to view details.
 </p>
 )}
 </section>
 </div>
 </AdminShell>
 );
}
