export interface SaleData {
  date: string;
  amount: number;
}

export interface ProductStat {
  name: string;
  count: number;
  color: string;
}

export const salesData: SaleData[] = [
  { date: "Lundi", amount: 1200 },
  { date: "Mardi", amount: 1500 },
  { date: "Mercredi", amount: 1800 },
  { date: "Jeudi", amount: 1400 },
  { date: "Vendredi", amount: 2200 },
  { date: "Samedi", amount: 2800 },
  { date: "Dimanche", amount: 1600 }
];

export const topProducts: ProductStat[] = [
  { name: "Baguette Tradition", count: 120, color: "#FF6F00" },
  { name: "Croissant au Beurre", count: 98, color: "#FFA000" },
  { name: "Pain au Chocolat", count: 86, color: "#FFB300" },
  { name: "Éclair au Café", count: 72, color: "#FFC107" },
  { name: "Formule Petit Déjeuner", count: 65, color: "#FFCA28" }
];

export const stockAlerts = [
  { id: 1, product: "Farine T55", level: "critique", quantity: "5kg" },
  { id: 2, product: "Beurre AOP", level: "bas", quantity: "10kg" },
  { id: 3, product: "Chocolat Noir", level: "normal", quantity: "15kg" },
  { id: 4, product: "Lait Entier", level: "bas", quantity: "8L" }
];

export const recentOrders = [
  { id: "CMD-1234", client: "Martin Dupont", montant: 12.50, statut: "Livré", date: "02/09/2025 10:15" },
  { id: "CMD-1235", client: "Sophie Lefèvre", montant: 24.80, statut: "En préparation", date: "02/09/2025 11:30" },
  { id: "CMD-1236", client: "Thomas Bernard", montant: 8.90, statut: "En attente", date: "02/09/2025 12:45" },
  { id: "CMD-1237", client: "Julie Moreau", montant: 34.20, statut: "Livré", date: "02/09/2025 13:20" }
];
