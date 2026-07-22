"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";

const Logo = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount guard to avoid SSR/theme hydration mismatch
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Image src="/meet-black.png" width={120} height={120} alt="logo" />;
  }

  return (
    <>
      {resolvedTheme === "dark" ? (
        <Image src="/meet-white.png" width={120} height={120} alt="logo" />
      ) : (
        <Image src="/meet-black.png" width={120} height={120} alt="logo" />
      )}
    </>
  );
};

export default Logo;
