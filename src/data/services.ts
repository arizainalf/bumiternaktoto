import type { LucideIcon } from "lucide-react";
import { BadgeDollarSign, HeartHandshake, ShoppingCart } from "lucide-react";

export interface Service {
  id: string;
  title: "Titip Pelihara" | "Beli Ternak" | "Jual Ternak";
  description: string;
  message: string;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    id: "titip-pelihara",
    title: "Titip Pelihara",
    description:
      "Titipkan kambing/domba Anda, kami pelihara dengan pakan dan kandang yang aman, lengkap dengan laporan berkala. (placeholder)",
    message: "Halo, saya tertarik dengan layanan titip pelihara kambing/domba.",
    icon: HeartHandshake,
  },
  {
    id: "beli-ternak",
    title: "Beli Ternak",
    description:
      "Pilih kambing/domba berkualitas dari katalog kami untuk konsumsi, hobi, atau qurban. (placeholder)",
    message: "Halo, saya ingin membeli ternak dari katalog.",
    icon: ShoppingCart,
  },
  {
    id: "jual-ternak",
    title: "Jual Ternak",
    description:
      "Punya ternak ingin dijual? Kami beli kambing/domba Anda dengan harga wajar sesuai kondisi. (placeholder)",
    message: "Halo, saya ingin menjual ternak kepada Bumi Ternak Toto.",
    icon: BadgeDollarSign,
  },
];
