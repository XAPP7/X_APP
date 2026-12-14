import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge about the custom font-size tokens defined in globals.css,
// so `text-display` is not mistaken for a text colour and dropped.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "title", "lead"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
