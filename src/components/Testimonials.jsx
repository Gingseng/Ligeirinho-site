const testimonials = [
  {
    name: "João Silva",
    company: "Empresa XYZ",
    text: "Excelente serviço de transporte executivo. Sempre pontuais e profissionais. Recomendo!",
    rating: 5,
  },
  {
    name: "Maria Santos",
    company: "Consultoria ABC",
    text: "O transporte de malotes é seguro e confiável. Nunca tivemos problemas com entregas.",
    rating: 5,
  },
  {
    name: "Carlos Oliveira",
    company: "Indústria DEF",
    text: "Equipe preparada e veículos em ótimo estado. Atendimento 24h é um diferencial.",
    rating: 5,
  },
  {
    name: "Ana Pereira",
    company: "Comércio GHI",
    text: "Serviço de guincho rápido e eficiente. Resolveram meu problema em minutos.",
    rating: 5,
  },
  {
    name: "Roberto Lima",
    company: "Logística JKL",
    text: "Parceria sólida para transporte corporativo. Qualidade e segurança garantidas.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#090b11] py-24 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-primary">
            Depoimentos
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
            O que clientes corporativos elogiam
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/65">
            Depoimentos reais de empresas que usam nossos serviços de transporte executivo, malotes e guincho.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={index}
              className="group rounded-[32px] border border-white/10 bg-[#0c0e16] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.28)] transition duration-500 hover:-translate-y-2"
            >
              <div className="mb-5 flex gap-1 text-primary">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="mb-6 text-base leading-relaxed text-white/80">
                “{testimonial.text}”
              </p>
              <div>
                <p className="text-lg font-black text-white">{testimonial.name}</p>
                <p className="mt-1 text-sm uppercase tracking-[0.24em] text-white/50">{testimonial.company}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
