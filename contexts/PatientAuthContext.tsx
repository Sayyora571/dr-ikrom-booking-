"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

const PATIENTS_KEY = "dr_ikrom_patients";
const SESSION_KEY = "dr_ikrom_patient_session";

export type Patient = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passwordHash: string; // simple — store hashed for demo
};

interface PatientAuthContextValue {
  patient: Patient | null;
  register: (data: Omit<Patient, "id" | "passwordHash"> & { password: string }) => "ok" | "exists";
  login: (email: string, password: string) => "ok" | "wrong_password" | "not_found";
  logout: () => void;
}

// Very lightweight "hash" for demo purposes (not cryptographic)
function hashPw(pw: string) {
  let h = 0;
  for (let i = 0; i < pw.length; i++) {
    h = (Math.imul(31, h) + pw.charCodeAt(i)) | 0;
  }
  return String(h);
}

const PatientAuthContext = createContext<PatientAuthContextValue>({
  patient: null,
  register: () => "ok",
  login: () => "not_found",
  logout: () => {},
});

export function PatientAuthProvider({ children }: { children: ReactNode }) {
  const [patient, setPatient] = useState<Patient | null>(null);

  useEffect(() => {
    const sessionId = localStorage.getItem(SESSION_KEY);
    if (!sessionId) return;
    const patients: Patient[] = JSON.parse(localStorage.getItem(PATIENTS_KEY) ?? "[]");
    const found = patients.find((p) => p.id === sessionId);
    if (found) setPatient(found);
  }, []);

  const getPatients = (): Patient[] =>
    JSON.parse(localStorage.getItem(PATIENTS_KEY) ?? "[]");

  const savePatients = (patients: Patient[]) =>
    localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));

  const register = (
    data: Omit<Patient, "id" | "passwordHash"> & { password: string }
  ): "ok" | "exists" => {
    const patients = getPatients();
    if (patients.find((p) => p.email.toLowerCase() === data.email.toLowerCase())) {
      return "exists";
    }
    const newPatient: Patient = {
      id: `pat_${Date.now()}`,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      passwordHash: hashPw(data.password),
    };
    savePatients([...patients, newPatient]);
    localStorage.setItem(SESSION_KEY, newPatient.id);
    setPatient(newPatient);
    return "ok";
  };

  const login = (email: string, password: string): "ok" | "wrong_password" | "not_found" => {
    const patients = getPatients();
    const found = patients.find((p) => p.email.toLowerCase() === email.toLowerCase());
    if (!found) return "not_found";
    if (found.passwordHash !== hashPw(password)) return "wrong_password";
    localStorage.setItem(SESSION_KEY, found.id);
    setPatient(found);
    return "ok";
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setPatient(null);
  };

  return (
    <PatientAuthContext.Provider value={{ patient, register, login, logout }}>
      {children}
    </PatientAuthContext.Provider>
  );
}

export function usePatientAuth() {
  return useContext(PatientAuthContext);
}
