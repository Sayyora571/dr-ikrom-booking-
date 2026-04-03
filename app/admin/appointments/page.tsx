"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { useLang } from "@/contexts/LanguageContext";
import { adminT } from "@/lib/translations";
import { useAvailability, AppointmentStatus } from "@/contexts/AvailabilityContext";
import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, CheckCircle2, XCircle, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  pending:   "bg-amber-500/15 text-amber-400 border-amber-500/30",
  confirmed: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

export default function AppointmentsPage() {
  const { lang } = useLang();
  const tr = adminT[lang].appointments;
  const slabels = adminT[lang].availability.services;
  const { appointments, updateAppointmentStatus, clearAllAppointments } = useAvailability();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<AppointmentStatus | "all">("all");

  const filtered = appointments
    .filter(a => filter === "all" || a.status === filter)
    .filter(a => {
      const q = search.toLowerCase();
      return (
        `${a.firstName} ${a.lastName}`.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.service.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const formatDate = (iso: string) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(lang === "ru" ? "ru-RU" : "uz-Latn-UZ", {
      month: "short", day: "numeric", year: "numeric",
    });
  };

  const filters: { key: AppointmentStatus | "all"; label: string }[] = [
    { key: "all", label: tr.filterAll },
    { key: "pending", label: tr.filterPending },
    { key: "confirmed", label: tr.filterConfirmed },
    { key: "cancelled", label: tr.filterCancelled },
  ];

  return (
    <AdminShell>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">{tr.title}</h1>
        <p className="text-sm text-slate-400 mt-1">{tr.subtitle}</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <Input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={tr.searchPlaceholder}
            className="pl-9 bg-slate-900 border-slate-700 text-white placeholder:text-slate-600 focus-visible:ring-sky-500"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all",
                filter === f.key
                  ? "bg-sky-600 text-white border-sky-600"
                  : "bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-500 hover:text-white"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        {appointments.length > 0 && (
          <Button
            variant="outline"
            onClick={clearAllAppointments}
            className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 bg-transparent text-xs gap-1.5 shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" /> {tr.clearAll}
          </Button>
        )}
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">
            {appointments.length === 0 ? tr.noAppts : tr.noResults}
          </div>
        ) : (
          <>
            {/* Desktop table header */}
            <div className="hidden md:grid grid-cols-[2fr_2fr_2fr_2fr_1.5fr_1.5fr] gap-4 px-6 py-3 border-b border-slate-800 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <span>{tr.cols.patient}</span>
              <span>{tr.cols.service}</span>
              <span>{tr.cols.dateTime}</span>
              <span>{tr.cols.contact}</span>
              <span>{tr.cols.status}</span>
              <span>{tr.cols.actions}</span>
            </div>

            <div className="divide-y divide-slate-800">
              {filtered.map((appt, i) => (
                <motion.div
                  key={appt.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="px-6 py-4 hover:bg-slate-800/30 transition-colors"
                >
                  {/* Mobile layout */}
                  <div className="md:hidden space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">{appt.firstName} {appt.lastName}</p>
                      <Badge className={cn("text-xs border", STATUS_STYLES[appt.status])}>
                        {tr[appt.status as keyof typeof tr] as string}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-400">{slabels[appt.service as keyof typeof slabels] ?? appt.service}</p>
                    <p className="text-xs text-slate-400">{formatDate(appt.date)} · {appt.timeSlot}</p>
                    <p className="text-xs text-slate-500">{appt.email} · {appt.phone}</p>
                    {appt.notes && <p className="text-xs text-slate-500 italic">"{appt.notes}"</p>}
                    <div className="flex gap-2 pt-1">
                      {appt.status !== "confirmed" && (
                        <Button size="sm" onClick={() => updateAppointmentStatus(appt.id, "confirmed")}
                          className="h-7 text-xs gap-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg">
                          <CheckCircle2 className="w-3 h-3" /> {tr.confirm}
                        </Button>
                      )}
                      {appt.status !== "cancelled" && (
                        <Button size="sm" onClick={() => updateAppointmentStatus(appt.id, "cancelled")}
                          variant="outline" className="h-7 text-xs gap-1 border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 bg-transparent rounded-lg">
                          <XCircle className="w-3 h-3" /> {tr.cancel}
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Desktop grid */}
                  <div className="hidden md:grid grid-cols-[2fr_2fr_2fr_2fr_1.5fr_1.5fr] gap-4 items-center">
                    <div>
                      <p className="text-sm font-medium text-white">{appt.firstName} {appt.lastName}</p>
                      {appt.notes && <p className="text-xs text-slate-500 truncate italic mt-0.5">"{appt.notes}"</p>}
                    </div>
                    <p className="text-sm text-slate-300 truncate">{slabels[appt.service as keyof typeof slabels] ?? appt.service}</p>
                    <div>
                      <p className="text-sm text-slate-300">{formatDate(appt.date)}</p>
                      <p className="text-xs text-slate-500">{appt.timeSlot}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 truncate">{appt.email}</p>
                      <p className="text-xs text-slate-500">{appt.phone}</p>
                    </div>
                    <Badge className={cn("text-xs border w-fit", STATUS_STYLES[appt.status])}>
                      {tr[appt.status as keyof typeof tr] as string}
                    </Badge>
                    <div className="flex gap-2">
                      {appt.status !== "confirmed" && (
                        <button onClick={() => updateAppointmentStatus(appt.id, "confirmed")}
                          className="p-1.5 rounded-lg text-emerald-500 hover:bg-emerald-500/10 transition-colors" title={tr.confirm}>
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      )}
                      {appt.status !== "cancelled" && (
                        <button onClick={() => updateAppointmentStatus(appt.id, "cancelled")}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors" title={tr.cancel}>
                          <XCircle className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </AdminShell>
  );
}
