import directoryData from "./partners/directoryData.json";

export type PartnerLogo = {
  name: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  popupWidth: number;
  popupHeight: number;
  about: string;
  link?: string;
  category: string;
  coverage: string[];
  darkLogo?: boolean;
};

const HOME_LOGO_OVERRIDES: Record<string, { src: string; width: number; height: number }> = {
  "Teyliom Properties": { src: "/images/logos/logo1.png", width: 487, height: 80 },
  "Sablux Group": { src: "/images/logos/logo2.png", width: 242, height: 136 },
  SPDI: { src: "/images/logos/logo3.png", width: 167, height: 57 },
  SENEGINDIA: { src: "/images/logos/logo4.png", width: 361, height: 73 },
  "SERTEM Group": { src: "/images/logos/logo5.png", width: 250, height: 65 },
};

const HOME_LOGO_ORDER = [
  "Teyliom Properties",
  "Sablux Group",
  "SPDI",
  "SENEGINDIA",
  "SERTEM Group",
];

export function getLogoForPartner(name: string): string | null {
  if (name.includes("Teyliom")) return "/logo 2.png";
  if (name.includes("Sablux")) return "/sab logo.png";
  if (name.includes("SPDI")) return "/logo 3.png";
  if (name.includes("SENEGINDIA")) return "/logo 4.png";
  if (name.includes("SERTEM")) return "/logo 5.png";
  if (name.includes("Réalités") || name.includes("Realites")) return "/logo 6.png";
  if (name.includes("Focus")) return "/logo 7.jpg";
  if (name.includes("SIPRES") || name.includes("Sipres")) return "/logo 8.png";
  if (name.includes("SENEBATI") || name.includes("Senebati")) return "/images/logos/logo11.png";
  if (name.includes("SICAP") || name.includes("Sicap")) return "/images/logos/logo12.jpg";
  if (name.includes("SAGE") || name.includes("Sage")) return "/images/logos/logo13.png";
  if (name.includes("Addoha") || name.includes("ADDOHA")) return "/images/logos/logo14.png";
  if (name.includes("Artémis") || name.includes("Artemis")) return "/images/logos/logo15.png";
  if (name.includes("AUBI") || name.includes("Aubi")) return "/images/logos/logo16.png";
  if (name.includes("Belel") || name.includes("BELEL")) return "/images/logos/bella.png";
  if (name.includes("Bel Horizon") || name.includes("BEL HORIZON")) return "/images/logos/logo17.png";
  if (name.includes("Blue City") || name.includes("BLUE CITY")) return "/images/logos/logo18.png";
  if (name.includes("Lotus") || name.includes("LOTUS")) return "/images/logos/logo19.png";
  if (name.includes("IKON") || name.includes("Ikon")) return "/images/logos/logo20.png";
  if (name === "Keur Invest Senegal") return "/images/logos/logo21.png";
  if (name.includes("Kalia") || name.includes("KALIA")) return "/images/logos/logo22.png";
  if (name.includes("Casaorascom") || name.includes("CASAORASCOM")) return "/images/logos/logo23.png";
  if (name.includes("Proxim") || name.includes("PROXIM")) return "/images/logos/logo24.png";
  if (name.includes("DIMA") || name.includes("Dima")) return "/images/logos/logo25.png";
  if (name.includes("PRIAMS") || name.includes("Priams")) return "/images/logos/logo26.png";
  if (name.includes("Africa Real Estate") || name.includes("AFRICA REAL ESTATE")) return "/images/logos/logo27.jpg";
  if (name.includes("AH Africa") || name.includes("AH AFRICA")) return "/images/logos/logo28.png";
  if (name.includes("CDC") || name.includes("Cdc")) return "/images/logos/logo29.png";
  if (name.includes("CSE") || name.includes("Cse")) return "/images/logos/logo30.png";
  if (name.includes("JIWALL") || name.includes("Jiwall")) return "/images/logos/logo31.webp";
  if (name.includes("Global Properties") || name.includes("GLOBAL PROPERTIES")) return "/images/logos/logo32.webp";
  if (name.includes("AFEX") || name.includes("Afex")) return "/images/logos/logo33.avif";
  if (name.includes("KATOS") || name.includes("Katos")) return "/images/logos/logo34.png";
  if (name.includes("Bati") || name.includes("BATI")) return "/images/logos/logo35.png";
  if (name.includes("Prestige") || name.includes("PRESTIGE")) return "/images/logos/logo36.png";
  if (name.includes("B.S.K") || name.includes("Bsk") || name.includes("BSK")) return "/images/logos/logo37.png";
  if (name.includes("Horizon Properties") || name.includes("HORIZON PROPERTIES")) return "/images/logos/logo38.png";
  if (name.includes("Saly") || name.includes("DHS")) return "/images/logos/logo39.png";
  if (name.includes("Dakar Habitat") || name.includes("DAKAR HABITAT")) return "/images/logos/logo40.png";
  if (name.includes("Basturk") || name.includes("SenHub") || name.includes("SENHUB")) return "/images/logos/logo41.png";
  return null;
}

