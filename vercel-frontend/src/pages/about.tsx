import { SiteShell } from "@/components/layout/site-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Timer, Globe, Users } from "lucide-react";

const pillars = [
  {
    title: "Blazing fast by default",
    description: "Cold starts vanish with smart caching, warmed runtimes, and zero-config scaling across regions.",
    icon: Timer,
  },
  {
    title: "Ship without friction",
    description: "Opinionated workflows guide every deploy, from cloning your repo to live traffic in minutes.",
    icon: Sparkles,
  },
  {
    title: "Global from day one",
    description: "Edge-first networking and resilient routing mean your app is proxied close to every user.",
    icon: Globe,
  },
  {
    title: "Built for teams",
    description: "Preview builds, role-based access, and observability hooks bring your squad onto the same command deck.",
    icon: Users,
  },
];

const roadmap = [
  {
    label: "Q4 2024",
    title: "Backend runtime support",
    body: "Node.js workers, custom install/run commands, and seamless environment injection shipped to beta.",
  },
  {
    label: "Q1 2025",
    title: "Universal adapters",
    body: "Python, Go, and Deno adapters with build pipelines optimized for cold-boot sensitive workloads.",
  },
  {
    label: "Q2 2025",
    title: "Observability fabric",
    body: "Streaming logs, distributed traces, and smart alerting so you can debug prod before coffee.",
  },
];

export default function AboutPage() {
  return (
    <SiteShell mainClassName="flex flex-col items-center px-4 pb-20 pt-16">
      <section className="soft-fade text-center" style={{ animationDelay: ".04s" }}>
        <Badge variant="secondary" className="text-xs uppercase tracking-wide">
          BUILT BY DEVELOPERS FOR DEVELOPERS
        </Badge>
        <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          The modern deployment cockpit for ambitious teams
        </h1>
        <p className="mt-4 max-w-2xl text-balance text-base text-muted-foreground md:text-lg">
          ZipHub is an experimental playground inspired by Vercel. We obsess over the last-mile developer experience—
          fast feedback loops, transparent tooling, and composable infrastructure that fades into the background.
        </p>
      </section>

      <section className="mt-16 grid w-full max-w-4xl gap-6 md:grid-cols-2">
        {pillars.map(({ title, description, icon: Icon }) => (
          <Card key={title} className="bg-gradient-to-br from-background/90 to-background/40 backdrop-blur">
            <CardHeader className="flex flex-row items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <CardTitle className="text-lg font-semibold">{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{description}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="mt-20 w-full max-w-4xl soft-fade" style={{ animationDelay: ".08s" }}>
        <h2 className="text-2xl font-semibold tracking-tight">Roadmap</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Transparent goals keep us honest. Follow along as we expand runtimes, observability, and collaboration features.
        </p>
        <div className="mt-8 space-y-6">
          {roadmap.map((item) => (
            <Card key={item.title} className="border-border/60 bg-background/80">
              <CardHeader className="flex items-start justify-between gap-4">
                <Badge variant="outline" className="shrink-0 text-xs uppercase tracking-wide">
                  {item.label}
                </Badge>
                <CardTitle className="text-left text-xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{item.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
