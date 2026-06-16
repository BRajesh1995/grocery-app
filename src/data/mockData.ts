import { Category, Product } from "../types";

export interface CategoryInfo {
  id: Category;
  name: string;
  image: string;
  bgColor: string; // Tailwind background color class
  borderColor: string; // Tailwind border color class
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: Category.FRUITS_VEGETABLES,
    name: "Fresh Fruits & Vegetables",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80",
    bgColor: "bg-green-50",
    borderColor: "border-green-200"
  },
  {
    id: Category.OIL_GHEE,
    name: "Cooking Oil & Ghee",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&auto=format&fit=crop&q=80",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200"
  },
  {
    id: Category.MEAT_FISH,
    name: "Meat & Fish",
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=200&auto=format&fit=crop&q=80",
    bgColor: "bg-red-50",
    borderColor: "border-red-200"
  },
  {
    id: Category.BAKERY_SNACKS,
    name: "Bakery & Snacks",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&auto=format&fit=crop&q=80",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200"
  },
  {
    id: Category.DAIRY_EGGS,
    name: "Dairy & Eggs",
    image: "https://images.unsplash.com/photo-1529103030531-1580f35e0927?w=500&auto=format&fit=crop&q=80",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200"
  },
  {
    id: Category.BEVERAGES,
    name: "Beverages",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200&auto=format&fit=crop&q=80",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200"
  }
];

