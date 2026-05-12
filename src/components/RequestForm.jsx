import { useState } from "react";
import { getSiteImage } from "../lib/siteImages";

const serviceOptions = [
  "Transporte Executivo",
  "Malotes Prioritários",
  "Guincho 24h",
  "Serviços Auxiliares",
];

export default function RequestForm() {
  const [selectedService, setSelectedService] = useState(serviceOptions[0]);

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const service = formData.get("service");
    const name = formData.get("name");
    const phone = formData.get("phone");
    const origin = formData.get("origin");
    const destination = formData.get("destination");
    const details = formData.get("details");

    const message = [
      "Olá, preciso de atendimento da Ligeirinho.",
      `Serviço: ${service}`,
      `Nome: ${name}`,
      `Telefone: ${phone}`,
      `Origem: ${origin}`,
      `Destino: ${destination || "Não informado"}`,
      `Observações: ${details || "Sem observações"}`,
    ].join("\n");

    window.open(
      `https://wa.me/5567993018518?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const carImage = getSiteImage("heroExecutive");

  return (
    <section id="request" className="bg-[#05070d] py-24 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.35em] text-primary">
            Solicite seu atendimento
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Agende em poucos minutos
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/70">
            Informe os detalhes da sua necessidade e nossa equipe executiva irá responder rapidamente via WhatsApp.
          </p>
          <img
            src={carImage}
            alt="Veículo disponível para atendimento"
            className="mt-8 h-64 w-full rounded-[32px] object-cover shadow-[0_30px_90px_rgba(0,0,0,0.35)] lg:max-w-md"
          />
        </div>

        <form onSubmit={handleSubmit} className="request-form grid gap-5 rounded-[32px] border border-white/10 bg-[#0b0d14] p-8 shadow-[0_35px_100px_rgba(0,0,0,0.22)]">
          <div className="grid gap-3 sm:grid-cols-2">
            {serviceOptions.map((option) => {
              const isSelected = selectedService === option;
              return (
                <label
                  key={option}
                  className={`cursor-pointer rounded-3xl border px-4 py-3 text-center text-sm font-black uppercase transition ${
                    isSelected
                      ? "request-option-active border-primary bg-primary text-white shadow-lg"
                      : "request-option border-white/10 bg-white/5 text-white/70 hover:border-primary"
                  }`}
                >
                  <input
                    type="radio"
                    name="service"
                    value={option}
                    checked={isSelected}
                    onChange={() => setSelectedService(option)}
                    className="sr-only"
                  />
                  {option}
                </label>
              );
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <input name="name" placeholder="Seu nome" required />
            <input name="phone" placeholder="Telefone / WhatsApp" required />
            <input name="origin" placeholder="Endereço de origem" required />
            <input name="destination" placeholder="Destino (bairro, cidade...)" />
          </div>

          <textarea name="details" rows="5" placeholder="Observações (opcional)" />

          <button type="submit" className="rounded-3xl bg-primary py-4 text-sm font-black uppercase text-white hover:-translate-y-0.5">
            Solicitar agora
          </button>
        </form>
      </div>
    </section>
  );
}
