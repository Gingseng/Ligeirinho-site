import localizaLogo from "../assets/partner-localiza.svg";
import mokLogo from "../assets/partner-mok.png";
import socorreaeLogo from "../assets/partner-socorreae.png";

const companies = [
  {
    name: "Localiza",
    location: "Belo Horizonte - MG",
    logo: localizaLogo,
    logoClass: "max-h-8 max-w-[150px]",
  },
  {
    name: "Mok do Brasil",
    location: "São Paulo - SP",
    logo: mokLogo,
    logoClass: "max-h-11 max-w-[150px]",
  },
  {
    name: "SocorreAê",
    location: "Jundiaí - SP",
    logo: socorreaeLogo,
    logoClass: "max-h-12 max-w-[170px]",
  },
  {
    name: "Via Satélite Comercial",
    location: "Belo Horizonte - MG",
    logoText: "Via Satélite",
  },
];

export default function Companies() {
  return (
    <section className="bg-[#0d0d0d] py-16 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-primary">
              Empresas atendidas
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
              Prestamos serviço para grandes parceiros
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Atendimento de táxi, guincho e suporte automotivo para empresas
              em diferentes cidades.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {companies.map((company) => (
              <article
                key={company.name}
                className="company-card rounded-xl border border-white/12 bg-[#171717] p-6 shadow-xl transition hover:-translate-y-1 hover:border-primary/50"
              >
                <div className="mb-5 flex h-16 items-center rounded-lg border border-white/10 bg-white px-5">
                  {company.logo ? (
                    <img
                      src={company.logo}
                      alt={`Logo ${company.name}`}
                      className={company.logoClass}
                    />
                  ) : (
                    <span className="text-xl font-black uppercase tracking-wide text-black">
                      {company.logoText}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-black">{company.name}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