export const PRODUCTS: Product[] = [
  // Fruits & Vegetables
  {
    id: "fv-1",
    name: "Organic Bananas",
    description: "Organic bananas grown without any synthetic chemical fertilizers or pesticides. Rich in potassium, Vitamin B6, and prebiotic fiber, these sweet bananas are the perfect snack for on-the-go or as an addition to your breakfast smoothie.",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&auto=format&fit=crop&q=80",
    category: Category.FRUITS_VEGETABLES,
    unit: "7pcs, Price",
    nutrition: "100g (89 kcal)",
    rating: 4.8,
    reviewsCount: 34
  },
  {
    id: "fv-2",
    name: "Red Apples",
    description: "Crisp, sweet, and juicy red apples sourced from local organic orchards. Perfect for snacking, baking, or slicing into fresh green salads. High in fiber and Vitamin C.",
    price: 3.49,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&auto=format&fit=crop&q=80",
    category: Category.FRUITS_VEGETABLES,
    unit: "1kg, Price",
    nutrition: "100g (52 kcal)",
    rating: 4.5,
    reviewsCount: 22
  },
  {
    id: "fv-3",
    name: "Bell Pepper Red",
    description: "Vibrant and sweet organic red bell peppers. Excellent source of vitamins A and C, ideal for fajitas, salads, stir-fries, or stuffing.",
    price: 2.99,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=500&auto=format&fit=crop&q=80",
    category: Category.FRUITS_VEGETABLES,
    unit: "500g, Price",
    nutrition: "100g (31 kcal)",
    rating: 4.7,
    reviewsCount: 15
  },
  {
    id: "fv-4",
    name: "Ginger",
    description: "Fresh, aromatic ginger root. Adds a warm, spicy bite to teas, stir-fries, and baked goods. Known for its antioxidant and anti-inflammatory properties.",
    price: 1.99,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80",
    category: Category.FRUITS_VEGETABLES,
    unit: "250g, Price",
    nutrition: "100g (80 kcal)",
    rating: 4.6,
    reviewsCount: 8
  },

  // Oils & Ghee
  {
    id: "og-1",
    name: "Organic Sunflower Oil",
    description: "100% pure cold-pressed sunflower oil. Light, versatile, and neutral in flavor. Perfect for daily high-heat cooking, baking, and salad dressings.",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&auto=format&fit=crop&q=80",
    category: Category.OIL_GHEE,
    unit: "1L, Price",
    nutrition: "1tbsp (120 kcal)",
    rating: 4.4,
    reviewsCount: 19
  },
  {
    id: "og-2",
    name: "Extra Virgin Olive Oil",
    description: "Premium cold-extracted extra virgin olive oil. Robust, fruity flavor with a light peppery finish. Ideal for drizzling over pasta, salads, or dipping bread.",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&auto=format&fit=crop&q=80",
    category: Category.OIL_GHEE,
    unit: "750ml, Price",
    nutrition: "1tbsp (119 kcal)",
    rating: 4.9,
    reviewsCount: 45
  },

  // Meat & Fish
  {
    id: "mf-1",
    name: "Beef Bone In",
    description: "Premium grade grass-fed beef bone-in cut. Perfect for rich stews, slow cooking, or making highly nutritious, collagen-packed bone broth.",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80",
    category: Category.MEAT_FISH,
    unit: "1kg, Price",
    nutrition: "100g (250 kcal)",
    rating: 4.7,
    reviewsCount: 29
  },
  {
    id: "mf-2",
    name: "Chicken Breast",
    description: "Lean, boneless, and skinless chicken breasts. High-quality protein source, tender and delicious. Perfect for grilling, roasting, or poaching.",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&auto=format&fit=crop&q=80",
    category: Category.MEAT_FISH,
    unit: "500g, Price",
    nutrition: "100g (165 kcal)",
    rating: 4.6,
    reviewsCount: 52
  },
  {
    id: "mf-3",
    name: "Salmon Fillet",
    description: "Fresh wild-caught Atlantic salmon fillet. Rich in Omega-3 fatty acids, tender, and flavorful. Excellent choice for pan-searing, baking, or grilling.",
    price: 22.99,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&auto=format&fit=crop&q=80",
    category: Category.MEAT_FISH,
    unit: "400g, Price",
    nutrition: "100g (208 kcal)",
    rating: 4.9,
    reviewsCount: 61
  },

  // Bakery & Snacks
  {
    id: "bs-1",
    name: "Egg Noodles",
    description: "Authentic, quick-cooking dry egg noodles. Soft, springy texture, perfect for stir-fries, soups, and noodle bowls.",
    price: 3.29,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=80",
    category: Category.BAKERY_SNACKS,
    unit: "400g, Price",
    nutrition: "100g (380 kcal)",
    rating: 4.3,
    reviewsCount: 14
  },
  {
    id: "bs-2",
    name: "Potato Chips Salted",
    description: "Classic thin-cut potato chips, lightly seasoned with sea salt. Crispy, satisfying crunch. Perfect party snack or lunchtime side.",
    price: 2.49,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&auto=format&fit=crop&q=80",
    category: Category.BAKERY_SNACKS,
    unit: "150g, Price",
    nutrition: "100g (536 kcal)",
    rating: 4.2,
    reviewsCount: 40
  },

  // Dairy & Eggs
  {
    id: "de-1",
    name: "Organic White Eggs",
    description: "Fresh organic eggs from free-range hens fed a wholesome vegetarian diet. Packed with high-quality protein and essential nutrients.",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500&auto=format&fit=crop&q=80",
    category: Category.DAIRY_EGGS,
    unit: "12pcs, Price",
    nutrition: "1 egg (70 kcal)",
    rating: 4.8,
    reviewsCount: 78
  },
  {
    id: "de-2",
    name: "Whole Pasteurised Milk",
    description: "Creamy, vitamin D-fortified whole milk from local dairy farms. Pasteurized and homogenized for freshness and quality.",
    price: 2.19,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=80",
    category: Category.DAIRY_EGGS,
    unit: "1L, Price",
    nutrition: "250ml (150 kcal)",
    rating: 4.7,
    reviewsCount: 92
  },
  {
    id: "de-3",
    name: "Cheddar Cheese Block",
    description: "Rich, mildly sharp cheddar cheese. Grates and melts beautifully, making it perfect for sandwiches, macaroni, or snack boards.",
    price: 5.49,
    image: "https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=500&auto=format&fit=crop&q=80",
    category: Category.DAIRY_EGGS,
    unit: "250g, Price",
    nutrition: "100g (402 kcal)",
    rating: 4.5,
    reviewsCount: 23
  },

  // Beverages
  {
    id: "bv-1",
    name: "Diet Coke Can",
    description: "No sugar, no calories. The classic, crisp, refreshing taste of Diet Coke. Serve ice cold.",
    price: 1.99,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500&auto=format&fit=crop&q=80",
    category: Category.BEVERAGES,
    unit: "355ml, Price",
    nutrition: "355ml (0 kcal)",
    rating: 4.6,
    reviewsCount: 112
  },
  {
    id: "bv-2",
    name: "Sprite Can",
    description: "Crisp, clean, lemon-lime flavored soda. 100% natural flavors, caffeine-free. Refreshing thirst quencher.",
    price: 1.99,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=80",
    category: Category.BEVERAGES,
    unit: "355ml, Price",
    nutrition: "355ml (140 kcal)",
    rating: 4.4,
    reviewsCount: 88
  },
  {
    id: "bv-3",
    name: "Coca Cola Can",
    description: "The original cola taste, refreshing and delicious since 1886. Best enjoyed chilled with friends.",
    price: 1.99,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=80",
    category: Category.BEVERAGES,
    unit: "355ml, Price",
    nutrition: "355ml (140 kcal)",
    rating: 4.7,
    reviewsCount: 145
  },
  {
    id: "bv-4",
    name: "Fresh Apple Juice",
    description: "100% pure pressed apple juice from concentrate. No added sugars, rich in Vitamin C, sweet and crisp.",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&auto=format&fit=crop&q=80",
    category: Category.BEVERAGES,
    unit: "2L, Price",
    nutrition: "250ml (110 kcal)",
    rating: 4.8,
    reviewsCount: 37
  },
  {
    id: "bv-5",
    name: "Fresh Orange Juice",
    description: "Freshly squeezed, smooth orange juice with no pulp. High in Vitamin C and potassium, a classic breakfast companion.",
    price: 4.49,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=500&auto=format&fit=crop&q=80",
    category: Category.BEVERAGES,
    unit: "2L, Price",
    nutrition: "250ml (112 kcal)",
    rating: 4.9,
    reviewsCount: 50
  }
];
