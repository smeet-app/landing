import { TopNavigation } from "@/features/landing/components/top-navigation";
import LoginButton from "@/features/landing/components/login-button";
import { LandingPage } from "@/features/landing/components/landing-page";
import { SiteFooter } from "@/features/landing/components/site-footer";
import { ModeToggle } from "@/features/shared/components/mode-toggle";

export default function Page() {
  return (
    <div className="relative flex flex-col min-h-screen bg-background overflow-x-hidden">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-foreground/3 blur-3xl" />
        <div className="absolute top-1/3 -left-40 h-[400px] w-[400px] rounded-full bg-foreground/2.5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-foreground/2 blur-3xl" />
      </div>

      {/* Sticky glass header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/60 ">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <TopNavigation />
            <nav className="flex items-center gap-2">
              <ModeToggle className="size-6!" />
              <LoginButton />
            </nav>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        <LandingPage />
      </main>

      <SiteFooter />
    </div>
  );
}
