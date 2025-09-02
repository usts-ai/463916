export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'pains' | 'viennoiseries' | 'patisseries' | 'sandwiches' | 'boissons';
  popular?: boolean;
  allergens?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Baguette Tradition",
    description: "Notre baguette tradition, fabriquée avec une farine de blé sélectionnée et une fermentation lente",
    price: 1.20,
    image: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg",
    category: "pains",
    popular: true
  },
  {
    id: 2,
    name: "Pain Complet",
    description: "Pain complet aux céréales, riche en fibres et en saveurs",
    price: 2.50,
    image: "https://images.pexels.com/photos/137103/pexels-photo-137103.jpeg",
    category: "pains"
  },
  {
    id: 3,
    name: "Croissant au Beurre",
    description: "Croissant feuilleté préparé avec du beurre AOP Charentes-Poitou",
    price: 1.30,
    image: "https://images.pexels.com/photos/3892469/pexels-photo-3892469.jpeg",
    category: "viennoiseries",
    popular: true
  },
  {
    id: 4,
    name: "Pain au Chocolat",
    description: "Pain au chocolat feuilleté avec deux barres de chocolat noir",
    price: 1.40,
    image: "https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg",
    category: "viennoiseries",
    popular: true
  },
  {
    id: 5,
    name: "Tarte aux Fraises",
    description: "Tarte aux fraises de saison sur une crème pâtissière légère",
    price: 3.80,
    image: "https://images.pexels.com/photos/4686833/pexels-photo-4686833.jpeg",
    category: "patisseries"
  },
  {
    id: 6,
    name: "Éclair au Café",
    description: "Éclair à la crème pâtissière au café et glaçage café intense",
    price: 2.90,
    image: "https://images.pexels.com/photos/6062190/pexels-photo-6062190.jpeg",
    category: "patisseries",
    popular: true
  },
  {
    id: 7,
    name: "Sandwich Poulet-Crudités",
    description: "Sandwich avec filet de poulet, salade, tomates et sauce maison",
    price: 4.50,
    image: "https://images.pexels.com/photos/1647163/pexels-photo-1647163.jpeg",
    category: "sandwiches"
  },
  {
    id: 8,
    name: "Formule Petit Déjeuner",
    description: "Un café, un jus d'orange pressé et une viennoiserie au choix",
    price: 5.90,
    image: "https://images.pexels.com/photos/7129773/pexels-photo-7129773.jpeg",
    category: "sandwiches",
    popular: true
  },
  {
    id: 9,
    name: "Café Expresso",
    description: "Café expresso issu de grains torréfiés artisanalement",
    price: 1.50,
    image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg",
    category: "boissons"
  },
  {
    id: 10,
    name: "Jus d'Orange Pressé",
    description: "Jus d'orange pressé minute",
    price: 3.20,
    image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg",
    category: "boissons"
  }
];
