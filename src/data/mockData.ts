export interface Ingredient {
  id: string;
  name: string;
  category: 'meats' | 'cheeses' | 'vegetables' | 'dough' | 'sauce' | 'premium';
  price: number;
  available: boolean;
  image?: string;
}

export interface Pizza {
  id: string;
  name?: string;
  dough: Ingredient;
  sauce: Ingredient;
  cheese?: Ingredient;
  meats: Ingredient[];
  vegetables: Ingredient[];
  premium: Ingredient[];
  totalPrice: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  pizzas: Pizza[];
  total: number;
  status: 'received' | 'preparing' | 'ready' | 'delivered';
  createdAt: Date;
  paymentMethod: string;
}

export interface Promotion {
  id: string;
  name: string;
  description: string;
  discount: number; // percentage
  active: boolean;
  startDate: Date;
  endDate: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'admin' | 'superadmin';
}

export const mockIngredients: Ingredient[] = [
  // Dough
  { id: 'd1', name: 'Masa Tradicional', category: 'dough', price: 5, available: true },
  { id: 'd2', name: 'Masa Delgada', category: 'dough', price: 5, available: true },
  { id: 'd3', name: 'Masa Integral', category: 'dough', price: 6, available: true },
  { id: 'd4', name: 'Masa Sin Gluten', category: 'dough', price: 8, available: true },
  
  // Sauces
  { id: 's1', name: 'Salsa de Tomate', category: 'sauce', price: 2, available: true },
  { id: 's2', name: 'Salsa BBQ', category: 'sauce', price: 2.5, available: true },
  { id: 's3', name: 'Salsa Alfredo', category: 'sauce', price: 3, available: true },
  { id: 's4', name: 'Pesto', category: 'sauce', price: 3.5, available: true },
  
  // Cheeses
  { id: 'ch1', name: 'Mozzarella', category: 'cheeses', price: 3, available: true },
  { id: 'ch2', name: 'Cheddar', category: 'cheeses', price: 3.5, available: true },
  { id: 'ch3', name: 'Parmesano', category: 'cheeses', price: 4, available: true },
  { id: 'ch4', name: 'Queso Azul', category: 'cheeses', price: 4.5, available: true },
  { id: 'ch5', name: 'Queso de Cabra', category: 'cheeses', price: 5, available: true },
  
  // Meats
  { id: 'm1', name: 'Pepperoni', category: 'meats', price: 3, available: true },
  { id: 'm2', name: 'Jamón', category: 'meats', price: 3, available: true },
  { id: 'm3', name: 'Salchicha Italiana', category: 'meats', price: 3.5, available: true },
  { id: 'm4', name: 'Tocino', category: 'meats', price: 3.5, available: true },
  { id: 'm5', name: 'Pollo', category: 'meats', price: 3, available: true },
  { id: 'm6', name: 'Carne Molida', category: 'meats', price: 3.5, available: true },
  
  // Vegetables
  { id: 'v1', name: 'Champiñones', category: 'vegetables', price: 2, available: true },
  { id: 'v2', name: 'Pimientos', category: 'vegetables', price: 2, available: true },
  { id: 'v3', name: 'Cebolla', category: 'vegetables', price: 1.5, available: true },
  { id: 'v4', name: 'Aceitunas Negras', category: 'vegetables', price: 2, available: true },
  { id: 'v5', name: 'Tomate', category: 'vegetables', price: 2, available: true },
  { id: 'v6', name: 'Espinaca', category: 'vegetables', price: 2.5, available: true },
  { id: 'v7', name: 'Jalapeños', category: 'vegetables', price: 2, available: true },
  { id: 'v8', name: 'Piña', category: 'vegetables', price: 2.5, available: true },
  
  // Premium
  { id: 'p1', name: 'Trufa', category: 'premium', price: 10, available: true },
  { id: 'p2', name: 'Prosciutto', category: 'premium', price: 8, available: true },
  { id: 'p3', name: 'Salmón Ahumado', category: 'premium', price: 9, available: true },
  { id: 'p4', name: 'Caviar', category: 'premium', price: 15, available: true },
  { id: 'p5', name: 'Foie Gras', category: 'premium', price: 12, available: true },
];

export const mockPromotions: Promotion[] = [
  {
    id: 'pr1',
    name: '2x1 Martes',
    description: 'Compra una pizza y lleva otra gratis todos los martes',
    discount: 50,
    active: true,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2025-12-31'),
  },
  {
    id: 'pr2',
    name: 'Descuento Estudiante',
    description: '20% de descuento con credencial de estudiante',
    discount: 20,
    active: true,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2025-12-31'),
  },
  {
    id: 'pr3',
    name: 'Happy Hour',
    description: '30% de descuento de 2pm a 5pm',
    discount: 30,
    active: false,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2025-06-30'),
  },
];

export const mockOrders: Order[] = [
  {
    id: 'o1',
    customerId: 'c1',
    customerName: 'Juan Pérez',
    pizzas: [
      {
        id: 'p1',
        name: 'Pepperoni Clásica',
        dough: mockIngredients[0],
        sauce: mockIngredients[4],
        cheese: mockIngredients[8],
        meats: [mockIngredients[13]],
        vegetables: [],
        premium: [],
        totalPrice: 13,
      },
    ],
    total: 13,
    status: 'preparing',
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    paymentMethod: 'card',
  },
  {
    id: 'o2',
    customerId: 'c2',
    customerName: 'María García',
    pizzas: [
      {
        id: 'p2',
        name: 'Vegetariana Deluxe',
        dough: mockIngredients[1],
        sauce: mockIngredients[4],
        cheese: mockIngredients[8],
        meats: [],
        vegetables: [mockIngredients[20], mockIngredients[21], mockIngredients[22]],
        premium: [],
        totalPrice: 16.5,
      },
    ],
    total: 16.5,
    status: 'received',
    createdAt: new Date(Date.now() - 1000 * 60 * 10),
    paymentMethod: 'cash',
  },
  {
    id: 'o3',
    customerId: 'c3',
    customerName: 'Carlos López',
    pizzas: [
      {
        id: 'p3',
        name: 'Premium Trufa',
        dough: mockIngredients[2],
        sauce: mockIngredients[7],
        cheese: mockIngredients[12],
        meats: [],
        vegetables: [mockIngredients[20]],
        premium: [mockIngredients[28]],
        totalPrice: 25.5,
      },
    ],
    total: 25.5,
    status: 'ready',
    createdAt: new Date(Date.now() - 1000 * 60 * 60),
    paymentMethod: 'card',
  },
];

export const mockUsers: User[] = [
  { id: 'c1', email: 'juan@example.com', name: 'Juan Pérez', role: 'customer' },
  { id: 'c2', email: 'maria@example.com', name: 'María García', role: 'customer' },
  { id: 'a1', email: 'admin@pizzeria.com', name: 'Admin Pizzería', role: 'admin' },
  { id: 'sa1', email: 'superadmin@pizzeria.com', name: 'Super Admin', role: 'superadmin' },
];

export const generateMockSalesData = (days: number) => {
  const data = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    data.push({
      date: date.toISOString().split('T')[0],
      sales: Math.floor(Math.random() * 20) + 10,
      revenue: Math.floor(Math.random() * 500) + 200,
    });
  }
  
  return data;
};
