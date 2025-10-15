const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const connectDB = require('../config/database');

dotenv.config();

const products = [
  {
    name: "Modern Leather Sofa",
    category: "Furniture",
    price: 899,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop",
    description: "Comfortable modern leather sofa with sleek design"
  },
  {
    name: "Classic Fabric Couch",
    category: "Furniture",
    price: 749,
    image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&h=400&fit=crop",
    description: "Classic design fabric couch perfect for living rooms"
  },
  {
    name: "Minimalist Sectional",
    category: "Furniture",
    price: 1299,
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=400&fit=crop",
    description: "Spacious minimalist sectional with modular design"
  },
  {
    name: "Velvet Armchair",
    category: "Furniture",
    price: 449,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop",
    description: "Luxurious velvet armchair in rich colors"
  },
  {
    name: "Scandinavian Loveseat",
    category: "Furniture",
    price: 599,
    image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=400&h=400&fit=crop",
    description: "Scandinavian style loveseat with wooden legs"
  },
  {
    name: "Industrial Coffee Table",
    category: "Furniture",
    price: 299,
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&h=400&fit=crop",
    description: "Industrial style coffee table with metal frame"
  },
  {
    name: "Wooden Dining Chair",
    category: "Furniture",
    price: 179,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=400&fit=crop",
    description: "Solid wood dining chair with comfortable seat"
  },
  {
    name: "Rattan Accent Chair",
    category: "Furniture",
    price: 349,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    description: "Natural rattan accent chair for bohemian decor"
  },
  {
    name: "Luxury Chaise Lounge",
    category: "Furniture",
    price: 899,
    image: "https://images.unsplash.com/photo-1519961655-6f00b26e4eb2?w=400&h=400&fit=crop",
    description: "Elegant chaise lounge for relaxation"
  },
  {
    name: "Modern Ottoman",
    category: "Furniture",
    price: 199,
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop",
    description: "Versatile modern ottoman with storage"
  },
  {
    name: "Tufted Sofa Bed",
    category: "Furniture",
    price: 799,
    image: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=400&h=400&fit=crop",
    description: "Convertible tufted sofa bed"
  },
  {
    name: "Mid-Century Side Table",
    category: "Furniture",
    price: 249,
    image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=400&h=400&fit=crop",
    description: "Mid-century modern side table"
  },
  {
    name: "Dining Table Set",
    category: "Furniture",
    price: 1599,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=400&fit=crop",
    description: "Complete dining table set with 6 chairs"
  },
  {
    name: "Bookshelf Unit",
    category: "Furniture",
    price: 399,
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&h=400&fit=crop",
    description: "Modern bookshelf unit with multiple shelves"
  },
  {
    name: "TV Stand",
    category: "Furniture",
    price: 349,
    image: "https://images.unsplash.com/photo-1581428982868-e410dd047a90?w=400&h=400&fit=crop",
    description: "Sleek TV stand with storage compartments"
  },
  {
    name: "Office Desk",
    category: "Furniture",
    price: 499,
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=400&fit=crop",
    description: "Spacious office desk with drawers"
  },
  {
    name: "Ergonomic Office Chair",
    category: "Furniture",
    price: 299,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=400&fit=crop",
    description: "Comfortable ergonomic office chair"
  },
  {
    name: "Bar Stool Set",
    category: "Furniture",
    price: 279,
    image: "https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=400&h=400&fit=crop",
    description: "Modern bar stool set of 2"
  },
  {
    name: "Console Table",
    category: "Furniture",
    price: 329,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=400&fit=crop",
    description: "Elegant console table for entryway"
  },
  {
    name: "Bed Frame Queen",
    category: "Furniture",
    price: 699,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=400&fit=crop",
    description: "Sturdy queen size bed frame"
  },
  // {
  //   name: "Nightstand Pair",
  //   category: "Furniture",
  //   price: 299,
  //   image: "https://www.istockphoto.com/photo/wooden-chest-of-drawers-isolated-on-white-background-gm885030126-245963970?utm_source=unsplash&utm_medium=affiliate&utm_campaign=srp_photos_top&utm_content=https%3A%2F%2Funsplash.com%2Fs%2Fphotos%2Fnight-stand-pais&utm_term=night+stand+pais%3A%3Apost-download-affiliates-grid%3Acontrol",
  //   description: "Matching nightstand pair with drawers"
  // },
  {
    name: "Dresser Cabinet",
    category: "Furniture",
    price: 549,
    image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&h=400&fit=crop",
    description: "Large dresser cabinet with mirror"
  },
  {
    name: "Kids Study Desk",
    category: "Furniture",
    price: 249,
    image: "https://images.unsplash.com/photo-1595526051245-4506e0005bd0?w=400&h=400&fit=crop",
    description: "Colorful kids study desk with storage"
  },
  {
    name: "Gaming Chair",
    category: "Furniture",
    price: 399,
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop",
    description: "Racing style gaming chair with lumbar support"
  },
  {
    name: "Outdoor Patio Set",
    category: "Furniture",
    price: 899,
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=400&h=400&fit=crop",
    description: "Weather-resistant outdoor patio furniture set"
  },
  {
    name: "Garden Bench",
    category: "Furniture",
    price: 199,
    image: "https://images.unsplash.com/photo-1617104678098-de229db51175?w=400&h=400&fit=crop",
    description: "Wooden garden bench for outdoor use"
  },
  {
    name: "Shoe Storage Cabinet",
    category: "Furniture",
    price: 179,
    image: "https://images.unsplash.com/photo-1595428773977-bb45e9e6a069?w=400&h=400&fit=crop",
    description: "Space-saving shoe storage cabinet"
  },
  {
    name: "Wardrobe Closet",
    category: "Furniture",
    price: 799,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=400&fit=crop",
    description: "Large wardrobe closet with hanging space"
  },
  {
    name: "Bean Bag Chair",
    category: "Furniture",
    price: 129,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    description: "Comfortable bean bag chair for lounging"
  },
  {
    name: "Rocking Chair",
    category: "Furniture",
    price: 349,
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop",
    description: "Classic rocking chair with cushion"
  },
  {
    name: "Storage Bench",
    category: "Furniture",
    price: 229,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=400&fit=crop",
    description: "Multi-purpose storage bench"
  },
  {
    name: "Magazine Rack",
    category: "Furniture",
    price: 79,
    image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&h=400&fit=crop",
    description: "Stylish magazine rack for organization"
  },
  // {
  //   name: "Wine Cabinet",
  //   category: "Furniture",
  //   price: 449,
  //   image: "https://unsplash.com/photos/wine-bottles-on-rack-CPMZguYURMw",
  //   description: "Elegant wine storage cabinet"
  // },
  {
    name: "Kitchen Island Cart",
    category: "Furniture",
    price: 399,
    image: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400&h=400&fit=crop",
    description: "Mobile kitchen island cart with storage"
  },
  {
    name: "Coat Rack Stand",
    category: "Furniture",
    price: 89,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=400&fit=crop",
    description: "Freestanding coat rack with hooks"
  },
  {
    name: "Mirror Cabinet",
    category: "Furniture",
    price: 279,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=400&fit=crop",
    description: "Bathroom mirror cabinet with storage"
  },
  {
    name: "Floating Shelf Set",
    category: "Furniture",
    price: 119,
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&h=400&fit=crop",
    description: "Modern floating wall shelf set"
  },
  {
    name: "Corner Desk",
    category: "Furniture",
    price: 349,
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=400&fit=crop",
    description: "Space-saving corner desk"
  },
  {
    name: "Murphy Bed",
    category: "Furniture",
    price: 1299,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=400&fit=crop",
    description: "Wall-mounted Murphy bed for small spaces"
  },
  {
    name: "Meditation Chair",
    category: "Furniture",
    price: 179,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop",
    description: "Ergonomic meditation chair"
  },
  {
    name: "Piano Bench",
    category: "Furniture",
    price: 149,
    image: "https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=400&h=400&fit=crop",
    description: "Adjustable piano bench with storage"
  },
  {
    name: "Futon Sofa Bed",
    category: "Furniture",
    price: 499,
    image: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=400&h=400&fit=crop",
    description: "Convertible futon sofa bed"
  },
  {
    name: "Ladder Shelf",
    category: "Furniture",
    price: 159,
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&h=400&fit=crop",
    description: "Leaning ladder shelf for books and decor"
  },
  {
    name: "Vanity Table",
    category: "Furniture",
    price: 399,
    image: "https://images.unsplash.com/photo-1616627988886-e060a1717b3d?w=400&h=400&fit=crop",
    description: "Vanity table with mirror and drawers"
  },
  {
    name: "Pet Bed Furniture",
    category: "Furniture",
    price: 149,
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=400&fit=crop",
    description: "Stylish pet bed that doubles as furniture"
  },
  {
    name: "Folding Table",
    category: "Furniture",
    price: 129,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=400&fit=crop",
    description: "Portable folding table for events"
  },
  {
    name: "Credenza Cabinet",
    category: "Furniture",
    price: 699,
    image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&h=400&fit=crop",
    description: "Mid-century modern credenza cabinet"
  },
  {
    name: "Accent Cabinet",
    category: "Furniture",
    price: 449,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=400&fit=crop",
    description: "Decorative accent cabinet with glass doors"
  },
  {
    name: "Entryway Bench",
    category: "Furniture",
    price: 199,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=400&fit=crop",
    description: "Entryway bench with shoe storage"
  },
  {
    name: "Barstool with Back",
    category: "Furniture",
    price: 159,
    image: "https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=400&h=400&fit=crop",
    description: "Comfortable barstool with backrest"
  }
];

const seedProducts = async () => {
  try {
    await connectDB();
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert new products
    const createdProducts = await Product.insertMany(products);
    console.log(`${createdProducts.length} products seeded successfully!`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();