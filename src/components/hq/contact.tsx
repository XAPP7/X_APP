import { CONTACT_CHANNELS } from "@/lib/hq/site";
import { ContactButton } from "./contact-button";
import { GlyphField } from "./glyph-field";
import { Reveal } from "./reveal";

export function Contact() {
  const open = CONTACT_CHANNELS.find((channel) => channel.href);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-white/10"
    >
      <GlyphField shape="none" className="absolute inset-0 size-full" />
      <div className="gutter relative py-24 lg:py-40">
        <Reveal>
          <h2 id="contact-title" className="display text-[clamp(2.3rem,8vw,8rem)]">
            Have an idea? <span className="glow text-red block">Let’s build it.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 lg:mt-14">
          <ContactButton href={open?.href ?? null} />
        </Reveal>
        <Reveal delay={0.15}>
          <dl className="bg-void mt-14 grid border-t border-white/15 lg:mt-20 lg:grid-cols-3">
            {CONTACT_CHANNELS.map((channel) => (
              <div
                key={channel.label}
                className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/15 py-5 lg:block lg:border-b-0 lg:py-6"
              >
                <dt className="text-ash">{channel.label}</dt>
                <dd className="min-w-0 text-lg font-semibold wrap-anywhere lg:mt-1">
                  {channel.href && channel.value ? (
                    <a href={channel.href} className="link">
                      {channel.value}
                    </a>
                  ) : (
                    "To be announced"
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
