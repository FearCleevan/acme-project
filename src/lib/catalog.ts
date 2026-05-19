export type Product = {
  id: string;
  name: string;
  material: string;
  category: string;
  pattern: string;
  price: number;
};

export const CATALOG: Product[] = [
  { id: "OL-1873-CB", name: "1873 Central Burner Lamp",       material: "Oiled Brass",          category: "Complete Lighting Fixtures", pattern: "1873 Pat.",        price: 248 },
  { id: "OL-1892-TU", name: "Apricot Tulip Globe",             material: "Amber Glass",           category: "Glass & Chimneys",           pattern: "Tulip No. 4",      price: 68  },
  { id: "BR-AL-21",   name: "Aladdin No. 21 Burner",           material: "Nickel-Plated Brass",   category: "Burners & Wicks",            pattern: "Aladdin Pat.",     price: 44  },
  { id: "SG-COLA-36", name: "Coca-Cola Porcelain Sign",        material: "Porcelain Enamel",      category: "Advertising Signs",          pattern: "1936 Issue",       price: 310 },
  { id: "GS-CH-8",    name: "No. 8 Clear Chimney",             material: "Borosilicate Glass",    category: "Glass & Chimneys",           pattern: "Standard No. 8",   price: 22  },
  { id: "OL-1905-RD", name: "Rochester Double-Wick Oil Lamp",  material: "Polished Brass",        category: "Complete Lighting Fixtures", pattern: "Rochester Pat.",   price: 185 },
  { id: "BR-CO-2",    name: "Coleman No. 2 Burner",            material: "Brass",                 category: "Burners & Wicks",            pattern: "Coleman Pat.",     price: 36  },
  { id: "SG-GULF-42", name: "Gulf Oil Porcelain Sign",         material: "Porcelain Enamel",      category: "Advertising Signs",          pattern: "1942 Issue",       price: 420 },
  { id: "OL-1881-HL", name: "Hinks Lever-Fill Lamp",           material: "Oiled Brass",           category: "Complete Lighting Fixtures", pattern: "Hinks Pat.",       price: 195 },
  { id: "GS-ET-6",    name: "Etched Floral Shade",             material: "Frosted Glass",         category: "Glass & Chimneys",           pattern: "Floral No. 6",     price: 88  },
  { id: "BR-MX-3",    name: "Matador No. 3 Burner",            material: "Brass",                 category: "Burners & Wicks",            pattern: "Matador Pat.",     price: 29  },
  { id: "SG-MSCO-28", name: "Magnolia Steel Co. Sign",         material: "Porcelain Enamel",      category: "Advertising Signs",          pattern: "1928 Issue",       price: 265 },
];
