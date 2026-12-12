import Image from "next/image";
import { education, certifications } from "@/data/educationData";

const dashedX = {
  maskImage:
    "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
  WebkitMaskImage:
    "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
} as const;

/** Both crests are drawn for white paper, so they keep a white tile in dark mode. */
function Crest({ src, name }: { src: string; name: string }) {
  return (
    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[6px] border border-black/10 bg-white dark:border-white/10">
      <Image src={src} alt={`${name} logo`} fill sizes="40px" className="object-contain p-0.5" />
    </div>
  );
}

export function Education() {
  return (
    <div className="relative pt-6 pb-2 grid gap-5 md:grid-cols-2">
      <div className="relative group">
        <div className="absolute -inset-[5px] rounded-[11px] border border-black/5 dark:border-white/5 pointer-events-none transition-colors duration-300 group-hover:border-black/10 dark:group-hover:border-white/10" />
        <div className="relative flex flex-col h-full rounded-[6px] overflow-hidden bg-zinc-50 dark:bg-[#09090b] border border-black/5 dark:border-white/5 shadow-sm shadow-black/5 dark:shadow-lg dark:shadow-black/80">
          <div className="flex items-start gap-3 px-4 pt-3 pb-3">
            <Crest src={education.logo} name={education.school} />
            {/* These cards sit in a narrow column. Competing for one line put
                the date on its own right-aligned row, and forcing them to
                share broke the title across three lines - so the date reads
                as metadata instead. */}
            <div className="min-w-0">
              <h3 className="text-[14px] font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                {education.school}
              </h3>
              <p className="mt-1 text-[13px] text-zinc-600 dark:text-zinc-400">{education.degree}</p>
              <p className="mt-0.5 text-[12px] text-zinc-500 dark:text-zinc-500">
                {education.dates} · CGPA {education.cgpa} · {education.location}
              </p>
            </div>
          </div>

          {education.earlier && (
            <>
              <div className="h-px bg-black/30 dark:bg-white/[0.15]" style={dashedX} />
              <div className="flex items-start gap-3 px-4 py-3">
                <Crest src={education.earlier.logo} name={education.earlier.school} />
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                    {education.earlier.school}
                  </p>
                  <p className="mt-0.5 text-[12px] text-zinc-500 dark:text-zinc-500">
                    {education.earlier.detail} · {education.earlier.dates}
                  </p>
                </div>
              </div>
            </>
          )}

          <div className="h-px bg-black/30 dark:bg-white/[0.15]" style={dashedX} />

          <div className="px-4 py-3.5">
            <p className="text-[10px] font-medium uppercase text-zinc-400 dark:text-zinc-600">
              Relevant coursework
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {education.coursework.map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-1 bg-zinc-100 dark:bg-[#0a0a0a] border border-black/30 dark:border-white/[0.15] rounded-[6px] text-[12px] font-medium text-zinc-600 dark:text-zinc-400"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -inset-[5px] rounded-[11px] border border-black/5 dark:border-white/5 pointer-events-none transition-colors duration-300 group-hover:border-black/10 dark:group-hover:border-white/10" />
        <div className="relative flex flex-col h-full rounded-[6px] overflow-hidden bg-zinc-50 dark:bg-[#09090b] border border-black/5 dark:border-white/5 shadow-sm shadow-black/5 dark:shadow-lg dark:shadow-black/80">
          <div className="px-4 pt-3 pb-3">
            <h3 className="text-[14px] font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
              Certifications
            </h3>
          </div>

          <div className="h-px bg-black/30 dark:bg-white/[0.15]" style={dashedX} />

          <ul className="flex flex-col">
            {certifications.map((c, i) => (
              <li key={c.name}>
                {i > 0 && <div className="h-px bg-black/30 dark:bg-white/[0.15]" style={dashedX} />}
                <div className="px-4 py-3">
                  <p className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100">{c.name}</p>
                  <p className="mt-0.5 text-[12px] text-zinc-500 dark:text-zinc-500">
                    {c.date} · {c.issuer}
                    {c.note ? ` · ${c.note}` : ""}
                    {c.link && (
                      <>
                        {" · "}
                        <a
                          href={c.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-dotted underline-offset-2 transition-colors hover:text-zinc-900 dark:hover:text-zinc-200"
                        >
                          Verify
                        </a>
                      </>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
