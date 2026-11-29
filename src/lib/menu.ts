export type MenuItem = { name: string; desc: string; price: number };
export type MenuCategory = { id: string; label: string; items: MenuItem[] };

export const MENU: MenuCategory[] = [
  {
    id: "platillos",
    label: "Platillos Principales",
    items: [
      { name: "Chilaquiles con pollo", desc: "Totopos crujientes en salsa roja o verde, pollo deshebrado, crema, queso y huevo.", price: 145 },
      { name: "Enchiladas suizas", desc: "Tortillas rellenas de pollo bañadas en salsa verde cremosa y gratinadas.", price: 155 },
      { name: "Molletes salados", desc: "Bolillo artesanal con frijoles, queso gratinado y pico de gallo.", price: 110 },
      { name: "Baguette clásico de pavo", desc: "Pavo, queso manchego, lechuga, jitomate y aderezo de la casa.", price: 135 },
      { name: "Baguette de arrachera", desc: "Arrachera marinada, queso, cebolla caramelizada y chimichurri.", price: 175 },
      { name: "Croissants salados", desc: "Croissant mantequilloso con jamón, queso y huevo o de pavo.", price: 120 },
    ],
  },
  {
    id: "panaderia",
    label: "Panadería y Dulces",
    items: [
      { name: "Rol de canela", desc: "Suave, esponjoso y con glaseado de queso crema.", price: 65 },
      { name: "Chocolatines", desc: "Hojaldre dorado con barras de chocolate semiamargo.", price: 55 },
      { name: "Cuernitos rellenos", desc: "Rellenos de cajeta, Nutella o crema pastelera.", price: 50 },
      { name: "Brownies", desc: "Intensos de chocolate, húmedos por dentro.", price: 48 },
      { name: "Pan de elote", desc: "Receta casera, dulce y tierno, como el de la abuela.", price: 52 },
      { name: "Galletas artesanales", desc: "Chispas de chocolate, avena o mantequilla. Horneadas diario.", price: 35 },
    ],
  },
  {
    id: "postres",
    label: "Postres",
    items: [
      { name: "Cheesecake de cajeta", desc: "Cremoso, con base de galleta y cajeta de Celaya.", price: 85 },
      { name: "Cheesecake de fresa", desc: "Clásico, con salsa de fresas naturales.", price: 85 },
      { name: "Cheesecake de oreo", desc: "Base y trozos de galleta Oreo.", price: 85 },
      { name: "Pastel red velvet", desc: "Individual, con betún de queso crema.", price: 80 },
      { name: "Pastel de zanahoria", desc: "Con nuez, especias y betún suave.", price: 80 },
      { name: "Chocoflan", desc: "Pastel de chocolate y flan napolitano en una sola rebanada.", price: 75 },
      { name: "Waffles", desc: "Con frutos rojos, miel de maple y helado de vainilla.", price: 110 },
    ],
  },
  {
    id: "bebidas",
    label: "Bebidas",
    items: [
      { name: "Latte", desc: "Espresso de especialidad con leche texturizada.", price: 60 },
      { name: "Capuchino", desc: "Equilibrio perfecto de espresso, leche y espuma.", price: 58 },
      { name: "Moka", desc: "Espresso, chocolate y leche cremosa.", price: 68 },
      { name: "Tés", desc: "Selección de tés e infusiones de hoja suelta.", price: 45 },
      { name: "Matcha", desc: "Matcha ceremonial, caliente o frío.", price: 75 },
      { name: "Batidos", desc: "Fresa, plátano o frutos rojos con yogurt natural.", price: 70 },
      { name: "Sodas italianas", desc: "Burbujeantes, de frutos rojos, mango o maracuyá.", price: 55 },
    ],
  },
];
