import Logo from "@/features/shared/components/logo";

const legalLinks = ["Terms of Service", "Privacy Policy", "Cookie Settings"];

export function SiteFooter() {
  const version = "0.0.1";

  return (
    <footer className="bg-background text-foreground relative w-full py-4">
      <div className="pointer-events-none absolute top-0 left-0 z-0 h-full w-full overflow-hidden">
        <div className="bg-primary absolute top-1/3 left-1/4 h-32 w-32 rounded-full opacity-10 blur-3xl" />
        <div className="bg-primary absolute right-1/4 bottom-1/4 h-40 w-40 rounded-full opacity-10 blur-3xl" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 grid grid-cols-2 gap-4 ">
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-3 flex items-center space-x-2">
              <Logo /> {version}
            </div>
            <p className="text-foreground/60 mb-3">
              The client management platform for independent professionals.
            </p>
          </div>
        </div>
        <div className="border-foreground/10 flex flex-col items-center justify-between border-t pt-4 md:flex-row">
          <p className="text-foreground/60 mb-4 text-sm md:mb-0">
            © 2026 Codeville Consulting Ltd. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {legalLinks.map((text) => (
              <a
                key={text}
                href="#"
                className="text-foreground/60 hover:text-foreground text-sm"
              >
                {text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
