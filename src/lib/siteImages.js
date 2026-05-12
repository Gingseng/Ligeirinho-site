import logoImage from "../assets/ligeirinho-logo-pdf.jpg";
import heroImage from "../assets/hero.png";
import towImage from "../assets/tow-equipment-clean.jpg";
import businessFleetImage from "../assets/business-fleet-online.jpg";
import auxiliaryImage from "../assets/auxiliary-service-online.jpg";
import carImage from "../assets/taxi2.jpg";
import heroExecutiveImage from "../assets/hero-executive-car.jpg";
import heroBusinessTravelImage from "../assets/hero-business-travel.jpg";
import heroCourierImage from "../assets/hero-courier-van.jpg";
import heroTowImage from "../assets/hero-tow-truck.jpg";

const STORAGE_KEY = "ligeirinho_image_overrides";

export const defaultSiteImages = {
  logo: logoImage,
  hero: heroImage,
  tow: towImage,
  car: carImage,
  businessFleet: businessFleetImage,
  auxiliary: auxiliaryImage,
  heroExecutive: heroExecutiveImage,
  heroBusinessTravel: heroBusinessTravelImage,
  heroCourier: heroCourierImage,
  heroTow: heroTowImage,
};

export const imageDefinitions = [
  {
    key: "logo",
    label: "Logo do site",
    description: "Usado no cabeçalho e áreas de marca.",
  },
  {
    key: "hero",
    label: "Imagem principal",
    description: "Imagem de destaque da seção hero.",
  },
  {
    key: "heroExecutive",
    label: "Hero - transporte executivo",
    description: "Slide do hero para transporte executivo empresarial.",
  },
  {
    key: "heroBusinessTravel",
    label: "Hero - viagens empresariais",
    description: "Slide do hero para viagens corporativas e transfers.",
  },
  {
    key: "heroCourier",
    label: "Hero - malotes",
    description: "Slide do hero para transporte seguro de malotes.",
  },
  {
    key: "heroTow",
    label: "Hero - suporte 24h",
    description: "Slide do hero para guincho e suporte emergencial.",
  },
  {
    key: "tow",
    label: "Imagem de guincho",
    description: "Imagem usada no hero secundário e serviços de guincho.",
  },
  {
    key: "car",
    label: "Imagem de táxi",
    description: "Imagem usada em portfólio, serviços e formulário.",
  },
  {
    key: "businessFleet",
    label: "Imagem empresarial",
    description: "Imagem usada em serviços de viagens empresariais.",
  },
  {
    key: "auxiliary",
    label: "Imagem de serviços auxiliares",
    description: "Imagem usada em portfólio e serviços auxiliares.",
  },
];

function safeParse(value) {
  if (typeof window === "undefined" || !value) {
    return {};
  }

  try {
    return JSON.parse(value);
  } catch {
    return {};
  }
}

export function getImageOverrides() {
  if (typeof window === "undefined") {
    return {};
  }

  return safeParse(localStorage.getItem(STORAGE_KEY));
}

export function getImageOverride(key) {
  if (typeof window === "undefined") {
    return null;
  }

  const overrides = getImageOverrides();
  return overrides[key] || null;
}

export function hasImageOverride(key) {
  return Boolean(getImageOverride(key));
}

export function getSiteImage(key) {
  return getImageOverride(key) || defaultSiteImages[key];
}

export function setImageOverride(key, dataUrl) {
  if (typeof window === "undefined") {
    return;
  }

  const overrides = getImageOverrides();
  overrides[key] = dataUrl;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
}

export function removeImageOverride(key) {
  if (typeof window === "undefined") {
    return;
  }

  const overrides = getImageOverrides();
  delete overrides[key];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
}

export function clearImageOverrides() {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
}
