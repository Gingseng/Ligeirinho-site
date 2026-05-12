import { useState, useEffect } from "react";
import { getSiteImage } from "../lib/siteImages";

const whatsappUrl = "https://wa.me/5567993018518";

const features = [
  ["24h", "Atendimento ininterrupto"],
  ["✔", "Frota premium e segura"],
  ["🔒", "Proteção total de malotes"],
  ["👔", "Equipe executiva dedicada"],
];

const carouselImages = [
  {
    src: getSiteImage("heroExecutive"),
    alt: "Sedan executivo premium para transporte corporativo",
    title: "Executivo",
    label: "Transporte Executivo",
    position: "62% center",
  },
  {
    src: getSiteImage("heroBusinessTravel"),
    alt: "Passageiros com malas em terminal de aeroporto para viagem empresarial",
    title: "Viagens",
    label: "Viagens Empresariais",
    position: "center center",
  },
  {
    src: getSiteImage("heroCourier"),
    alt: "Van corporativa para entregas e transporte de malotes",
    title: "Malotes",
    label: "Malotes Seguros",
    position: "58% center",
  },
  {
    src: getSiteImage("heroTow"),
    alt: "Caminhão guincho em atendimento emergencial 24 horas",
    title: "Suporte",
    label: "Guincho e Suporte 24h",
    position: "52% center",
  },
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const goToSlide = (index) => {
    setCurrentImageIndex((index + carouselImages.length) % carouselImages.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden bg-black pt-24 text-white">
      <div className="absolute inset-0 hero-bg-overlay">
        {carouselImages.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            style={{ objectPosition: image.position }}
            className={`absolute inset-0 h-full w-full object-cover object-[62%_center] transition-opacity duration-1000 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="hero-gradient absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-96px)] items-center px-5 py-20 lg:px-8 hero-content">
        <div className="w-full max-w-2xl space-y-8 animate-fadeUp">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-[0.3em] text-primary">
            Transporte corporativo premium
          </span>
          <h1 className="text-5xl font-black uppercase leading-tight tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            Soluções de mobilidade empresarial
            <span className="block text-primary">executivas e malotes confiáveis</span>
          </h1>
          <p className="max-w-xl text-lg font-medium leading-relaxed text-white/80 sm:text-xl">
            Atendimento sob demanda para empresas que precisam de transporte de executivos, malotes prioritários e suporte logístico com segurança total.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 max-w-max items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-black uppercase text-white shadow-[0_30px_95px_rgba(0,123,255,0.22)] transition hover:-translate-y-1 hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/30"
            >
              Chamar no WhatsApp
            </a>
            <a
              href="tel:+5567993018518"
              className="inline-flex min-h-14 max-w-max items-center justify-center rounded-full border border-white/15 bg-white/10 px-8 py-4 text-sm font-black uppercase text-white transition hover:border-primary hover:text-primary focus:outline-none focus:ring-4 focus:ring-primary/30"
            >
              Ligar agora
            </a>
          </div>

          <div className="hero-slide-controls flex max-w-xl flex-wrap gap-3" aria-label="Segmentos do carrossel">
            {carouselImages.map((image, index) => {
              const isActive = index === currentImageIndex;

              return (
                <button
                  key={image.title}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-4 py-2 text-xs font-black uppercase tracking-[0.18em] transition focus:outline-none focus:ring-4 focus:ring-primary/30 ${
                    isActive
                      ? "border-primary bg-primary text-white shadow-[0_18px_45px_rgba(0,123,255,0.28)]"
                      : "border-white/15 bg-white/10 text-white/80 hover:border-primary hover:text-white"
                  }`}
                >
                  {image.title}
                </button>
              );
            })}
          </div>

          <div className="hero-features mt-10 flex max-w-5xl flex-wrap gap-4">
            {features.map(([icon, label]) => (
              <div key={label} className="flex min-h-24 w-full min-w-0 items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:w-[calc(50%-0.5rem)] xl:w-[238px]">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary text-lg font-black text-white">
                  {icon}
                </div>
                <span className="min-w-0 text-[11px] font-black uppercase leading-snug tracking-[0.16em] text-white/80">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-5 z-20 hidden gap-3 sm:flex lg:right-8">
        <button
          type="button"
          onClick={() => goToSlide(currentImageIndex - 1)}
          aria-label="Slide anterior"
          className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/10 text-2xl font-bold text-white backdrop-blur transition hover:border-primary hover:bg-primary focus:outline-none focus:ring-4 focus:ring-primary/30"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => goToSlide(currentImageIndex + 1)}
          aria-label="Próximo slide"
          className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/10 text-2xl font-bold text-white backdrop-blur transition hover:border-primary hover:bg-primary focus:outline-none focus:ring-4 focus:ring-primary/30"
        >
          ›
        </button>
      </div>
    </section>
  );
}