function needsDarkLogo(src: string) {
  return (
    src.includes("bella.png") ||
    src.includes("logo20.png") ||
    src.includes("logo23.png") ||
    src.includes("logo26.png") ||
    src.includes("logo29.png") ||
    src.includes("logo31.webp") ||
    src.includes("logo38.png")
  );
}

type DirectoryPartner = {
  name: string;
  link?: string;
  about?: string;
  desc?: string;
  coverage?: string[];
  tags?: { label: string }[];
  category?: string;
};

function getAllDirectoryPartners(): DirectoryPartner[] {
  const developers = Object.values(directoryData.developers)
    .flat()
    .map((partner) => ({ ...partner, category: "Real Estate Developers" }));
  const contractors = directoryData.contractors.map((partner) => ({
    ...partner,
    category: "Contractors & Construction Partners",
  }));
  const propertyManagement = directoryData.propertyManagement.map((partner) => ({
    ...partner,
    category: "Property Management Services",
  }));

  return [...developers, ...contractors, ...propertyManagement];
}

function toPartnerLogo(partner: DirectoryPartner): PartnerLogo | null {
  const override = HOME_LOGO_OVERRIDES[partner.name];
  const src = override?.src ?? getLogoForPartner(partner.name);
  if (!src) return null;

  const width = override?.width ?? 220;
  const height = override?.height ?? 70;

  return {
    name: partner.name,
    src,
    alt: partner.name,
    width,
    height,
    popupWidth: width,
    popupHeight: height,
    about:
      partner.about ||
      partner.desc ||
      "Information currently being updated. This partner provides specialized services within the Senegalese real estate sector, focusing on quality delivery and client transparency.",
    link: partner.link,
    category: partner.category || "Service Partner",
    coverage: partner.coverage || partner.tags?.map((tag) => tag.label) || [],
    darkLogo: needsDarkLogo(src),
  };
}

const allPartners = getAllDirectoryPartners()
  .map(toPartnerLogo)
  .filter((partner): partner is PartnerLogo => partner !== null);

const prioritized = HOME_LOGO_ORDER.map((name) =>
  allPartners.find((partner) => partner.name === name),
).filter((partner): partner is PartnerLogo => Boolean(partner));

const remaining = allPartners
  .filter((partner) => !HOME_LOGO_ORDER.includes(partner.name))
  .sort((a, b) => a.name.localeCompare(b.name));

export const partnerLogos: PartnerLogo[] = [...prioritized, ...remaining];

const PARTNER_QUOTE =
  "Dedicated to providing secure and transparent real estate solutions for the African diaspora.";

export { PARTNER_QUOTE };

export function getPartnerDetailsByBrand(brand: string): PartnerLogo | undefined {
  const normalized = brand.toLowerCase().replace(/\s+/g, " ").trim();

  const brandMappings: [string, string][] = [
    ["teyliom", "Teyliom Properties"],
    ["spdi", "SPDI"],
    ["sertem", "SERTEM Group"],
    ["senegindia", "SENEBATI"],
    ["senebati", "SENEBATI"],
    ["belel", "Belel Immo"],
  ];

  for (const [key, partnerName] of brandMappings) {
    if (normalized.includes(key)) {
      const partner = partnerLogos.find((item) => item.name === partnerName);
      if (partner) return partner;
    }
  }

  return partnerLogos.find(
    (partner) =>
      partner.name.toLowerCase() === normalized ||
      normalized.includes(partner.name.toLowerCase()),
  );
}
