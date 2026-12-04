import {
  AppWindow,
  BarChart3,
  Bot,
  Cloud,
  Database,
  Network,
  Smartphone,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * IT Services hero visual: a layered solution architecture
 * (apps → API → services → cloud) with data flowing between layers,
 * plus a small code panel. Illustrative only.
 */
export function ArchitectureVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] sm:pb-36">
      <div className="relative space-y-3">
        <Row>
          <Node icon={<AppWindow />} label="Web app" />
          <Node icon={<Smartphone />} label="Mobile app" />
          <Node icon={<BarChart3 />} label="Dashboard" />
        </Row>
        <Flow />
        <Node icon={<Network />} label="APIs & integrations" wide accent />
        <Flow />
        <Row>
          <Node icon={<Workflow />} label="Automation" />
          <Node icon={<Bot />} label="AI services" highlight />
          <Node icon={<Database />} label="Data" />
        </Row>
        <Flow />
        <div className="bg-brand-gradient rounded-xl p-px">
          <div className="flex items-center justify-center gap-2.5 rounded-[11px] bg-navy-900/90 py-3.5 text-[13.5px] font-semibold text-white">
            <Cloud aria-hidden className="size-4 text-cyan-400" />
            Cloud infrastructure
          </div>
        </div>
      </div>

      {/* Code panel */}
      <div className="animate-float absolute bottom-0 left-0 hidden w-[64%] overflow-hidden rounded-xl border border-white/10 bg-[#081430]/95 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] backdrop-blur sm:block lg:-left-6">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="ml-2 font-mono text-[10.5px] text-white/55">
            workflow.ts
          </span>
        </div>
        <pre className="overflow-hidden px-4 py-3 font-mono text-[11.5px] leading-[1.7] text-white/80">
          <code>
            <span className="text-violet-400">const</span> flow ={" "}
            <span className="text-cyan-300">automate</span>({"{\n  trigger: "}
            <span className="text-emerald-300">&quot;new_order&quot;</span>
            {",\n  steps: [validate, invoice, notify],\n  ai: "}
            <span className="text-cyan-300">assist</span>
            {"("}
            <span className="text-emerald-300">&quot;classify&quot;</span>
            {"),\n});"}
          </code>
        </pre>
      </div>
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-3 gap-3">{children}</div>;
}

function Node({
  icon,
  label,
  wide,
  accent,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  wide?: boolean;
  accent?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-xl border px-3 py-3 text-[12.5px] font-semibold text-white backdrop-blur sm:text-[13.5px] [&>svg]:size-4 [&>svg]:shrink-0",
        wide
          ? "justify-center"
          : "flex-col text-center sm:flex-row sm:text-left",
        accent
          ? "border-electric-400/50 bg-electric-600/20 [&>svg]:text-electric-400"
          : highlight
            ? "border-violet-400/50 bg-violet-500/15 shadow-[0_0_30px_-6px_rgb(124_77_255/0.6)] [&>svg]:text-violet-400"
            : "border-white/10 bg-white/[0.04] [&>svg]:text-cyan-400",
      )}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
}

/** Animated dashed connectors between layers. */
function Flow() {
  return (
    <div aria-hidden className="grid h-5 grid-cols-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="flow-line mx-auto block h-full w-px"
          style={{ animationDelay: `${i * -0.4}s` }}
        />
      ))}
    </div>
  );
}
