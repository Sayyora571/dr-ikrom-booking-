"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { useLang } from "@/contexts/LanguageContext";
import { adminT } from "@/lib/translations";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, CheckCircle2, Lock } from "lucide-react";

export default function SettingsPage() {
  const { lang } = useLang();
  const tr = adminT[lang].settings;
  const { changePassword } = useAdminAuth();

  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showFields, setShowFields] = useState({ current: false, next: false, confirm: false });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const toggle = (field: keyof typeof showFields) =>
    setShowFields(prev => ({ ...prev, [field]: !prev[field] }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setSuccess(false);
    if (next !== confirm) { setError(tr.mismatch); return; }
    const ok = changePassword(current, next);
    if (!ok) { setError(tr.wrongCurrent); return; }
    setSuccess(true);
    setCurrent(""); setNext(""); setConfirm("");
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <AdminShell>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">{tr.title}</h1>
        <p className="text-sm text-slate-400 mt-1">{tr.subtitle}</p>
      </div>

      <div className="max-w-md">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 flex items-center justify-center">
              <Lock className="w-5 h-5 text-sky-400" />
            </div>
            <h2 className="text-base font-semibold text-white">{tr.changePassword}</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {([
              { id: "current", label: tr.currentPassword, value: current, setter: setCurrent, field: "current" as const },
              { id: "next", label: tr.newPassword, value: next, setter: setNext, field: "next" as const },
              { id: "confirm", label: tr.confirmPassword, value: confirm, setter: setConfirm, field: "confirm" as const },
            ]).map(({ id, label, value, setter, field }) => (
              <div key={id} className="space-y-1.5">
                <Label htmlFor={id} className="text-sm text-slate-300">{label}</Label>
                <div className="relative">
                  <Input
                    id={id}
                    type={showFields[field] ? "text" : "password"}
                    value={value}
                    onChange={e => setter(e.target.value)}
                    className="pr-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-600 focus-visible:ring-sky-500"
                    required
                    autoComplete="off"
                  />
                  <button
                    type="button"
                    onClick={() => toggle(field)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                    tabIndex={-1}
                  >
                    {showFields[field] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ))}

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2"
              >
                {error}
              </motion.p>
            )}

            {success && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2"
              >
                <CheckCircle2 className="w-4 h-4" /> {tr.passwordSaved}
              </motion.div>
            )}

            <Button
              type="submit"
              className="w-full bg-sky-600 hover:bg-sky-500 text-white rounded-xl mt-2"
              disabled={!current || !next || !confirm}
            >
              {tr.savePassword}
            </Button>
          </form>
        </div>

        {/* Info card */}
        <div className="mt-4 bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
            {lang === "ru" ? "Информация о клинике" : "Klinika Ma'lumotlari"}
          </h3>
          <dl className="space-y-2 text-sm">
            {[
              ["", "Dr. Allaberdiyev Ikrom"],
              ["", "Zarmet Pratiksha"],
              [lang === "ru" ? "Тел" : "Tel", "+998 55 702 10 63"],
              [lang === "ru" ? "Адрес" : "Manzil", "Isayev St 16, 140100, Samarkand"],
            ].map(([key, val]) => (
              <div key={val} className="flex gap-2">
                {key && <dt className="text-slate-500 shrink-0 w-12">{key}:</dt>}
                <dd className="text-slate-300">{val}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </AdminShell>
  );
}
