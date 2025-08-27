import { db } from '../src/lib/db';
import { products } from '../src/lib/db/schema';

const nikeProducts = [
  {
    name: "Nike Air Max 270",
    description: "The Nike Air Max 270 delivers visible cushioning under every step with the largest Max Air unit to date.",
    price: "150.00",
    imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/air-max-270-mens-shoes-KkLcGR.png",
    category: "Shoes",
    brand: "Nike",
    stock: 25
  },
  {
    name: "Nike Air Force 1 '07",
    description: "The radiance lives on in the Nike Air Force 1 '07, the basketball icon that puts a fresh spin on what you know best.",
    price: "110.00",
    imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b7d9211c-26e7-431a-ac24-b0540fb3c00f/air-force-1-07-mens-shoes-jBrhbr.png",
    category: "Shoes",
    brand: "Nike",
    stock: 30
  },
  {
    name: "Nike Dri-FIT Training T-Shirt",
    description: "The Nike Dri-FIT Training T-Shirt delivers a soft feel, sweat-wicking performance and great range of motion.",
    price: "35.00",
    imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/16a0a1f3-3d9f-4f4d-9f4a-0b7b7b7b7b7b/dri-fit-training-mens-t-shirt.png",
    category: "Apparel",
    brand: "Nike",
    stock: 50
  },
  {
    name: "Nike React Infinity Run Flyknit 3",
    description: "A comfortable, reliable ride that's designed to help keep you running. More foam and improved upper details provide a secure and cushioned feel.",
    price: "160.00",
    imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/5e7d7b5a-1d1a-4b5a-9b5a-1d1a4b5a9b5a/react-infinity-run-flyknit-3-mens-road-running-shoes.png",
    category: "Shoes",
    brand: "Nike",
    stock: 20
  },
  {
    name: "Nike Sportswear Club Fleece Hoodie",
    description: "The Nike Sportswear Club Fleece Hoodie features a classic fit and soft fleece fabric for everyday comfort.",
    price: "60.00",
    imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/6b6b6b6b-6b6b-6b6b-6b6b-6b6b6b6b6b6b/sportswear-club-fleece-mens-hoodie.png",
    category: "Apparel",
    brand: "Nike",
    stock: 35
  },
  {
    name: "Nike Air Jordan 1 Mid",
    description: "Inspired by the original AJ1, this mid-top edition maintains the iconic look you love while choice colors and crisp leather give it a distinct identity.",
    price: "115.00",
    imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/f4d4d4d4-f4d4-f4d4-f4d4-f4d4f4d4f4d4/air-jordan-1-mid-mens-shoes.png",
    category: "Shoes",
    brand: "Nike",
    stock: 15
  }
];

async function seed() {
  try {
    console.log('🌱 Seeding database with Nike products...');
    
    // Insert products
    await db.insert(products).values(nikeProducts);
    
    console.log('✅ Database seeded successfully!');
    console.log(`📦 Added ${nikeProducts.length} Nike products`);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seed();
