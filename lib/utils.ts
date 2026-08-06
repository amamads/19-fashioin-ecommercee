import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import slugify from "slugify";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const faSlugify = (slug: string) =>
  slugify(slug, { lower: true, strict: true });

export const generateNumbers = (length: number) => Array.from({ length }, (_, i) => i + 1)

export const DiscountCalculation = (price: number, comparePrice: number) =>
  price !== comparePrice ? Math.round(100 - ((price * 100) / comparePrice)) : null;


export const sortByOrder = <T extends { order: number }>(arr: T[]) => arr.sort((a, b) => a.order - b.order)


export function averageNums(nums: number[]): number {
  if (nums.length === 0) return 0;

  const total = nums.reduce((sum, current) => sum + current, 0);
  return total / nums.length;
};
