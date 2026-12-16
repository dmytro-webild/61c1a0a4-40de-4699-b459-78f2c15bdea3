import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import IndentTitle from "@/components/kit/IndentTitle";
import MakroCounter from "@/components/kit/MakroCounter";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = { value: string; label: string };

type MetricsGiantCountProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Metric[];
  ariaLabel?: string;
  className?: string;
};

const MetricsGiantCount = ({
  tag = "In numbers",
  title = "Fifteen years at the furnace",
  description,
  items = [
    { value: "1,200", label: "Degrees in the furnace" },
    { value: "24h", label: "Cooling time per piece" },
    { value: "50", label: "Pieces in an edition" },
    { value: "38", label: "Colours in our library" },
  ],
  ariaLabel,
  className,
}: MetricsGiantCountProps) => {
  const kit = useKitMotion();
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          {tag && <p className="text-[length:var(--text-label)] text-muted-foreground lg:col-span-3 lg:pt-[0.55em]">{tag}</p>}
          <IndentTitle text={title} className="text-[length:var(--text-h1)] lg:col-span-5 lg:col-start-4" />
          {description && <p className="max-w-[24rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:col-span-3 lg:col-start-10 lg:self-end">{description}</p>}
        </div>
        <motion.div aria-hidden="true" initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "0px 0px -6% 0px" }} transition={{ duration: kit.slow, ease: kit.ease }} className="mt-[clamp(1.5rem,3vw,3rem)] h-px origin-left bg-border" />
        <ul className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-2 gap-x-[var(--gap)] gap-y-10 lg:grid-cols-4">
          {items.map((item, index) => (
            <motion.li key={index} initial={reduce ? "show" : "hide"} whileInView="show" viewport={{ once: true, margin: "0px 0px -8% 0px" }} className="flex min-w-0 flex-col gap-3">
              <div className="overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <motion.div variants={{ hide: { y: "105%" }, show: { y: "0%" } }} transition={{ duration: kit.slow, ease: kit.ease, delay: (index % 4) * 0.08 }}>
                  <MakroCounter value={item.value} className="whitespace-nowrap text-[length:calc(var(--text-h1)*1.15)] leading-[1] tracking-[-0.045em] tabular-nums" />
                </motion.div>
              </div>
              <p className="max-w-[16rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.label}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default MetricsGiantCount;
