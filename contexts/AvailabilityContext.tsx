"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";

const AVAILABILITY_KEY = "dr_ikrom_availability";
const APPOINTMENTS_KEY = "dr_ikrom_appointments";

export type DayAvailability = {
  slots: string[];
  services: string[]; // empty = all services available
};

export type AvailabilityMap = Record<string, DayAvailability>; // key = ISO date

export type AppointmentStatus = "pending" | "confirmed" | "cancelled";

export type Appointment = {
  id: string;
  service: string;
  date: string;
  timeSlot: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
};

interface AvailabilityContextValue {
  availability: AvailabilityMap;
  setDayAvailability: (date: string, day: DayAvailability) => void;
  clearDayAvailability: (date: string) => void;
  appointments: Appointment[];
  addAppointment: (appt: Omit<Appointment, "id" | "status" | "createdAt">) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  clearAllAppointments: () => void;
}

const AvailabilityContext = createContext<AvailabilityContextValue>({
  availability: {},
  setDayAvailability: () => {},
  clearDayAvailability: () => {},
  appointments: [],
  addAppointment: () => {},
  updateAppointmentStatus: () => {},
  clearAllAppointments: () => {},
});

// Default availability: next 14 weekdays with standard slots
function buildDefaultAvailability(): AvailabilityMap {
  const defaultSlots = [
    "9:00", "9:30", "10:00", "10:30", "11:00", "11:30",
    "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00",
  ];
  const map: AvailabilityMap = {};
  const today = new Date();
  let count = 0;
  let d = new Date(today);
  while (count < 14) {
    d = new Date(d.getTime() + 86400000);
    const dow = d.getDay();
    if (dow === 0 || dow === 6) continue; // skip weekends
    const iso = d.toISOString().slice(0, 10);
    map[iso] = { slots: defaultSlots, services: [] };
    count++;
  }
  return map;
}

export function AvailabilityProvider({ children }: { children: ReactNode }) {
  const [availability, setAvailability] = useState<AvailabilityMap>({});
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(AVAILABILITY_KEY);
    if (raw) {
      setAvailability(JSON.parse(raw));
    } else {
      const defaults = buildDefaultAvailability();
      setAvailability(defaults);
      localStorage.setItem(AVAILABILITY_KEY, JSON.stringify(defaults));
    }
    const rawAppts = localStorage.getItem(APPOINTMENTS_KEY);
    if (rawAppts) setAppointments(JSON.parse(rawAppts));
  }, []);

  const persist = useCallback((map: AvailabilityMap) => {
    setAvailability(map);
    localStorage.setItem(AVAILABILITY_KEY, JSON.stringify(map));
  }, []);

  const persistAppts = useCallback((appts: Appointment[]) => {
    setAppointments(appts);
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appts));
  }, []);

  const setDayAvailability = useCallback((date: string, day: DayAvailability) => {
    persist({ ...availability, [date]: day });
  }, [availability, persist]);

  const clearDayAvailability = useCallback((date: string) => {
    const next = { ...availability };
    delete next[date];
    persist(next);
  }, [availability, persist]);

  const addAppointment = useCallback(
    (appt: Omit<Appointment, "id" | "status" | "createdAt">) => {
      const newAppt: Appointment = {
        ...appt,
        id: `appt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      persistAppts([...appointments, newAppt]);
    },
    [appointments, persistAppts]
  );

  const updateAppointmentStatus = useCallback(
    (id: string, status: AppointmentStatus) => {
      persistAppts(appointments.map((a) => (a.id === id ? { ...a, status } : a)));
    },
    [appointments, persistAppts]
  );

  const clearAllAppointments = useCallback(() => {
    persistAppts([]);
  }, [persistAppts]);

  return (
    <AvailabilityContext.Provider
      value={{
        availability,
        setDayAvailability,
        clearDayAvailability,
        appointments,
        addAppointment,
        updateAppointmentStatus,
        clearAllAppointments,
      }}
    >
      {children}
    </AvailabilityContext.Provider>
  );
}

export function useAvailability() {
  return useContext(AvailabilityContext);
}
