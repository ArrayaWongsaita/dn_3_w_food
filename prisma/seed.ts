import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set. Copy .env.example to .env.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl }),
});

const categories = [
  { id: "seed-cat-mains", name: "อาหารจานหลัก", sortOrder: 1 },
  { id: "seed-cat-appetizers", name: "อาหารเรียกน้ำย่อย", sortOrder: 2 },
  { id: "seed-cat-drinks", name: "เครื่องดื่ม", sortOrder: 3 },
];

const menuItems = [
  {
    id: "seed-pad-thai",
    name: "ผัดไทยกุ้งสด",
    description: "เส้นจันทน์ผัดซอสมะขามกับกุ้งสด",
    priceSatang: 8000,
    isAvailable: true,
    categoryId: "seed-cat-mains",
  },
  {
    id: "seed-crab-fried-rice",
    name: "ข้าวผัดปู",
    description: "ข้าวผัดเม็ดสวยกับเนื้อปู",
    priceSatang: 12050,
    isAvailable: true,
    categoryId: "seed-cat-mains",
  },
  {
    id: "seed-green-curry",
    name: "แกงเขียวหวานไก่",
    description: null,
    priceSatang: 9500,
    isAvailable: true,
    categoryId: "seed-cat-mains",
  },
  {
    id: "seed-spring-rolls",
    name: "ปอเปี๊ยะทอด",
    description: "ปอเปี๊ยะไส้ผักทอดกรอบ",
    priceSatang: 6500,
    isAvailable: true,
    categoryId: "seed-cat-appetizers",
  },
  {
    id: "seed-fish-sauce-wings",
    name: "ปีกไก่ทอดน้ำปลา",
    description: "ปีกไก่หมักน้ำปลาทอดกรอบ",
    priceSatang: 7500,
    isAvailable: false,
    categoryId: "seed-cat-appetizers",
  },
  {
    id: "seed-som-tam",
    name: "ส้มตำไทย",
    description: null,
    priceSatang: 6000,
    isAvailable: true,
    categoryId: "seed-cat-appetizers",
  },
  {
    id: "seed-honey-lemon-tea",
    name: "ชาน้ำผึ้งมะนาว",
    description: "ชาดำเย็นผสมน้ำผึ้งและมะนาว",
    priceSatang: 4500,
    isAvailable: true,
    categoryId: "seed-cat-drinks",
  },
  {
    id: "seed-traditional-coffee",
    name: "กาแฟโบราณ",
    description: "กาแฟไทยคั่วเข้มใส่นมข้น",
    priceSatang: 3500,
    isAvailable: true,
    categoryId: "seed-cat-drinks",
  },
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { id: category.id },
      update: category,
      create: category,
    });
  }
  for (const item of menuItems) {
    await prisma.menuItem.upsert({
      where: { id: item.id },
      update: item,
      create: item,
    });
  }
  console.log(
    `Seeded ${categories.length} Categories and ${menuItems.length} Menu Items.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
