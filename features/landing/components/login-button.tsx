"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const LoginButton = () => {
  return (
    <Link
      href="/auth/login"
      className="group inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-2 text-sm font-medium text-foreground/80 backdrop-blur transition-all duration-200 hover:border-border hover:bg-background/80 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-border/60"
    >
      Login
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
};

export default LoginButton;
