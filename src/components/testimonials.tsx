import { TESTIMONIALS } from "@/data/testimonials";
import Image from "next/image";

const TEXT = "text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed font-pally";

export function Testimonials() {
  const shown = TESTIMONIALS.filter((person) => person.quote || person.likes);
  if (shown.length === 0) return null;

  return (
    <section id="testimonials">
      <h2 className="text-xl font-bold font-sans">What the founders value most</h2>
      <div className="mt-6 space-y-10">
        {shown.map((person) => (
          <figure key={person.name}>
            {person.quote ? (
              <blockquote className={TEXT}>
                <p>&ldquo;{person.quote}&rdquo;</p>
              </blockquote>
            ) : (
              <p className={TEXT}>{person.likes}</p>
            )}
            <figcaption className="mt-4 flex items-center gap-3">
              {person.photo && (
                <Image
                  src={person.photo}
                  alt=""
                  width={96}
                  height={96}
                  unoptimized
                  className="size-12 rounded-full border object-cover"
                />
              )}
              <div className="font-pally">
                <p className="text-sm font-semibold">{person.name}</p>
                <p className="text-sm text-muted-foreground">{person.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
