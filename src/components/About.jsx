const reasons = [
  ["24h", "Atendimento 24h", "Operação contínua para demandas urgentes e planejadas."],
  ["✓", "Segurança", "Proteção total do seu transporte e malotes com procedência comprovada."],
  ["🔎", "Agilidade", "Respostas rápidas e coordenação faseada para cada missão."],
  ["👤", "Equipe preparada", "Profissionais treinados para atender empresas exigentes."],
];

const stats = [
  ["Executivo", "transporte premium para empresas"],
  ["Malotes", "segurança e rastreabilidade"],
  ["24h", "atendimento permanente"],
  ["Parceiros", "atendimento para equipes corporativas"],
];

export default function About() {
  return (
    <section id="about" className="bg-[#07080d] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-primary">
            Por que escolher a Ligeirinho?
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Compromisso com transporte empresarial
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/65 sm:text-lg">
            Soluções premium para transporte executivo, logística de malotes e apoio automotivo com foco em confiança, precisão e atendimento corporativo.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          {reasons.map(([icon, title, text]) => (
            <article key={title} className="about-card flex items-start gap-4 rounded-[28px] border border-white/10 bg-[#0b0d14] p-6 shadow-[0_24px_65px_rgba(0,0,0,0.22)]">
              <span className="grid h-14 w-14 place-items-center rounded-3xl bg-primary text-lg font-black text-black">
                {icon}
              </span>
              <div>
                <h3 className="font-black uppercase tracking-[0.16em] text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="bg-white/5 py-8 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {stats.map(([value, label]) => (
            <div key={value} className="stats-card rounded-[24px] border border-white/10 bg-[#0b0d14] p-6 text-center shadow-[0_24px_70px_rgba(0,0,0,0.16)]">
              <p className="text-3xl font-black text-white">{value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-white/60">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
