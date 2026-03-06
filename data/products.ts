export type ProductCategory = "Buck" | "Boost";

export type Product = {
  id: string;
  code: string;
  name: string;
  category: ProductCategory;
  input: string;
  output: string;
  current: string;
  efficiency: string;
  ripple: string;
  tagline: string;
};

export const buckProducts: Product[] = [
  {
    id: "b5-12",
    code: "MERONA B5-12",
    name: "Buck Presisi 12V ke 5V",
    category: "Buck",
    input: "9 – 18V",
    output: "5.0V regulated",
    current: "3A kontinu",
    efficiency: ">92% tipikal",
    ripple: "<30mV p-p",
    tagline: "Cocok untuk sistem embedded, sensor, dan SBC yang membutuhkan rail 5V bersih.",
  },
  {
    id: "b3-12",
    code: "MERONA B3-12",
    name: "Buck Presisi 12V ke 3.3V",
    category: "Buck",
    input: "9 – 18V",
    output: "3.3V regulated",
    current: "3A kontinu",
    efficiency: ">90% tipikal",
    ripple: "<25mV p-p",
    tagline: "Dioptimalkan untuk MCU, RF, dan rangkaian analog yang sensitif terhadap noise.",
  },
  {
    id: "b12-24",
    code: "MERONA B12-24",
    name: "Buck Industri 24V ke 12V",
    category: "Buck",
    input: "18 – 36V",
    output: "12V regulated",
    current: "5A kontinu",
    efficiency: ">93% tipikal",
    ripple: "<40mV p-p",
    tagline: "Dirancang untuk panel industri, motor controller, dan sistem berbasis bus 24V.",
  },
];

export const boostProducts: Product[] = [
  {
    id: "s20-12",
    code: "MERONA S20-12",
    name: "Boost 12V ke 20V",
    category: "Boost",
    input: "9 – 14V",
    output: "20V regulated",
    current: "2A kontinu",
    efficiency: ">89% tipikal",
    ripple: "<50mV p-p",
    tagline: "Sesuai untuk display driver, aktuator, dan beban khusus yang memerlukan step-up stabil.",
  },
  {
    id: "s24-12",
    code: "MERONA S24-12",
    name: "Boost 12V ke 24V",
    category: "Boost",
    input: "9 – 14V",
    output: "24V regulated",
    current: "1.5A kontinu",
    efficiency: ">88% tipikal",
    ripple: "<50mV p-p",
    tagline: "Memberikan rail 24V yang lebih bersih dari sumber 12V untuk robotik dan sistem kontrol.",
  },
];
