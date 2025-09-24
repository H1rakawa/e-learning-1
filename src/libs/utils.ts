// src/lib/utils.ts

import { Replace } from "lucide-react";

// ------------------------------------------
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
// ------------------------------------------

export function createSlug(text: string): string {
  return text
    .toLowerCase() // Chuyển thành chữ thường
    .trim() // Xóa space đầu cuối
    .replace(/\s+/g, "-") // Thay space bằng đấu gạch ngang
    .replace(/[^\w\-]+/g, "") // Xóa ký tự đặc biệt
    .replace(/\-\-+/g, "-") // Thay nhiều dấu gạch ngang liên tiếp bằng một dấu
    .replace(/^-+/, "") // Xóa dấu gạch ngang ở đầu
    .replace(/-+$/, ""); // Xóa dấu gạch ngang ở cuối
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
