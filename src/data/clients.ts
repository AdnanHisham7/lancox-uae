export interface Client {
  name: string;
  fullName: string;
  arabicName?: string;
  logo: string;
  location: string;
  subtext: string;
}

export const clients: Client[] = [
  {
    name: "DEWA",
    fullName: "Dubai Electricity and Water Authority",
    arabicName: "هيئة كهرباء ومياه دبي",
    logo: "/images/clients/dewa.png",
    location: "Dubai, United Arab Emirates",
    subtext: "Dubai Electricity and Water Authority",
  },
  {
    name: "Sharjah Municipality",
    fullName: "Sharjah City Municipality",
    arabicName: "بلدية مدينة الشارقة",
    logo: "/images/clients/sharjah-municipality.png",
    location: "Sharjah, United Arab Emirates",
    subtext: "Government Municipal Authority",
  },
  {
    name: "Sharjah Police Headquarters",
    fullName: "Sharjah Police General Command",
    arabicName: "القيادة العامة لشرطة الشارقة",
    logo: "/images/clients/sharjah-police.svg",
    location: "Sharjah, United Arab Emirates",
    subtext: "Sharjah Police General Command",
  },
];
