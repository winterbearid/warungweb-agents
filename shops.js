// Fictional demo data only. No real shop, price, or stock is represented.
export const SHOPS = [
  { id: "warung-sinar", name: "Warung Sinar (fictional)", area: "Makassar — Tamalanrea", open: "06:00", close: "22:00", pickup: true,
    catalogue: [ { item: "cooking oil 1L", aliases: ["cooking oil", "minyak goreng", "oil"], price_idr: 18500, stock: 12 },
      { item: "rice 5kg", aliases: ["rice", "beras"], price_idr: 68000, stock: 6 },
      { item: "eggs (10)", aliases: ["eggs", "egg", "telur"], price_idr: 24000, stock: 20 },
      { item: "instant noodles", aliases: ["noodles", "mie", "indomie"], price_idr: 3500, stock: 48 } ] },
  { id: "toko-berkah", name: "Toko Berkah (fictional)", area: "Makassar — Biringkanaya", open: "07:00", close: "21:00", pickup: true,
    catalogue: [ { item: "cooking oil 1L", aliases: ["cooking oil", "minyak goreng", "oil"], price_idr: 19500, stock: 4 },
      { item: "rice 5kg", aliases: ["rice", "beras"], price_idr: 66000, stock: 9 },
      { item: "sugar 1kg", aliases: ["sugar", "gula"], price_idr: 17000, stock: 15 } ] },
  { id: "warung-malam", name: "Warung Malam (fictional)", area: "Makassar — Panakkukang", open: "16:00", close: "23:59", pickup: true,
    catalogue: [ { item: "cooking oil 1L", aliases: ["cooking oil", "minyak goreng", "oil"], price_idr: 21000, stock: 8 },
      { item: "eggs (10)", aliases: ["eggs", "egg", "telur"], price_idr: 23000, stock: 14 },
      { item: "coffee sachet", aliases: ["coffee", "kopi"], price_idr: 2000, stock: 60 } ] }
];
export const idr = (n) => "Rp" + n.toLocaleString("en-US");
