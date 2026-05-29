/**
 * GREENLAND Supermarket - Market-based Grocery Products
 * Real products with market prices, categories, and units
 */

export const groceryProducts = [
  // Vegetables
  {
    id: 1,
    name: 'Tomato',
    category: 'Vegetables',
    price: 40,
    unit: 'kg',
    stock: 50,
    image: '🍅'
  },
  {
    id: 2,
    name: 'Onion',
    category: 'Vegetables',
    price: 35,
    unit: 'kg',
    stock: 60,
    image: '🧅'
  },
  {
    id: 3,
    name: 'Potato',
    category: 'Vegetables',
    price: 30,
    unit: 'kg',
    stock: 75,
    image: '🥔'
  },
  {
    id: 4,
    name: 'Carrot',
    category: 'Vegetables',
    price: 60,
    unit: 'kg',
    stock: 40,
    image: '🥕'
  },
  {
    id: 5,
    name: 'Cabbage',
    category: 'Vegetables',
    price: 45,
    unit: 'kg',
    stock: 35,
    image: '🥬'
  },
  {
    id: 6,
    name: 'Green Chilli',
    category: 'Vegetables',
    price: 80,
    unit: 'kg',
    stock: 25,
    image: '🌶️'
  },

  // Fruits
  {
    id: 7,
    name: 'Banana',
    category: 'Fruits',
    price: 50,
    unit: 'dozen',
    stock: 45,
    image: '🍌'
  },
  {
    id: 8,
    name: 'Apple',
    category: 'Fruits',
    price: 180,
    unit: 'kg',
    stock: 30,
    image: '🍎'
  },
  {
    id: 9,
    name: 'Orange',
    category: 'Fruits',
    price: 70,
    unit: 'kg',
    stock: 35,
    image: '🍊'
  },
  {
    id: 10,
    name: 'Mango',
    category: 'Fruits',
    price: 120,
    unit: 'kg',
    stock: 28,
    image: '🥭'
  },

  // Dairy & Eggs
  {
    id: 11,
    name: 'Milk',
    category: 'Dairy & Eggs',
    price: 32,
    unit: 'litre',
    stock: 100,
    image: '🥛'
  },
  {
    id: 12,
    name: 'Eggs',
    category: 'Dairy & Eggs',
    price: 72,
    unit: 'dozen',
    stock: 50,
    image: '🥚'
  },
  {
    id: 13,
    name: 'Yogurt',
    category: 'Dairy & Eggs',
    price: 45,
    unit: 'packet',
    stock: 40,
    image: '🍶'
  },
  {
    id: 14,
    name: 'Butter',
    category: 'Dairy & Eggs',
    price: 450,
    unit: '500g',
    stock: 25,
    image: '🧈'
  },

  // Bakery & Bread
  {
    id: 15,
    name: 'Bread',
    category: 'Bakery',
    price: 40,
    unit: 'packet',
    stock: 60,
    image: '🍞'
  },
  {
    id: 16,
    name: 'Biscuit',
    category: 'Bakery',
    price: 20,
    unit: 'packet',
    stock: 80,
    image: '🍪'
  },

  // Meat & Protein
  {
    id: 17,
    name: 'Chicken',
    category: 'Meat',
    price: 240,
    unit: 'kg',
    stock: 35,
    image: '🍗'
  },
  {
    id: 18,
    name: 'Fish',
    category: 'Meat',
    price: 280,
    unit: 'kg',
    stock: 25,
    image: '🐟'
  },

  // Groceries & Pantry
  {
    id: 19,
    name: 'Rice',
    category: 'Groceries',
    price: 65,
    unit: 'kg',
    stock: 70,
    image: '🌾'
  },
  {
    id: 20,
    name: 'Sugar',
    category: 'Groceries',
    price: 44,
    unit: 'kg',
    stock: 55,
    image: '🍯'
  },
  {
    id: 21,
    name: 'Salt',
    category: 'Groceries',
    price: 25,
    unit: 'kg',
    stock: 40,
    image: '🧂'
  },
  {
    id: 22,
    name: 'Tea Powder',
    category: 'Groceries',
    price: 120,
    unit: 'packet',
    stock: 30,
    image: '☕'
  },
  {
    id: 23,
    name: 'Sunflower Oil',
    category: 'Groceries',
    price: 145,
    unit: 'litre',
    stock: 45,
    image: '🌻'
  },

  // Household Items
  {
    id: 24,
    name: 'Soap',
    category: 'Household',
    price: 38,
    unit: 'piece',
    stock: 100,
    image: '🧼'
  },
  {
    id: 25,
    name: 'Shampoo',
    category: 'Household',
    price: 99,
    unit: 'bottle',
    stock: 50,
    image: '🧴'
  },
  {
    id: 26,
    name: 'Detergent',
    category: 'Household',
    price: 110,
    unit: 'packet',
    stock: 60,
    image: '🧽'
  }
];

export const getCategories = (products) => {
  return ['All', ...new Set(products.map(p => p.category).filter(Boolean))];
};

export const getProductsByCategory = (products, category) => {
  if (category === 'All') return products;
  return products.filter(p => p.category === category);
};

export const searchProducts = (products, searchTerm) => {
  if (!searchTerm.trim()) return products;
  return products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
};
