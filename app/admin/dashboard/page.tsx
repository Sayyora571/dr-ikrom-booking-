"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { useLang } from "@/contexts/LanguageContext";
import { adminT } from "@/lib/translations";
import { useAvailability } from "@/contexts/AvailabilityContext";
import { motion } from "framer-motion";
import { ClipboardList, CalendarCheck, Clock, CalendarDays, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

function StatCard({ icon: Icon, value, label, color }: { icon: React.ElementType; value: number | string; label: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4`}
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-xs text-slate-400 mt-0.5">{label}</p>
      </div>
    </motion.div>
  );
}

const statusColors: Record<string, string> = {
  pending: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  confirmed: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

export default function DashboardPage() {
  const { lang } = useLang();
  const tr = adminT[lang].dashboard;
  const slabels = adminT[lang].availability.services;
  const { appointments, availability } = useAvailability();

  const today = new Date().toISOString().slice(0, 10);
  const todayAppts = appointments.filter((a) => a.date === today);
  const pendingAppts = appointments.filter((a) => a.status === "pending");
  const availableDays = Object.keys(availability).length;

  const recent = [...appointments]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  const formatDate = (iso: string) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(lang === "ru" ? "ru-RU" : "uz-Latn-UZ", {
      month: "short", day: "numeric",
    });
  };

  return (
    <AdminShell>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">{tr.title}</h1>
        <p className="text-sm text-slate-400 mt-1">{tr.subtitle}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={CalendarCheck} value={todayAppts.length} label={tr.todayAppts} color="bg-sky-500/15 text-sky-400" />
        <StatCard icon={Clock} value={pendingAppts.length} label={tr.pendingAppts} color="bg-amber-500/15 text-amber-400" />
        <StatCard icon={ClipboardList} value={appointments.length} label={tr.totalAppts} color="bg-violet-500/15 text-violet-400" />
        <StatCard icon={CalendarDays} value={availableDays} label={tr.availableDays} color="bg-emerald-500/15 text-emerald-400" />
      </div>

      {/* Recent appointments */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <h2 className="text-sm font-semibold text-white">{tr.recentTitle}</h2>
          <Link href="/admin/appointments" className="flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 transition-colors">
            {tr.viewAll} <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="px-6 py-12 text-center text-slate-500 text-sm">{tr.noAppts}</div>
        ) : (
          <div className="divide-y divide-slate-800">
            {recent.map((appt) => (
              <div key={appt.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-800/40 transition-colors">
                <div className="w-9 h-9 rounded-full bg-sky-600/20 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-sky-400">
                    {appt.firstName[0]}{appt.lastName[0]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {appt.firstName} {appt.lastName}
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    {slabels[appt.service as keyof typeof slabels] ?? appt.service}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs text-slate-300">{formatDate(appt.date)}</p>
                  <p className="text-xs text-slate-500">{appt.timeSlot}</p>
                </div>
                <Badge className={`text-xs border shrink-0 ${statusColors[appt.status]}`}>
                  {tr.status[appt.status as keyof typeof tr.status]}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
