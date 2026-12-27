import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";

import { story as STORY } from "@/data/wedding";
import { storyPhotos } from "@/data/gallery";

const POSITIONS = ["object-[50%_40%]", "object-[50%_45%]", "object-[50%_35%]"];
const collage = storyPhotos.slice(0, 3).map((src, i) => ({
  src,
  srcSet: undefined as string | undefined,
  mobilePosition: POSITIONS[i],
  desktopPosition: POSITIONS[i],
}));

export function StoryTimeline() {
  return (
    <section id="historia" className="relative py-14 sm:py-24 md:py-32 bg-gradient-romantic">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle
          eyebrow="Caminho até o Sim"
          title="Como a nossa história ganhou cor"
          subtitle="Cada encontro, viagem e risada que nos trouxe até este dia."
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 items-start">
          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-2 sm:left-4 md:left-5 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

            <ol className="space-y-5 sm:space-y-8 md:space-y-10">
              {STORY.map((item, idx) => (
                <Reveal as="li" key={item.title} delay={idx * 60}>
                  <div className="relative pl-7 sm:pl-12 md:pl-16">
                    {/* Chapter marker */}
                    <span className="absolute left-2 sm:left-4 md:left-5 -translate-x-1/2 top-6 w-3 h-3 rounded-full bg-primary ring-4 ring-background z-10" />

                    <article className="rounded-3xl bg-background/80 backdrop-blur-md shadow-soft hover:shadow-elegant transition-all duration-500 p-4 sm:p-6 md:px-8 md:py-7 border border-primary/15">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-sm text-gold/80">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-xs tracking-[0.3em] uppercase text-gold">
                          {item.date}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl sm:text-2xl md:text-3xl text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] sm:text-base text-muted-foreground leading-relaxed">
                        {item.text}
                      </p>
                    </article>
                  </div>

                  {/* Mobile decorative photo between chapters */}
                  <MobileStoryPhoto storyIndex={idx} />
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Desktop photo composition */}
          {collage.length > 0 && (
            <Reveal className="hidden lg:block lg:sticky lg:top-28">
              <div className="space-y-5">
                {collage.map((photo, i) => (
                  <div
                    key={photo.src}
                    className={[
                      "overflow-hidden rounded-2xl shadow-soft bg-blush",
                      i === 1 ? "aspect-[4/5] ml-8" : "aspect-[4/3]",
                    ].join(" ")}
                  >
                    <img
                      src={photo.src}
                      srcSet={photo.srcSet}
                      sizes="20rem"
                      alt="Bárbara e Rafael"
                      width={1600}
                      height={2400}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover transition-transform duration-[1200ms] hover:scale-105 ${photo.desktopPosition}`}
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

function MobileStoryPhoto({ storyIndex }: { storyIndex: number }) {
  if (storyIndex !== 0 && storyIndex !== 2 && storyIndex !== 4) return null;

  const photo = collage[storyIndex / 2];
  if (!photo) return null;

  return (
    <div className="lg:hidden mt-5 sm:mt-8 overflow-hidden rounded-2xl shadow-soft aspect-[16/10] bg-blush">
      <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes="(max-width: 1023px) calc(100vw - 2.5rem), 1px"
        alt="Bárbara e Rafael"
        width={1600}
        height={2400}
        loading="lazy"
        decoding="async"
        className={`w-full h-full object-cover ${photo.mobilePosition}`}
      />
    </div>
  );
}
