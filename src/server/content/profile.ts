import { readFile } from "node:fs/promises";
import type { Locale } from "@/shared/locales";

const defaults = {
  name: "Growth Spot",
  fullName: "Growth Spot",
  taxId: "—",
  registration: "—",
  date: "—",
  bio: "Growth Spot",
};

export type Profile = typeof defaults;

export async function getProfile(lang: Locale): Promise<Profile> {
  const result = { ...defaults };
  try {
    const values = JSON.parse(await readFile("private/profile.json", "utf8"));
    for (const key of Object.keys(result) as (keyof Profile)[]) {
      const value = values[key]?.[lang];
      if (typeof value === "string") result[key] = value;
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  return result;
}
