import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, FolderOpen, PlugZap, ShieldCheck } from "lucide-react";

import orb from "@/assets/zee-orb.jpg";
import { AdSlot } from "@/components/ad-slot";
import { GlassCard, ToolIcon } from "@/components/studio";
import { Button } from "@/components/ui/button";
import { AI_CONNECTED } from "@/lib/ai-status";
import { tools } from "@/lib/tools";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — ZEE PRO AI" },
      {
        name: "description",
        content: "Your ZEE PRO AI workspace: launch chat, image, video, animation, slide, PDF and code studios.",
      },
      { property: "og:title", content: "Dashboard — ZEE PRO AI" },
      {
        property: "og:description",
        content: "Seven creative AI studios in one premium workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 sm:p-6 lg:p-8">
      {/* Hero */}
      <section className="glass-strong animate-fade-up relative overflow-hidden rounded-3xl">
        <img
          src={orb}
          alt=""
          width={1536}
          height={864}
          className="mask-radial-fade animate-float pointer-events-none absolute -right-24 -bottom-16 w-[34rem] max-w-none opacity-70 mix-blend-screen sm:-right-10 sm:-bottom-24 sm:w-[44rem] sm:opacity-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
        <div className="relative flex flex-col gap-5 p-6 sm:p-10 lg:max-w-[60%]">
          <span className="text-xs font-semibold tracking-[0.2em] text-primary-glow uppercase">Creative AI suite</span>
          <h1 className="text-3xl leading-[1.05] font-extrabold sm:text-5xl">
            Create anything with <span className="text-gradient">ZEE PRO AI</span>
          </h1>
          <p className="max-w-md text-sm text-muted-foreground sm:text-base">
            Seven creative studios — chat, images, video, animation, slides, PDFs and code — in one calm,
            focused workspace.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg">
              <Link to="/chat">
                Start a chat <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="glass" size="lg">
              <Link to="/image">Create an image</Link>
            </Button>
          </div>
        </div>
      </section>

      <AdSlot />

      {/* Status row */}
      <section className="grid gap-4 md:grid-cols-3">
        <StatusCard
          icon={PlugZap}
          title={AI_CONNECTED ? "AI connected" : "AI connection"}
          body={
            AI_CONNECTED
              ? "AI Chat and Image Creator are live. Other studios run in preview and never show fake results."
              : "Not set up yet. Studios run in preview and never show fake results."
          }
          delay={60}
        />
        <StatusCard
          icon={FolderOpen}
          title="Your creations"
          body="0 saved — your images, videos, decks and documents will appear here."
          delay={120}
        />
        <StatusCard
          icon={ShieldCheck}
          title="Private by design"
          body="AI keys will live safely on the server, never in your browser."
          delay={180}
        />
      </section>

      {/* Studios */}
      <section className="flex flex-col gap-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">Studios</h2>
            <p className="text-sm text-muted-foreground">Pick a tool to get started.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, i) => (
            <Link
              key={tool.url}
              to={tool.url}
              className="glass card-lift animate-fade-up group relative flex flex-col gap-4 overflow-hidden rounded-2xl p-5"
              style={{ animationDelay: `${120 + i * 60}ms` }}
            >
              <div
                className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full opacity-25 blur-3xl transition-opacity group-hover:opacity-50"
                style={{ background: tool.accent }}
              />
              <ToolIcon tool={tool} />
              <div className="relative">
                <h3 className="text-lg font-bold">{tool.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{tool.description}</p>
              </div>
              <span className="relative mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-glow">
                Open studio
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <AdSlot size="box" promotion="chatgpt" />
        <AdSlot size="box" promotion="gemini" />
      </div>

      {/* Recent */}
      <GlassCard className="animate-fade-up p-6">
        <div className="flex items-center gap-2">
          <Clock className="size-4 text-primary-glow" />
          <h2 className="text-lg font-bold">Recent activity</h2>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Nothing saved yet. Chats and images aren't stored — download images you want to keep.
        </p>
      </GlassCard>
    </div>
  );
}

function StatusCard({
  icon: Icon,
  title,
  body,
  delay,
}: {
  icon: typeof PlugZap;
  title: string;
  body: string;
  delay: number;
}) {
  return (
    <GlassCard className="animate-fade-up flex gap-4 p-5" style={{ animationDelay: `${delay}ms` }}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-glass-border bg-accent">
        <Icon className="size-4 text-primary-glow" />
      </span>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{body}</p>
      </div>
    </GlassCard>
  );
}
