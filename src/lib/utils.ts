import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function companySlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function formatStaticDate(date?: string | Date | null) {
  if (!date) return "";

  let isoInput = date instanceof Date ? date.toISOString() : String(date).trim();
  if (!isoInput) return "";

  if (!isoInput.includes("T")) {
    isoInput = `${isoInput}T00:00:00`;
  }

  const parsed = new Date(isoInput);
  if (Number.isNaN(parsed.getTime())) {
    return typeof date === "string" ? date : "";
  }

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDate(date?: string | Date | null) {
  if (!date) return "";

  let isoInput = date instanceof Date ? date.toISOString() : String(date).trim();
  if (!isoInput) return "";

  if (!isoInput.includes("T")) {
    isoInput = `${isoInput}T00:00:00`;
  }

  const parsed = new Date(isoInput);
  const targetDate = parsed.getTime();
  if (Number.isNaN(targetDate)) {
    return typeof date === "string" ? date : "";
  }

  const currentDate = Date.now();
  const timeDifference = Math.abs(currentDate - targetDate);
  const daysAgo = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

  const fullDate = parsed.toLocaleString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (daysAgo < 1) {
    return "Today";
  } else if (daysAgo < 7) {
    return `${fullDate} (${daysAgo}d ago)`;
  } else if (daysAgo < 30) {
    const weeksAgo = Math.floor(daysAgo / 7);
    return `${fullDate} (${weeksAgo}w ago)`;
  } else if (daysAgo < 365) {
    const monthsAgo = Math.floor(daysAgo / 30);
    return `${fullDate} (${monthsAgo}mo ago)`;
  } else {
    const yearsAgo = Math.floor(daysAgo / 365);
    return `${fullDate} (${yearsAgo}y ago)`;
  }
}
