import { getSiteImage } from "../lib/siteImages";

const photos = [
  ["car", "Transporte executivo em ação"],
  ["tow", "Guincho corporativo"],
  ["businessFleet", "Frota premium"],
  ["auxiliary", "Logística de malotes"],
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-[#090b11] py-24 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-primary">
            Nosso portfólio
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Operações que falam por si
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map(([photoKey, label], index) => (
            <figure
              key={`${photoKey}-${index}`}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0d14] shadow-[0_30px_90px_rgba(0,0,0,0.32)] transition duration-500 hover:-translate-y-2"
            >
              <img
                src={getSiteImage(photoKey)}
                alt={label}
                className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              <figcaption className="absolute bottom-5 left-5 text-sm font-black uppercase tracking-[0.24em] text-white opacity-90">
                {label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
