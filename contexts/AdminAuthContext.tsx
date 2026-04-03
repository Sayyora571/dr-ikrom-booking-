"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

const ADMIN_EMAIL_KEY    = "dr_ikrom_admin_email";
const ADMIN_PASSWORD_KEY = "dr_ikrom_admin_password";
const ADMIN_SESSION_KEY  = "dr_ikrom_admin_session";

// Default hard credentials — doctor should change password via Settings after first login
const DEFAULT_EMAIL    = "ikrom.zarmet@pratiksha.uz";
const DEFAULT_PASSWORD = "Zrm#9xK!q2@vT4pL";

interface AdminAuthContextValue {
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  changePassword: (currentPw: string, nextPw: string) => boolean;
}

const AdminAuthContext = createContext<AdminAuthContextValue>({
  isAuthenticated: false,
  login: () => false,
  logout: () => {},
  changePassword: () => false,
});

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(ADMIN_SESSION_KEY) === "1") setIsAuthenticated(true);
  }, []);

  const getEmail    = () => localStorage.getItem(ADMIN_EMAIL_KEY)    ?? DEFAULT_EMAIL;
  const getPassword = () => localStorage.getItem(ADMIN_PASSWORD_KEY) ?? DEFAULT_PASSWORD;

  const login = (email: string, password: string): boolean => {
    if (
      email.trim().toLowerCase() === getEmail().toLowerCase() &&
      password === getPassword()
    ) {
      localStorage.setItem(ADMIN_SESSION_KEY, "1");
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    setIsAuthenticated(false);
  };

  const changePassword = (currentPw: string, nextPw: string): boolean => {
    if (currentPw !== getPassword()) return false;
    localStorage.setItem(ADMIN_PASSWORD_KEY, nextPw);
    return true;
  };

  return (
    <AdminAuthContext.Provider value={{ isAuthenticated, login, logout, changePassword }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
