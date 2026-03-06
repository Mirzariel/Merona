export type TutorialStatus = "published" | "coming-soon";

export type Tutorial = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  level: "Pemula" | "Menengah" | "Lanjutan";
  readTime: string;
  board: string;
  tools: string[];
  status: TutorialStatus;
  featured?: boolean;
};

export const tutorials: Tutorial[] = [
  {
    id: "led-blink-stm32",
    slug: "led-blink",
    title: "LED Blink pada STM32F401 Black Pill",
    summary:
      "Panduan langkah demi langkah untuk membuat LED eksternal dan LED bawaan berkedip menggunakan GPIO Output dan HAL_Delay di STM32CubeIDE.",
    category: "STM32 Dasar",
    level: "Pemula",
    readTime: "12 menit",
    board: "STM32F401 Black Pill",
    tools: ["STM32CubeIDE", "ST-Link V2"],
    status: "published",
    featured: true,
  },
  {
    id: "uart-serial-monitor",
    slug: "uart-serial-monitor",
    title: "Serial Print UART pada STM32",
    summary:
      "Belajar menampilkan data ke serial monitor untuk debugging awal proyek embedded dengan konfigurasi UART yang aman dan mudah diikuti.",
    category: "Komunikasi Serial",
    level: "Pemula",
    readTime: "10 menit",
    board: "STM32F401 Black Pill",
    tools: ["STM32CubeIDE", "USB to TTL"],
    status: "coming-soon",
    featured: true,
  },
  {
    id: "adc-potentiometer",
    slug: "adc-potentiometer",
    title: "Membaca Potensiometer dengan ADC",
    summary:
      "Mengenal konversi analog ke digital di STM32 untuk membaca tegangan dari potensiometer dan menampilkannya sebagai nilai terukur.",
    category: "Sensor & ADC",
    level: "Menengah",
    readTime: "14 menit",
    board: "STM32F401 Black Pill",
    tools: ["STM32CubeIDE", "Multimeter"],
    status: "coming-soon",
    featured: true,
  },
];

export const featuredTutorials = tutorials.filter((tutorial) => tutorial.featured);
export const publishedTutorials = tutorials.filter((tutorial) => tutorial.status === "published");

export const ledBlinkTutorial = tutorials.find((tutorial) => tutorial.slug === "led-blink");
