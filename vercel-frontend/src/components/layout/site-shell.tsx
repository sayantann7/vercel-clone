import { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { Rocket, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "../theme-toggle";

type SiteShellProps = {
  children: ReactNode;
  mainClassName?: string;
  showFooter?: boolean;
};

export function SiteShell({ children, mainClassName, showFooter = true }: SiteShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-grid dark:bg-grid-dark">
      <GradientBackdrop />
      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteNav />
        <main className={cn("flex-1", mainClassName)}>{children}</main>
        {showFooter && <SiteFooter />}
        <div className="fixed bottom-4 right-4">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}

export function SiteNav() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "text-sm transition-colors",
      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
    );

  return (
    <header className="sticky top-0 z-20 w-full border-b border-border/60 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/40">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <Rocket data-launch-icon className="h-5 w-5 text-primary" />
          <span className="text-lg tracking-tight">ZipHub</span>
        </Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/login" className={linkClass}>
            Login
          </NavLink>
          <NavLink to="/feedback" className={linkClass}>
            Feedback
          </NavLink>
          <a
            className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            href="https://github.com/sayantann7/vercel-clone"
            target="_blank"
            rel="noreferrer"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto w-full border-t border-border/60 bg-background/70 backdrop-blur">
      <div className="mx-auto flex flex-col gap-2 px-4 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} ZipHub. Fast frictionless deploys.</p>
        <p className="opacity-70">Built with love & open source.</p>
      </div>
    </footer>
  );
}

export function GradientBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-[700px] w-[1100px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/30 via-sky-400/20 to-fuchsia-400/30 blur-3xl opacity-60 dark:opacity-40" />
      <div className="absolute -bottom-[200px] -right-[200px] h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-fuchsia-500/20 via-violet-500/20 to-amber-400/30 blur-3xl opacity-70 dark:opacity-40" />
    </div>
  );
}
