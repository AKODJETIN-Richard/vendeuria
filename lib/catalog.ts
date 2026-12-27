export type Product = {
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
};

export const catalog: Product[] = [
  {
    name: "【entity-Tecno¦canonical_name=Tecno】 Spark 20",
    category: "Téléphone",
    price: 75000,
    stock: 14,
    description:
      "Smartphone 128 Go, 8 Go de RAM, écran 6,6 pouces, batterie 5000 mAh. Bon pour WhatsApp, Facebook et les appels. Appareil photo correct pour le prix.",
  },
  {
    name: "Samsung Galaxy A15",
    category: "Téléphone",
    price: 110000,
    stock: 9,
    description:
      "Smartphone 128 Go, 6 Go de RAM, écran AMOLED 6,5 pouces, appareil photo 50 mégapixels. Très bon pour les photos et les vidéos, batterie 5000 mAh.",
  },
  {
    name: "Xiaomi Redmi Note 13",
    category: "Téléphone",
    price: 145000,
    stock: 6,
    description:
      "Smartphone 256 Go, 8 Go de RAM, appareil photo 108 mégapixels, écran AMOLED 120 Hz. Excellent pour les photos, les jeux et les vidéos, charge rapide 33W.",
  },
  {
    name: "iPhone 12",
    category: "Téléphone",
    price: 320000,
    stock: 3,
    description:
      "Smartphone 【entity-Apple¦canonical_name=Apple】 128 Go, écran OLED, double appareil photo excellent, Face ID. Pour ceux qui veulent iOS et la qualité photo 【entity-Apple¦canonical_name=Apple】.",
  },
  {
    name: "HP Laptop 15",
    category: "Ordinateur",
    price: 285000,
    stock: 5,
    description:
      "Ordinateur portable 15,6 pouces, processeur Intel Core i5, 8 Go de RAM, disque SSD 512 Go. Bon pour le bureau, les cours en ligne et la programmation.",
  },
  {
    name: "Lenovo IdeaPad 3",
    category: "Ordinateur",
    price: 215000,
    stock: 7,
    description:
      "Ordinateur portable 15,6 pouces, processeur AMD Ryzen 5, 8 Go de RAM, SSD 256 Go. Bon rapport qualité prix pour les étudiants et le travail de bureau.",
  },
  {
    name: "Écouteurs Bluetooth Oraimo",
    category: "Accessoire",
    price: 12000,
    stock: 40,
    description:
      "Écouteurs sans fil Bluetooth, boîtier de charge, jusqu'à 24 heures d'écoute au total. Bon son pour la musique et les appels.",
  },
  {
    name: "Power Bank 20000 mAh",
    category: "Accessoire",
    price: 15000,
    stock: 25,
    description:
      "Batterie externe 20000 mAh, charge rapide, deux ports USB. Peut charger un téléphone 4 à 5 fois, utile pendant les coupures de courant.",
  },
  {
    name: "Ventilateur rechargeable",
    category: "Électroménager",
    price: 35000,
    stock: 0,
    description:
      "Ventilateur sur pied rechargeable, batterie intégrée jusqu'à 8 heures, télécommande. Pratique pendant les coupures de courant.",
  },
  {
    name: "Réfrigérateur 200 litres",
    category: "Électroménager",
    price: 195000,
    stock: 4,
    description:
      "Réfrigérateur 200 litres avec congélateur, faible consommation électrique, adapté aux petites familles.",
  },
];
