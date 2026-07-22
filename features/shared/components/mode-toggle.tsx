"use client";

import { Moon, Sun } from "lucide-react";
import * as React from "react";
import { useTheme } from "next-themes";
import { Button } from "@/features/shared/components/ui/button";

interface ModeToggleProps {
  className?: string;
  asButton?: boolean;
}

export function ModeToggle({ className, asButton = false }: ModeToggleProps) {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggle = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  if (!mounted) {
    return asButton ? (
      <Button variant="outline" size="sm" className={className} disabled>
        <div className="h-4 w-4" />
      </Button>
    ) : (
      <button
        className="relative p-2 rounded-md hover:bg-secondary transition-colors"
        disabled
      >
        <div className="h-5 w-5" />
      </button>
    );
  }

  const icon =
    resolvedTheme === "dark" ? (
      <Moon className={`h-4 w-4 ${className ?? ""}`} />
    ) : (
      <Sun className={`h-4 w-4 ${className ?? ""}`} />
    );

  const label =
    resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  if (asButton) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={handleToggle}
        aria-label={label}
        title={label}
        className={className}
      >
        {icon}
        <span className="sr-only">{label}</span>
      </Button>
    );
  }

  return (
    <button
      onClick={handleToggle}
      className="relative p-2 rounded-md hover:bg-secondary transition-colors"
      aria-label={label}
      title={label}
    >
      {resolvedTheme === "dark" ? (
        <Moon className={`h-5 w-5 ${className ?? ""}`} />
      ) : (
        <Sun className={`h-5 w-5 ${className ?? ""}`} />
      )}
    </button>
  );
}
