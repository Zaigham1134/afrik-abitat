const FEATURED_CARD_LOGO_SIZE = { width: 118, height: 40 };
const FEATURED_CARD_LOGO_CLASS = "origin-left scale-[1.15]";

export function getProjectLogoSize(brand: string) {
  if (brand === "Sablux") return { width: 95, height: 53 };
  if (
    brand === "BELEL IMMO" ||
    brand === "Teyliom properties" ||
    brand.includes("Teyliom") ||
    brand === "SPDI" ||
    brand === "SERTEM" ||
    brand.includes("SERTEM") ||
    brand === "SENEGINDIA SA"
  ) {
    return FEATURED_CARD_LOGO_SIZE;
  }
  return { width: 140, height: 60 };
}

export function getProjectLogoClassName(brand: string) {
  if (brand === "Sablux") return "scale-[2.0] origin-left ml-2";
  if (brand === "BELEL IMMO") return `${FEATURED_CARD_LOGO_CLASS} invert opacity-80`;
  if (
    brand === "Teyliom properties" ||
    brand.includes("Teyliom") ||
    brand === "SPDI" ||
    brand === "SERTEM" ||
    brand.includes("SERTEM") ||
    brand === "SENEGINDIA SA"
  ) {
    return FEATURED_CARD_LOGO_CLASS;
  }
  return "origin-left";
}

export function shouldShowBrandLabel(brand: string) {
  return brand === "BELEL IMMO";
}
