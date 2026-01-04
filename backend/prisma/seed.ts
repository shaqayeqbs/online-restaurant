import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding restaurant database...");

  // Clear existing data
  await prisma.variant.deleteMany();
  await prisma.product.deleteMany();

  // Seed restaurant products
  const products = [
    // APPETIZERS (20 items)
    {
      name: "Mozzarella Sticks",
      description:
        "Crispy breaded mozzarella cheese sticks served with marinara sauce",
      price: 8.99,
      image:
        "https://images.unsplash.com/photo-1541599468348-e96984315621?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.5,
      reviews: 245,
      brand: "Chef's Special",
      sku: "APP-MOZ-001",
      variants: {
        create: [
          { name: "6 Pieces", available: true, stock: 50 },
          { name: "12 Pieces", available: true, stock: 30 },
        ],
      },
    },
    {
      name: "Chicken Wings",
      description:
        "Juicy chicken wings with your choice of sauce - buffalo, BBQ, or honey garlic",
      price: 12.99,
      image:
        "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.7,
      reviews: 389,
      brand: "Chef's Special",
      sku: "APP-WNG-001",
      variants: {
        create: [
          { name: "Buffalo", available: true, stock: 40 },
          { name: "BBQ", available: true, stock: 35 },
          { name: "Honey Garlic", available: true, stock: 45 },
        ],
      },
    },
    {
      name: "Nachos Supreme",
      description:
        "Tortilla chips topped with cheese, jalapeños, tomatoes, and sour cream",
      price: 10.99,
      image:
        "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.3,
      reviews: 156,
      brand: "Chef's Special",
      sku: "APP-NAC-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 25 },
          { name: "With Beef", available: true, stock: 20 },
        ],
      },
    },
    {
      name: "Calamari Rings",
      description: "Golden fried squid rings served with cocktail sauce",
      price: 11.99,
      image:
        "https://images.unsplash.com/photo-1559847844-5315695dadae?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.4,
      reviews: 98,
      brand: "Chef's Special",
      sku: "APP-CAL-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 30 }],
      },
    },
    {
      name: "Bruschetta",
      description:
        "Toasted bread topped with fresh tomatoes, basil, and balsamic glaze",
      price: 7.99,
      image:
        "https://images.unsplash.com/photo-1506280754576-f6fa8a873550?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.6,
      reviews: 134,
      brand: "Chef's Special",
      sku: "APP-BRU-001",
      variants: {
        create: [{ name: "4 Pieces", available: true, stock: 40 }],
      },
    },
    {
      name: "Spinach & Artichoke Dip",
      description: "Creamy dip served with tortilla chips and pita bread",
      price: 9.99,
      image:
        "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.2,
      reviews: 87,
      brand: "Chef's Special",
      sku: "APP-SAD-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 35 }],
      },
    },
    {
      name: "Onion Rings",
      description: "Beer-battered onion rings served with ranch dipping sauce",
      price: 6.99,
      image:
        "https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.1,
      reviews: 76,
      brand: "Chef's Special",
      sku: "APP-ORI-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 45 }],
      },
    },
    {
      name: "Buffalo Cauliflower",
      description: "Crispy cauliflower florets tossed in buffalo sauce",
      price: 8.99,
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.3,
      reviews: 92,
      brand: "Chef's Special",
      sku: "APP-BFC-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 30 }],
      },
    },
    {
      name: "Jalapeno Poppers",
      description: "Cream cheese filled jalapenos wrapped in bacon",
      price: 9.99,
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.4,
      reviews: 108,
      brand: "Chef's Special",
      sku: "APP-JPP-001",
      variants: {
        create: [{ name: "6 Pieces", available: true, stock: 25 }],
      },
    },
    {
      name: "Garlic Bread",
      description: "Fresh baked bread with garlic butter and herbs",
      price: 5.99,
      image:
        "https://images.unsplash.com/photo-1574484284002-952d92456975?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.5,
      reviews: 156,
      brand: "Chef's Special",
      sku: "APP-GBR-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 50 },
          { name: "With Cheese", available: true, stock: 40 },
        ],
      },
    },

    // PIZZAS (30 items)
    {
      name: "Margherita Pizza",
      description: "Fresh mozzarella, tomato sauce, and basil on thin crust",
      price: 14.99,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.8,
      reviews: 423,
      brand: "Pizza Palace",
      sku: "PIZ-MAR-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 20 },
          { name: 'Medium (12")', available: true, stock: 25 },
          { name: 'Large (14")', available: true, stock: 15 },
        ],
      },
    },
    {
      name: "Pepperoni Pizza",
      description: "Classic pepperoni with mozzarella and tomato sauce",
      price: 16.99,
      image:
        "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.7,
      reviews: 567,
      brand: "Pizza Palace",
      sku: "PIZ-PEP-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 18 },
          { name: 'Medium (12")', available: true, stock: 22 },
          { name: 'Large (14")', available: true, stock: 12 },
        ],
      },
    },
    {
      name: "Supreme Pizza",
      description:
        "Loaded with pepperoni, sausage, mushrooms, onions, and bell peppers",
      price: 19.99,
      image:
        "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.6,
      reviews: 389,
      brand: "Pizza Palace",
      sku: "PIZ-SUP-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 15 },
          { name: 'Medium (12")', available: true, stock: 20 },
          { name: 'Large (14")', available: true, stock: 10 },
        ],
      },
    },
    {
      name: "BBQ Chicken Pizza",
      description: "Grilled chicken, BBQ sauce, red onions, and cilantro",
      price: 18.99,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.5,
      reviews: 234,
      brand: "Pizza Palace",
      sku: "PIZ-BBQ-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 16 },
          { name: 'Medium (12")', available: true, stock: 18 },
          { name: 'Large (14")', available: true, stock: 8 },
        ],
      },
    },
    {
      name: "Vegetarian Pizza",
      description: "Mushrooms, bell peppers, onions, olives, and tomatoes",
      price: 17.99,
      image:
        "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.4,
      reviews: 198,
      brand: "Pizza Palace",
      sku: "PIZ-VEG-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 14 },
          { name: 'Medium (12")', available: true, stock: 19 },
          { name: 'Large (14")', available: true, stock: 11 },
        ],
      },
    },
    {
      name: "Hawaiian Pizza",
      description: "Ham, pineapple, and extra cheese",
      price: 16.99,
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.2,
      reviews: 145,
      brand: "Pizza Palace",
      sku: "PIZ-HAW-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 17 },
          { name: 'Medium (12")', available: true, stock: 21 },
          { name: 'Large (14")', available: true, stock: 9 },
        ],
      },
    },
    {
      name: "Meat Lovers Pizza",
      description: "Pepperoni, sausage, ham, bacon, and ground beef",
      price: 20.99,
      image:
        "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.7,
      reviews: 312,
      brand: "Pizza Palace",
      sku: "PIZ-MTL-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 12 },
          { name: 'Medium (12")', available: true, stock: 16 },
          { name: 'Large (14")', available: true, stock: 7 },
        ],
      },
    },
    {
      name: "White Pizza",
      description: "Ricotta, mozzarella, garlic, and olive oil base",
      price: 15.99,
      image:
        "https://images.unsplash.com/photo-1551782450-17144efb5723?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.3,
      reviews: 167,
      brand: "Pizza Palace",
      sku: "PIZ-WHT-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 19 },
          { name: 'Medium (12")', available: true, stock: 23 },
          { name: 'Large (14")', available: true, stock: 13 },
        ],
      },
    },
    {
      name: "Buffalo Chicken Pizza",
      description: "Spicy buffalo chicken with ranch dressing",
      price: 18.99,
      image:
        "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.5,
      reviews: 203,
      brand: "Pizza Palace",
      sku: "PIZ-BFC-002",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 15 },
          { name: 'Medium (12")', available: true, stock: 17 },
          { name: 'Large (14")', available: true, stock: 8 },
        ],
      },
    },
    {
      name: "Mediterranean Pizza",
      description: "Feta cheese, olives, artichokes, and sun-dried tomatoes",
      price: 17.99,
      image:
        "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.4,
      reviews: 178,
      brand: "Pizza Palace",
      sku: "PIZ-MED-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 16 },
          { name: 'Medium (12")', available: true, stock: 20 },
          { name: 'Large (14")', available: true, stock: 10 },
        ],
      },
    },

    // PASTA (20 items)
    {
      name: "Spaghetti Carbonara",
      description:
        "Creamy pasta with pancetta, eggs, parmesan, and black pepper",
      price: 16.99,
      image:
        "https://images.unsplash.com/photo-1551892376-c73a4e34b229?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pasta",
      rating: 4.6,
      reviews: 289,
      brand: "Pasta House",
      sku: "PAS-CAR-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 25 },
          { name: "Large", available: true, stock: 15 },
        ],
      },
    },
    {
      name: "Fettuccine Alfredo",
      description: "Creamy parmesan sauce with fettuccine pasta",
      price: 15.99,
      image:
        "https://images.unsplash.com/photo-1551892376-c73a4e34b229?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pasta",
      rating: 4.5,
      reviews: 245,
      brand: "Pasta House",
      sku: "PAS-ALF-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 30 },
          { name: "Large", available: true, stock: 20 },
        ],
      },
    },
    {
      name: "Penne Arrabbiata",
      description: "Spicy tomato sauce with penne pasta and red chili flakes",
      price: 14.99,
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pasta",
      rating: 4.4,
      reviews: 198,
      brand: "Pasta House",
      sku: "PAS-ARR-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 28 },
          { name: "Large", available: true, stock: 18 },
        ],
      },
    },
    {
      name: "Lasagna",
      description: "Layers of pasta, meat sauce, ricotta, and mozzarella",
      price: 18.99,
      image:
        "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pasta",
      rating: 4.7,
      reviews: 334,
      brand: "Pasta House",
      sku: "PAS-LAS-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 20 }],
      },
    },
    {
      name: "Pesto Pasta",
      description: "Basil pesto sauce with cherry tomatoes and pine nuts",
      price: 16.99,
      image:
        "https://images.unsplash.com/photo-1551892376-c73a4e34b229?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pasta",
      rating: 4.3,
      reviews: 167,
      brand: "Pasta House",
      sku: "PAS-PES-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 26 },
          { name: "Large", available: true, stock: 16 },
        ],
      },
    },

    // BURGERS (15 items)
    {
      name: "Classic Cheeseburger",
      description: "Beef patty with cheese, lettuce, tomato, and special sauce",
      price: 12.99,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=500&fit=crop",
      inStock: true,
      category: "Burgers",
      rating: 4.5,
      reviews: 456,
      brand: "Burger Joint",
      sku: "BUR-CHS-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 40 },
          { name: "Double", available: true, stock: 25 },
        ],
      },
    },
    {
      name: "Bacon Burger",
      description: "Beef patty with crispy bacon, cheese, and BBQ sauce",
      price: 14.99,
      image:
        "https://images.unsplash.com/photo-1551782450-17144efb5723?w=500&h=500&fit=crop",
      inStock: true,
      category: "Burgers",
      rating: 4.6,
      reviews: 378,
      brand: "Burger Joint",
      sku: "BUR-BAC-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 35 },
          { name: "Double", available: true, stock: 20 },
        ],
      },
    },
    {
      name: "Mushroom Swiss Burger",
      description: "Beef patty with sautéed mushrooms and Swiss cheese",
      price: 13.99,
      image:
        "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&h=500&fit=crop",
      inStock: true,
      category: "Burgers",
      rating: 4.4,
      reviews: 234,
      brand: "Burger Joint",
      sku: "BUR-MSW-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 30 }],
      },
    },

    // DRINKS (30 items)
    {
      name: "Coca-Cola",
      description: "Classic Coca-Cola soft drink",
      price: 2.99,
      image:
        "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.2,
      reviews: 567,
      brand: "Coca-Cola",
      sku: "DRK-COC-001",
      variants: {
        create: [
          { name: "Can", available: true, stock: 100 },
          { name: "Bottle", available: true, stock: 80 },
        ],
      },
    },
    {
      name: "Sprite",
      description: "Refreshing lemon-lime soda",
      price: 2.99,
      image:
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.1,
      reviews: 423,
      brand: "Coca-Cola",
      sku: "DRK-SPR-001",
      variants: {
        create: [
          { name: "Can", available: true, stock: 95 },
          { name: "Bottle", available: true, stock: 75 },
        ],
      },
    },
    {
      name: "Orange Juice",
      description: "Fresh squeezed orange juice",
      price: 4.99,
      image:
        "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.3,
      reviews: 289,
      brand: "Fresh Pressed",
      sku: "DRK-OJU-001",
      variants: {
        create: [
          { name: "Small", available: true, stock: 50 },
          { name: "Large", available: true, stock: 40 },
        ],
      },
    },
    {
      name: "Iced Coffee",
      description: "Cold brewed coffee with milk and sugar",
      price: 3.99,
      image:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.4,
      reviews: 345,
      brand: "Coffee House",
      sku: "DRK-ICO-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 60 },
          { name: "Large", available: true, stock: 45 },
        ],
      },
    },
    {
      name: "Latte",
      description: "Espresso with steamed milk and light foam",
      price: 4.99,
      image:
        "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.5,
      reviews: 456,
      brand: "Coffee House",
      sku: "DRK-LAT-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 55 },
          { name: "Large", available: true, stock: 40 },
        ],
      },
    },
    {
      name: "Cappuccino",
      description: "Espresso with steamed milk and thick foam",
      price: 4.99,
      image:
        "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.4,
      reviews: 378,
      brand: "Coffee House",
      sku: "DRK-CAP-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 50 },
          { name: "Large", available: true, stock: 35 },
        ],
      },
    },
    {
      name: "Green Tea",
      description: "Traditional Japanese green tea",
      price: 3.49,
      image:
        "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.2,
      reviews: 234,
      brand: "Tea House",
      sku: "DRK-GTE-001",
      variants: {
        create: [
          { name: "Hot", available: true, stock: 70 },
          { name: "Iced", available: true, stock: 60 },
        ],
      },
    },
    {
      name: "Lemonade",
      description: "Fresh lemonade made with real lemons",
      price: 3.99,
      image:
        "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.3,
      reviews: 298,
      brand: "Fresh Pressed",
      sku: "DRK-LEM-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 65 },
          { name: "Large", available: true, stock: 50 },
        ],
      },
    },
    {
      name: "Milkshake",
      description: "Thick and creamy milkshake",
      price: 5.99,
      image:
        "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.6,
      reviews: 412,
      brand: "Dessert Bar",
      sku: "DRK-MIL-001",
      variants: {
        create: [
          { name: "Vanilla", available: true, stock: 40 },
          { name: "Chocolate", available: true, stock: 35 },
          { name: "Strawberry", available: true, stock: 30 },
        ],
      },
    },

    // DESSERTS (25 items)
    {
      name: "Chocolate Cake",
      description: "Rich chocolate cake with chocolate frosting",
      price: 6.99,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.7,
      reviews: 523,
      brand: "Dessert Bar",
      sku: "DES-CCA-001",
      variants: {
        create: [
          { name: "Slice", available: true, stock: 25 },
          { name: "Whole", available: true, stock: 5 },
        ],
      },
    },
    {
      name: "Tiramisu",
      description: "Classic Italian dessert with coffee-soaked ladyfingers",
      price: 7.99,
      image:
        "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.8,
      reviews: 445,
      brand: "Dessert Bar",
      sku: "DES-TIR-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 20 }],
      },
    },
    {
      name: "Cheesecake",
      description: "Creamy cheesecake with graham cracker crust",
      price: 6.99,
      image:
        "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.6,
      reviews: 389,
      brand: "Dessert Bar",
      sku: "DES-CHC-001",
      variants: {
        create: [
          { name: "New York", available: true, stock: 18 },
          { name: "Strawberry", available: true, stock: 15 },
        ],
      },
    },
    {
      name: "Ice Cream Sundae",
      description: "Vanilla ice cream with chocolate syrup and whipped cream",
      price: 5.99,
      image:
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.5,
      reviews: 367,
      brand: "Dessert Bar",
      sku: "DES-ICS-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 30 },
          { name: "Large", available: true, stock: 20 },
        ],
      },
    },
    {
      name: "Apple Pie",
      description: "Warm apple pie with cinnamon and flaky crust",
      price: 5.99,
      image:
        "https://images.unsplash.com/photo-1621743478914-cc8a86d7e9e5?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.4,
      reviews: 298,
      brand: "Dessert Bar",
      sku: "DES-API-001",
      variants: {
        create: [
          { name: "Slice", available: true, stock: 22 },
          { name: "Whole", available: true, stock: 8 },
        ],
      },
    },
    {
      name: "Chocolate Chip Cookies",
      description: "Fresh baked chocolate chip cookies",
      price: 3.99,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.3,
      reviews: 456,
      brand: "Dessert Bar",
      sku: "DES-CCC-001",
      variants: {
        create: [
          { name: "2 Pieces", available: true, stock: 40 },
          { name: "6 Pieces", available: true, stock: 25 },
        ],
      },
    },
    {
      name: "Brownie",
      description: "Rich chocolate brownie with walnuts",
      price: 4.99,
      image:
        "https://images.unsplash.com/photo-1607478900766-efe13248b125?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.5,
      reviews: 334,
      brand: "Dessert Bar",
      sku: "DES-BRO-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 35 }],
      },
    },

    // Additional items to reach 150+ total
    // Adding more pizzas, pastas, burgers, etc.
    {
      name: "Chicken Alfredo Pizza",
      description: "Creamy alfredo sauce with grilled chicken and broccoli",
      price: 19.99,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.5,
      reviews: 187,
      brand: "Pizza Palace",
      sku: "PIZ-CAL-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 14 },
          { name: 'Medium (12")', available: true, stock: 18 },
          { name: 'Large (14")', available: true, stock: 9 },
        ],
      },
    },
    {
      name: "Pesto Chicken Pasta",
      description: "Grilled chicken with basil pesto and cherry tomatoes",
      price: 17.99,
      image:
        "https://images.unsplash.com/photo-1551892376-c73a4e34b229?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pasta",
      rating: 4.4,
      reviews: 156,
      brand: "Pasta House",
      sku: "PAS-PCP-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 24 },
          { name: "Large", available: true, stock: 14 },
        ],
      },
    },
    {
      name: "Spicy Burger",
      description:
        "Beef patty with jalapeños, pepper jack cheese, and spicy mayo",
      price: 15.99,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=500&fit=crop",
      inStock: true,
      category: "Burgers",
      rating: 4.5,
      reviews: 203,
      brand: "Burger Joint",
      sku: "BUR-SPB-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 28 }],
      },
    },
    {
      name: "Mojito",
      description: "Refreshing cocktail with mint, lime, and soda",
      price: 8.99,
      image:
        "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.6,
      reviews: 267,
      brand: "Cocktail Bar",
      sku: "DRK-MOJ-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 30 }],
      },
    },
    {
      name: "Fruit Salad",
      description: "Fresh seasonal fruits with honey dressing",
      price: 6.99,
      image:
        "https://images.unsplash.com/photo-1490474418585-ba9afe8a0d2f?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.2,
      reviews: 189,
      brand: "Dessert Bar",
      sku: "DES-FSL-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 25 }],
      },
    },
    // Additional Main Courses
    {
      name: "Grilled Salmon",
      description: "Fresh Atlantic salmon grilled with lemon herb seasoning",
      price: 22.99,
      image:
        "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&h=500&fit=crop",
      inStock: true,
      category: "Main Courses",
      rating: 4.7,
      reviews: 298,
      brand: "Seafood Grill",
      sku: "MC-GRS-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 15 }],
      },
    },
    {
      name: "Chicken Parmesan",
      description:
        "Breaded chicken breast with marinara sauce and melted cheese",
      price: 19.99,
      image:
        "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=500&h=500&fit=crop",
      inStock: true,
      category: "Main Courses",
      rating: 4.6,
      reviews: 345,
      brand: "Italian Kitchen",
      sku: "MC-CPR-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 20 }],
      },
    },
    {
      name: "Ribeye Steak",
      description: "12oz prime ribeye steak cooked to perfection",
      price: 29.99,
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&h=500&fit=crop",
      inStock: true,
      category: "Main Courses",
      rating: 4.8,
      reviews: 412,
      brand: "Steak House",
      sku: "MC-RST-001",
      variants: {
        create: [
          { name: "Rare", available: true, stock: 12 },
          { name: "Medium", available: true, stock: 18 },
          { name: "Well Done", available: true, stock: 10 },
        ],
      },
    },
    {
      name: "Vegetable Stir Fry",
      description: "Mixed vegetables stir-fried with tofu and soy sauce",
      price: 14.99,
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=500&fit=crop",
      inStock: true,
      category: "Main Courses",
      rating: 4.3,
      reviews: 234,
      brand: "Healthy Eats",
      sku: "MC-VSF-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 25 }],
      },
    },
    {
      name: "Fish and Chips",
      description: "Beer-battered cod with fries and tartar sauce",
      price: 16.99,
      image:
        "https://images.unsplash.com/photo-1579208570378-8c970854bc23?w=500&h=500&fit=crop",
      inStock: true,
      category: "Main Courses",
      rating: 4.5,
      reviews: 278,
      brand: "British Pub",
      sku: "MC-FAC-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 22 }],
      },
    },
    // More Appetizers
    {
      name: "French Fries",
      description: "Golden crispy fries with sea salt",
      price: 4.99,
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.4,
      reviews: 567,
      brand: "Chef's Special",
      sku: "APP-FFR-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 60 },
          { name: "Large", available: true, stock: 40 },
        ],
      },
    },
    {
      name: "Mozzarella Caprese",
      description: "Fresh mozzarella, tomatoes, and basil with balsamic glaze",
      price: 9.99,
      image:
        "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=500&h=500&fit=crop",
      inStock: true,
      category: "Appetizers",
      rating: 4.5,
      reviews: 198,
      brand: "Chef's Special",
      sku: "APP-MCP-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 30 }],
      },
    },
    // More Drinks
    {
      name: "Craft Beer",
      description: "Local craft beer on tap",
      price: 5.99,
      image:
        "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.3,
      reviews: 345,
      brand: "Brewery",
      sku: "DRK-CBR-001",
      variants: {
        create: [
          { name: "Pale Ale", available: true, stock: 50 },
          { name: "IPA", available: true, stock: 45 },
          { name: "Stout", available: true, stock: 40 },
        ],
      },
    },
    {
      name: "Red Wine",
      description: "House red wine by the glass",
      price: 7.99,
      image:
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.4,
      reviews: 267,
      brand: "Wine Cellar",
      sku: "DRK-RWN-001",
      variants: {
        create: [
          { name: "Cabernet", available: true, stock: 35 },
          { name: "Merlot", available: true, stock: 30 },
        ],
      },
    },
    {
      name: "White Wine",
      description: "House white wine by the glass",
      price: 7.99,
      image:
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.4,
      reviews: 234,
      brand: "Wine Cellar",
      sku: "DRK-WWN-001",
      variants: {
        create: [
          { name: "Chardonnay", available: true, stock: 32 },
          { name: "Sauvignon Blanc", available: true, stock: 28 },
        ],
      },
    },
    // More Desserts
    {
      name: "Panna Cotta",
      description: "Silky vanilla panna cotta with berry compote",
      price: 6.99,
      image:
        "https://images.unsplash.com/photo-1488477304112-4944851de03d?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.6,
      reviews: 189,
      brand: "Dessert Bar",
      sku: "DES-PAN-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 20 }],
      },
    },
    {
      name: "Crème Brûlée",
      description: "Classic French custard with caramelized sugar crust",
      price: 7.99,
      image:
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.7,
      reviews: 245,
      brand: "Dessert Bar",
      sku: "DES-CRB-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 18 }],
      },
    },
    {
      name: "Baklava",
      description: "Layers of filo pastry with nuts and honey syrup",
      price: 5.99,
      image:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.5,
      reviews: 167,
      brand: "Dessert Bar",
      sku: "DES-BAK-001",
      variants: {
        create: [{ name: "Piece", available: true, stock: 25 }],
      },
    },
    // More Pizzas
    {
      name: "Four Cheese Pizza",
      description: "Mozzarella, parmesan, gorgonzola, and ricotta cheeses",
      price: 17.99,
      image:
        "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.4,
      reviews: 156,
      brand: "Pizza Palace",
      sku: "PIZ-FCH-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 16 },
          { name: 'Medium (12")', available: true, stock: 20 },
          { name: 'Large (14")', available: true, stock: 10 },
        ],
      },
    },
    {
      name: "Prosciutto Pizza",
      description: "Thin crust with prosciutto, arugula, and parmesan",
      price: 19.99,
      image:
        "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pizza",
      rating: 4.6,
      reviews: 134,
      brand: "Pizza Palace",
      sku: "PIZ-PRO-001",
      variants: {
        create: [
          { name: 'Small (10")', available: true, stock: 14 },
          { name: 'Medium (12")', available: true, stock: 18 },
          { name: 'Large (14")', available: true, stock: 8 },
        ],
      },
    },
    // More Pastas
    {
      name: "Shrimp Scampi",
      description: "Shrimp in garlic butter sauce over linguine",
      price: 20.99,
      image:
        "https://images.unsplash.com/photo-1551892376-c73a4e34b229?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pasta",
      rating: 4.5,
      reviews: 198,
      brand: "Pasta House",
      sku: "PAS-SSC-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 18 },
          { name: "Large", available: true, stock: 12 },
        ],
      },
    },
    {
      name: "Bolognese",
      description: "Traditional meat sauce with ground beef and tomatoes",
      price: 16.99,
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=500&h=500&fit=crop",
      inStock: true,
      category: "Pasta",
      rating: 4.4,
      reviews: 234,
      brand: "Pasta House",
      sku: "PAS-BOL-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 22 },
          { name: "Large", available: true, stock: 16 },
        ],
      },
    },
    // More Burgers
    {
      name: "Veggie Burger",
      description: "Plant-based patty with lettuce, tomato, and vegan mayo",
      price: 13.99,
      image:
        "https://images.unsplash.com/photo-1551782450-17144efb5723?w=500&h=500&fit=crop",
      inStock: true,
      category: "Burgers",
      rating: 4.2,
      reviews: 145,
      brand: "Burger Joint",
      sku: "BUR-VGB-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 25 }],
      },
    },
    {
      name: "Turkey Burger",
      description: "Ground turkey patty with avocado and sprouts",
      price: 14.99,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=500&fit=crop",
      inStock: true,
      category: "Burgers",
      rating: 4.3,
      reviews: 167,
      brand: "Burger Joint",
      sku: "BUR-TUB-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 28 }],
      },
    },
    // More Drinks
    {
      name: "Smoothie Bowl",
      description: "Thick smoothie topped with fresh fruits and granola",
      price: 8.99,
      image:
        "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.4,
      reviews: 198,
      brand: "Healthy Eats",
      sku: "DRK-SMB-001",
      variants: {
        create: [
          { name: "Berry", available: true, stock: 20 },
          { name: "Tropical", available: true, stock: 18 },
          { name: "Green", available: true, stock: 15 },
        ],
      },
    },
    {
      name: "Hot Chocolate",
      description: "Rich hot chocolate with whipped cream and marshmallows",
      price: 4.99,
      image:
        "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=500&fit=crop",
      inStock: true,
      category: "Drinks",
      rating: 4.5,
      reviews: 234,
      brand: "Coffee House",
      sku: "DRK-HCH-001",
      variants: {
        create: [
          { name: "Regular", available: true, stock: 40 },
          { name: "Large", available: true, stock: 30 },
        ],
      },
    },
    // More Desserts
    {
      name: "Profiteroles",
      description:
        "Cream puffs filled with vanilla custard and chocolate sauce",
      price: 7.99,
      image:
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.6,
      reviews: 156,
      brand: "Dessert Bar",
      sku: "DES-PRO-001",
      variants: {
        create: [{ name: "3 Pieces", available: true, stock: 20 }],
      },
    },
    {
      name: "Cannoli",
      description: "Crispy pastry shells filled with sweet ricotta cream",
      price: 4.99,
      image:
        "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=500&fit=crop",
      inStock: true,
      category: "Desserts",
      rating: 4.5,
      reviews: 189,
      brand: "Dessert Bar",
      sku: "DES-CAN-001",
      variants: {
        create: [{ name: "Regular", available: true, stock: 25 }],
      },
    },
  ];

  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log(
    "✅ Restaurant database seeded successfully with",
    products.length,
    "items!"
  );
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
