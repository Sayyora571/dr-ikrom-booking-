"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X, Stethoscope, LogOut, User } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { usePatientAuth } from "@/contexts/PatientAuthContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, tr } = useLang();
  const { patient, logout } = usePatientAuth();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#services", label: tr.nav.services },
    { href: "#about", label: tr.nav.about },
    { href: "#testimonials", label: tr.nav.testimonials },
    { href: "#contact", label: tr.nav.contact },
  ];

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    router.push("/");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-sky-600 rounded-lg flex items-center justify-center group-hover:bg-sky-700 transition-colors">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-tight">Dr. Allaberdiyev</p>
              <p className="text-xs text-sky-600 leading-tight">{tr.nav.specialty}</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <div className="flex items-center rounded-full border border-slate-200 overflow-hidden text-xs font-semibold">
              <button
                onClick={() => setLang("uz")}
                className={`px-3 py-1.5 transition-colors ${lang === "uz" ? "bg-sky-600 text-white" : "text-slate-500 hover:bg-slate-100"}`}
              >
                UZ
              </button>
              <button
                onClick={() => setLang("ru")}
                className={`px-3 py-1.5 transition-colors ${lang === "ru" ? "bg-sky-600 text-white" : "text-slate-500 hover:bg-slate-100"}`}
              >
                RU
              </button>
            </div>

            {/* Patient session or Book CTA */}
            {patient ? (
              <div className="hidden md:flex items-center gap-2">
                <div className="flex items-center gap-2 bg-sky-50 border border-sky-100 rounded-full px-3 py-1.5">
                  <div className="w-6 h-6 rounded-full bg-sky-600 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">
                      {patient.firstName[0]}{patient.lastName[0]}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-slate-700">
                    {patient.firstName}
                  </span>
                </div>
                <Link href="/book">
                  <Button className="bg-sky-600 hover:bg-sky-700 text-white rounded-full px-5 text-sm">
                    {tr.nav.book}
                  </Button>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                  title={lang === "ru" ? "Выйти" : "Chiqish"}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link href="/login">
                  <Button variant="outline" className="rounded-full px-5 text-sm border-slate-200 text-slate-600 hover:text-sky-600 hover:border-sky-300">
                    <User className="w-4 h-4 mr-1.5" />
                    {lang === "ru" ? "Войти" : "Kirish"}
                  </Button>
                </Link>
                <Link href="/login?from=/book">
                  <Button className="bg-sky-600 hover:bg-sky-700 text-white rounded-full px-5 text-sm">
                    {tr.nav.book}
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-4 space-y-1">
            {/* Patient info on mobile */}
            {patient && (
              <div className="flex items-center gap-3 px-4 py-3 bg-sky-50 rounded-xl mx-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-sky-600 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-white">
                    {patient.firstName[0]}{patient.lastName[0]}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{patient.firstName} {patient.lastName}</p>
                  <p className="text-xs text-slate-500">{patient.email}</p>
                </div>
              </div>
            )}

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-600 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <div className="px-4 pt-3 space-y-2">
              {patient ? (
                <>
                  <Link href="/book" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-sky-600 hover:bg-sky-700 text-white rounded-full">
                      {tr.nav.book}
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="w-full rounded-full border-red-200 text-red-500 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    {lang === "ru" ? "Выйти" : "Chiqish"}
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full rounded-full border-slate-200">
                      <User className="w-4 h-4 mr-2" />
                      {lang === "ru" ? "Войти" : "Kirish"}
                    </Button>
                  </Link>
                  <Link href="/login?from=/book" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-sky-600 hover:bg-sky-700 text-white rounded-full">
                      {tr.nav.book}
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
