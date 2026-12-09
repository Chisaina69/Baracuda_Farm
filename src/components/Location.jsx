import { MapPin, Clock } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { useReveal } from "../hooks/useReveal";

export default function Location() {
  const [ref, visible] = useReveal();
  const mapSrc =
    "https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d273.6211373124879!2d36.954914376469674!3d-1.50503483869497!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2ske!4v1796727816799!5m2!1sen!2ske";

  return (
    <section id="location" className="scroll-mt-24 bg-bone pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          ref={ref}
          className={`grid lg:grid-cols-5 gap-0 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="lg:col-span-2 bg-ink text-bone p-8 sm:p-10 flex flex-col justify-between clip-notch">
            <div>
              <p className="font-tag text-xs tracking-[0.25em] uppercase text-yolk mb-4">
                Find Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl leading-[1.05] mb-8">
                Kitengela,
                <br />
                Kenya
              </h2>

              <div className="flex gap-3 mb-6">
                <MapPin className="w-5 h-5 text-ember shrink-0 mt-0.5" />
                <p className="font-body text-bone/75 text-sm sm:text-base">
                  {siteConfig.address}
                </p>
              </div>

              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-ember shrink-0 mt-0.5" />
                <div className="font-body text-bone/75 text-sm sm:text-base space-y-1">
                  {siteConfig.hours.map((h) => (
                    <p key={h.day}>
                      <span className="text-bone">{h.day}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                siteConfig.mapQuery
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex items-center justify-center gap-2 bg-ember hover:bg-ember-dark transition-colors text-bone font-bold text-sm px-6 py-3.5 rounded-sm w-fit"
            >
              Get Directions
            </a>
          </div>

          <div className="lg:col-span-3 min-h-[340px] lg:min-h-0">
            <iframe
              title="Baracuda location map — Kitengela, Kenya"
              src={mapSrc}
              className="w-full h-full min-h-[340px] border-0 grayscale-[15%] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
