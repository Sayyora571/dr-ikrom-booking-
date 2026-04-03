"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Stethoscope, Eye, EyeOff, Mail, Lock, User, Phone, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLang } from "@/contexts/LanguageContext";
import { usePatientAuth } from "@/contexts/PatientAuthContext";
import { useAdminAuth } from "@/contexts/AdminAuthContext";

type Tab = "login" | "register";

function LoginPageInner() {
  const { lang, setLang, tr } = useLang();
  const auth = tr.auth;
  const { patient, login, register } = usePatientAuth();
  const adminAuth = useAdminAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("from") ?? "/book";

  const [tab, setTab] = useState<Tab>("login");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [adminRedirecting, setAdminRedirecting] = useState(false);

  // Login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPw, setShowLoginPw] = useState(false);

  // Register fields
  const [regFirst, setRegFirst] = useState("");
  const [regLast, setRegLast] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");
  const [showRegPw, setShowRegPw] = useState(false);

  // Already logged-in patient → go to booking
  useEffect(() => {
    if (patient) router.replace(redirectTo);
  }, [patient, router, redirectTo]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));

    // Check admin credentials first (email + password)
    if (adminAuth.login(loginEmail, loginPassword)) {
      setAdminRedirecting(true);
      setTimeout(() => router.push("/admin/dashboard"), 1000);
      setLoading(false);
      return;
    }

    const result = login(loginEmail, loginPassword);
    setLoading(false);
    if (result === "ok") {
      router.push(redirectTo);
    } else {
      setError(auth.errors[result]);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (regPassword.length < 6) { setError(auth.errors.short_password); return; }
    if (regPassword !== regConfirm) { setError(auth.errors.mismatch); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const result = register({
      firstName: regFirst,
      lastName: regLast,
      email: regEmail,
      phone: regPhone,
      password: regPassword,
    });
    setLoading(false);
    if (result === "ok") {
      router.push(redirectTo);
    } else {
      setError(auth.errors.exists);
    }
  };

  if (adminRedirecting) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-sky-900 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <p className="text-white font-semibold">{auth.adminRedirect}</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-sky-900 flex items-center justify-center p-4">
      {/* Background dots */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "48px 48px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md"
      >
        {/* Back + lang */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            {auth.backToHome}
          </Link>
          <div className="flex rounded-full border border-white/20 overflow-hidden text-xs font-semibold">
            {(["uz", "ru"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-4 py-1.5 transition-colors ${lang === l ? "bg-sky-600 text-white" : "text-slate-400 hover:text-white"}`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="px-8 pt-8 pb-6 text-center border-b border-white/10">
            <div className="w-14 h-14 bg-sky-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-sky-600/30">
              <Stethoscope className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">{auth.pageTitle}</h1>
            <p className="text-sm text-slate-400 mt-1">{auth.pageSubtitle}</p>
          </div>

          {/* Tab switcher */}
          <div className="flex border-b border-white/10">
            {(["login", "register"] as const).map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setError(""); }}
                className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                  tab === t
                    ? "text-sky-400 border-b-2 border-sky-400 bg-sky-500/5"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {t === "login" ? auth.loginTab : auth.registerTab}
              </button>
            ))}
          </div>

          {/* Forms */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              {tab === "login" ? (
                <motion.form
                  key="login"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleLogin}
                  className="space-y-4"
                >
                  {/* Email */}
                  <div className="space-y-1.5">
                    <Label className="text-sm text-slate-300">{auth.email}</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <Input
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="name@example.com"
                        required
                        className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-slate-600 focus-visible:ring-sky-500 focus-visible:border-sky-500"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <Label className="text-sm text-slate-300">{auth.password}</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <Input
                        type={showLoginPw ? "text" : "password"}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        autoComplete="current-password"
                        className="pl-9 pr-10 bg-white/10 border-white/20 text-white placeholder:text-slate-600 focus-visible:ring-sky-500 focus-visible:border-sky-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPw(!showLoginPw)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                        tabIndex={-1}
                      >
                        {showLoginPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2"
                    >
                      {error}
                    </motion.p>
                  )}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-sky-600 hover:bg-sky-500 text-white rounded-full h-11 font-semibold shadow-lg shadow-sky-600/20 mt-2"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        {auth.loginBtn}...
                      </span>
                    ) : auth.loginBtn}
                  </Button>

                  <p className="text-center text-sm text-slate-400">
                    {auth.noAccount}{" "}
                    <button
                      type="button"
                      onClick={() => { setTab("register"); setError(""); }}
                      className="text-sky-400 hover:text-sky-300 font-medium transition-colors"
                    >
                      {auth.signUpLink}
                    </button>
                  </p>
                </motion.form>
              ) : (
                <motion.form
                  key="register"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleRegister}
                  className="space-y-4"
                >
                  {/* Name row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-sm text-slate-300">{auth.firstName}</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <Input
                          value={regFirst}
                          onChange={(e) => setRegFirst(e.target.value)}
                          placeholder={auth.firstName}
                          required
                          className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-slate-600 focus-visible:ring-sky-500 focus-visible:border-sky-500"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm text-slate-300">{auth.lastName}</Label>
                      <Input
                        value={regLast}
                        onChange={(e) => setRegLast(e.target.value)}
                        placeholder={auth.lastName}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder:text-slate-600 focus-visible:ring-sky-500 focus-visible:border-sky-500"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <Label className="text-sm text-slate-300">{auth.email}</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <Input
                        type="email"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="name@example.com"
                        required
                        className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-slate-600 focus-visible:ring-sky-500 focus-visible:border-sky-500"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <Label className="text-sm text-slate-300">{auth.phone}</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <Input
                        type="tel"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="+998 90 000 00 00"
                        required
                        className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-slate-600 focus-visible:ring-sky-500 focus-visible:border-sky-500"
                      />
                    </div>
                  </div>

                  {/* Password row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-sm text-slate-300">{auth.password}</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <Input
                          type={showRegPw ? "text" : "password"}
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="••••••"
                          required
                          autoComplete="new-password"
                          className="pl-9 pr-8 bg-white/10 border-white/20 text-white placeholder:text-slate-600 focus-visible:ring-sky-500 focus-visible:border-sky-500"
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegPw(!showRegPw)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                          tabIndex={-1}
                        >
                          {showRegPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm text-slate-300">{auth.confirmPassword}</Label>
                      <Input
                        type="password"
                        value={regConfirm}
                        onChange={(e) => setRegConfirm(e.target.value)}
                        placeholder="••••••"
                        required
                        autoComplete="new-password"
                        className="bg-white/10 border-white/20 text-white placeholder:text-slate-600 focus-visible:ring-sky-500 focus-visible:border-sky-500"
                      />
                    </div>
                  </div>

                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2"
                    >
                      {error}
                    </motion.p>
                  )}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-sky-600 hover:bg-sky-500 text-white rounded-full h-11 font-semibold shadow-lg shadow-sky-600/20"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        {auth.registerBtn}...
                      </span>
                    ) : auth.registerBtn}
                  </Button>

                  <p className="text-center text-sm text-slate-400">
                    {auth.hasAccount}{" "}
                    <button
                      type="button"
                      onClick={() => { setTab("login"); setError(""); }}
                      className="text-sky-400 hover:text-sky-300 font-medium transition-colors"
                    >
                      {auth.signInLink}
                    </button>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        <p className="text-center text-xs text-slate-600 mt-5">
          Zarmet Pratiksha · Dr. Allaberdiyev Ikrom
        </p>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginPageInner />
    </Suspense>
  );
}
