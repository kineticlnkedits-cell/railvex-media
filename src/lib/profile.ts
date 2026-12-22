import { useEffect, useState } from "react";

export type Profile = {
  name: string;
  phone: string;
  email: string;
  niche: string;
  platform: string;
  handle: string;
  goal: string;
  plan: string;
  storeName: string;
  storeBio: string;
};

const KEY = "railvex-profile";

const EMPTY: Profile = {
  name: "",
  phone: "",
  email: "",
  niche: "",
  platform: "Instagram",
  handle: "",
  goal: "",
  plan: "Starter",
  storeName: "",
  storeBio: "",
};

export function readProfile(): Profile {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    return { ...EMPTY, ...(JSON.parse(raw) as Partial<Profile>) };
  } catch {
    return EMPTY;
  }
}

export function saveProfile(patch: Partial<Profile>): Profile {
  const next = { ...readProfile(), ...patch };
  window.localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("railvex-profile"));
  return next;
}

export function clearProfile() {
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("railvex-profile"));
}

/** Profile kept in this browser. `ready` is false until it has been read. */
export function useProfile() {
  const [profile, setProfile] = useState<Profile>(EMPTY);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const sync = () => setProfile(readProfile());
    sync();
    setReady(true);
    window.addEventListener("railvex-profile", sync);
    return () => window.removeEventListener("railvex-profile", sync);
  }, []);
  return { profile, ready };
}

export function firstName(name: string) {
  return name.trim().split(/\s+/)[0] ?? "";
}

export function isValidPhone(phone: string) {
  return /^[6-9]\d{9}$/.test(phone.trim());
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
