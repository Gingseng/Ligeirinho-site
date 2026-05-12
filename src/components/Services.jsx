import { getSiteImage } from "../lib/siteImages";

const services = [
  {
    title: "Transporte Executivo Empresarial",
    imageKey: "heroExecutive",
    imagePosition: "58% center",
    icon: "🏢",
    desc: "Transporte corporativo premium com conforto, pontualidade e segurança para executivos.",
    items: ["Atendimento para empresas", "Frota de sedans executivos", "Agendamento sob demanda", "Conforto e privacidade"],
  },
  {
    title: "Transporte de Malotes",
    imageKey: "heroCourier",
    imagePosition: "56% center",
    icon: "📦",
    desc: "Transporte seguro e confiável de malotes e encomendas valiosas.",
    items: ["Segurança máxima", "Rastreamento em tempo real", "Equipe treinada", "Cobertura regional"],
  },
  {
    title: "Viagens Empresariais",
    imageKey: "heroBusinessTravel",
    imagePosition: "center center",
    icon: "🚗",
    desc: "Soluções de transporte para viagens de negócio com eficiência e profissionalismo.",
    items: ["Transfer aeroporto-hotel", "Viagens intermunicipais", "Acompanhamento personalizado"],
  },
  {
    title: "Serviços Auxiliares",
    imageKey: "heroTow",
    imagePosition: "52% center",
    icon: "🛠",
    desc: "Apoio rápido para emergências automotivas e transtornos do dia a dia.",
    items: ["Recarga de bateria", "Troca de pneus", "Atendimento emergencial 24h"],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#07080d] py-24 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-primary">
            Nossos serviços
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Soluções de transporte para empresas exigentes
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">
            Transporte executivo, malotes prioritários e suporte logístico com foco em segurança, eficiência e presença corporativa.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="service-card group overflow-hidden rounded-[32px] border border-white/10 bg-[#0c0d13] shadow-[0_30px_90px_rgba(0,0,0,0.3)] transition duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_35px_120px_rgba(0,123,255,0.22)]"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={getSiteImage(service.imageKey)}
                  alt={service.title}
                  style={{ objectPosition: service.imagePosition }}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="service-image-overlay absolute inset-0 bg-gradient-to-t from-[#0c0d13]/90 via-transparent to-transparent" />
              </div>

              <div className="relative space-y-5 px-8 pb-8 pt-12">
                <span className="service-icon absolute -top-7 left-8 grid h-14 w-14 place-items-center rounded-full bg-primary text-2xl text-white shadow-[0_20px_45px_rgba(0,123,255,0.22)]">
                  {service.icon}
                </span>

                <h3 className="service-title text-2xl font-black uppercase tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="service-desc text-sm leading-relaxed text-white/70">
                  {service.desc}
                </p>
                <ul className="service-list space-y-3 text-sm text-white/70">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="service-check inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-primary">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
