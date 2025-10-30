import { useState } from "react";
import { SiteShell } from "@/components/layout/site-shell";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const feedbackKinds = [
  "Product feedback",
  "Bug report",
  "Feature request",
  "Something else",
];

export default function FeedbackPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(feedbackKinds[0]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const reset = () => {
    setName("");
    setEmail("");
    setTopic(feedbackKinds[0]);
    setMessage("");
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!message.trim()) return;
    setBusy(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setBusy(false);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <SiteShell mainClassName="flex flex-col items-center px-4 pb-20 pt-16">
      <section className="max-w-2xl text-center soft-fade" style={{ animationDelay: ".04s" }}>
        <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          We build ZipHub with your feedback
        </h1>
        <p className="mt-4 text-balance text-base text-muted-foreground">
          Tell us what helps, what hurts, and what you want next. Every note shapes the roadmap.
        </p>
      </section>

      <form onSubmit={onSubmit} className="mt-12 w-full max-w-2xl soft-fade" style={{ animationDelay: ".08s" }}>
        <Card className="bg-gradient-to-br from-background/90 to-background/40 backdrop-blur">
          <CardHeader>
            <CardTitle>Share your thoughts</CardTitle>
            <CardDescription>
              Drop a line and we will follow up if we need more detail. Screenshots, links, and repro steps are gold.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Ada Lovelace"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="topic">Topic</Label>
              <select
                id="topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {feedbackKinds.map((kind) => (
                  <option key={kind}>{kind}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Your message</Label>
              <Textarea
                id="message"
                placeholder="Walk us through your idea or the issue you noticed."
                rows={6}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="placeholder:text-muted-foreground/60"
              />
              <p className="text-xs text-muted-foreground">We read everything. Include logs, URLs, or repo links if helpful.</p>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {submitted ? <span className="text-sm text-emerald-500">Thanks! We got your feedback.</span> : <span className="text-xs text-muted-foreground">Submitting won’t send emails yet—this is a demo flow.</span>}
            <Button type="submit" disabled={busy || !message.trim()} className="w-full gap-2 md:w-auto">
              {busy && <span className="h-4 w-4 rounded-full border-2 border-transparent border-t-current animate-spin" />}
              {busy ? "Sending…" : "Send feedback"}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </SiteShell>
  );
}
