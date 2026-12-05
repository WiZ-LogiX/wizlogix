import type { Messages } from "@/i18n/messages";
import { Check } from "lucide-react";
import { BidiText } from "@/components/wz/BidiText";

type Props = { t: Messages };

/** Keeps a leading Latin/numeric token (54+, 40x–90x) LTR inside Arabic pills. */
export function BidiLead({ text }: { text: string }) {
  const match = text.match(/^([A-Za-z0-9][A-Za-z0-9+×%/.,:\-–]*)\s+([\s\S]+)$/);
  if (!match) return <>{text}</>;
  return (
    <>
      <span dir="ltr" className="inline-block">
        {match[1]}
      </span>{" "}
      {match[2]}
    </>
  );
}

export function Founders({ t }: Props) {
  const [wiz, nux] = t.founders.items;

  return (
    <section id="founders" className="wz-band relative border-b border-white/10">
      <div className="wz-container py-section">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="wz-kicker">{t.founders.kicker}</p>
            <h2 className="wz-h2 mt-5 max-w-[26ch] text-pretty text-white">{t.founders.title}</h2>
          </div>
          <p className="wz-body max-w-[44ch] text-zinc-400 lg:col-span-5">{t.founders.sub}</p>
        </div>

        <div className="mt-12 grid gap-px border border-white/10 bg-white/10 lg:grid-cols-2">
          {[wiz, nux].map((founder, index) => (
            <article
              key={founder.name}
              className="wz-sheen wz-sheen--dark wz-rise relative flex flex-col border border-line-dark bg-obsidian-2 p-7 text-white sm:p-9 lg:p-10"
              style={{ ["--i" as string]: index }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="wz-label text-zinc-400">{founder.badge}</p>
                  <p className="mt-2 font-display text-[2rem] font-medium leading-none tracking-[-0.03em] text-white">
                    {founder.name}
                  </p>
                </div>
                <span className="border border-white/20 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-300">
                  {founder.mark}
                </span>
              </div>

              <p className="mt-8 font-display text-[1.35rem] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                {founder.role}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400">
                {founder.lead}
              </p>
              <p className="mt-4 flex-1 max-w-[52ch] text-[13.5px] leading-[1.75] text-zinc-400">
                <BidiText text={founder.body} />
              </p>
              <ul className="mt-7 grid gap-px border-t border-white/10 pt-5 sm:grid-cols-2 sm:gap-x-6">
                {founder.facts.map((fact) => (
                  <li
                    key={fact}
                    className="flex items-start gap-2 py-1 text-[12px] leading-snug text-zinc-300"
                  >
                    <Check
                      className="mt-0.5 h-3 w-3 shrink-0 text-zinc-400"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <bdi>
                      <BidiText text={fact} />
                    </bdi>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
