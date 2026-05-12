import Header from "../components/Header";
import Footer from "../components/Footer";
import { getSiteImage } from "../lib/siteImages";

const whatsappUrl = "https://wa.me/5567993018518";

export default function Guincho() {
  const towImage = getSiteImage("tow");

  return (
    <>
      <Header />
      <section className="bg-[#111] py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-wide text-primary">
              Serviço Especializado
            </p>
            <h1 className="mt-2 text-4xl font-black sm:text-5xl">
              Guincho 24 Horas
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/60">
              Remoções e suporte automotivo com atendimento ágil e profissional. Disponível 24 horas por dia, 7 dias por semana.
            </p>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <img
                src={towImage}
                alt="Guincho da Ligeirinho"
                className="w-full rounded-xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase mb-4">Por que escolher nosso guincho?</h2>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  Atendimento 24h todos os dias
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  Equipe preparada e identificada
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  Suporte automotivo completo
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  Cobertura regional
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  Seguro e confiável
                </li>
              </ul>
              <a
                href={whatsappUrl}
                className="mt-8 inline-block rounded-lg bg-primary px-6 py-3 font-bold text-black transition hover:bg-primary/90"
              >
                Solicitar Guincho Agora
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}