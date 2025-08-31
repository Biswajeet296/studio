import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function titleToSlug(title: string): string {
    return title.toLowerCase().replace(/\s+/g, '-');
}

export function slugToTitle(slug: string): string {
    return slug.replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
}
