export type ProjectFeature = { icon: string; text: string };

export type FeaturedProject = {
  title: string;
  brand: string;
  logo: string;
  image: string;
  location: [string, string];
  features: ProjectFeature[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Modern Family Home With Spacious Living Area",
    brand: "SPDI",
    logo: "/images/logos/logo3.png",
    image: "/images/products/group.png",
    location: ["Western Cape,", "Cape Town"],
    features: [
      { icon: "open", text: "Open Space" },
      { icon: "view", text: "Green View" },
      { icon: "bed", text: "3 Bedrooms" },
      { icon: "bath", text: "2 Bathrooms" },
    ],
  },
  {
    title: "Elegant Villa Designed for Comfort and Style",
    brand: "SERTEM",
    logo: "/images/logos/logo5.png",
    image: "/images/products/group1.png",
    location: ["Northern Cape,", "Kimberley"],
    features: [
      { icon: "pool", text: "Private Pool" },
      { icon: "garden", text: "Large Garden" },
      { icon: "bed", text: "6 Bedrooms" },
      { icon: "bath", text: "4 Bathrooms" },
    ],
  },
  {
    title: "Modern Family Home With Spacious Living Area",
    brand: "Teyliom properties",
    logo: "/images/logos/logo1.png",
    image: "/images/products/group3.png",
    location: ["Western Cape,", "Cape Town"],
    features: [
      { icon: "open", text: "Open Space" },
      { icon: "view", text: "Green View" },
      { icon: "bed", text: "3 Bedrooms" },
      { icon: "bath", text: "2 Bathrooms" },
    ],
  },
  {
    title: "Modern Family Home With Spacious Living Area",
    brand: "SENEGINDIA SA",
    logo: "/images/logos/logo11.png",
    image: "/images/products/group4.png",
    location: ["Western Cape,", "Cape Town"],
    features: [
      { icon: "open", text: "Open Space" },
      { icon: "view", text: "Green View" },
      { icon: "bed", text: "3 Bedrooms" },
      { icon: "bath", text: "2 Bathrooms" },
    ],
  },
  {
    title: "Contemporary House Located Near City",
    brand: "BELEL IMMO",
    logo: "/images/logos/bella.png",
    image: "/images/products/group2.png",
    location: ["KwaZulu-Natal,", "Durban"],
    features: [
      { icon: "access", text: "Easy Access" },
      { icon: "garage", text: "Garage Space" },
      { icon: "bed", text: "4 Bedrooms" },
      { icon: "bath", text: "3 Bathrooms" },
    ],
  },
];
