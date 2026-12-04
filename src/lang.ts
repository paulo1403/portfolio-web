export type Lang = "en" | "es";

export function toLang(value: string | undefined | null): Lang {
  return value === "es" ? "es" : "en";
}
