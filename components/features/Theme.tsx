"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // wait until the component mounts on the client
  useEffect(() => setMounted(true), []);

  // 🚫 Don't render anything until after mount
  if (!mounted) {
    return (
      <button
        className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-100"
        aria-hidden="true"
      >
        {/* optional placeholder to prevent layout shift */}
      </button>
    );
  }

  const currentTheme = theme === "system" ? resolvedTheme : theme;

  return (
    <button
      onClick={() => setTheme(currentTheme === "light" ? "dark" : "light")}
      className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-100 transition-all"
    >
      {currentTheme === "light" ? "🌞" : "🌙"}
    </button>
  );
}
