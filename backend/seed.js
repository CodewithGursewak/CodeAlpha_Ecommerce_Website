require("dotenv").config();
const connectDB = require("./config/db");
const Product = require("./models/Product");

// DHYAN: yahan field ke naam (name, price, image...) aapke models/Product.js se match hone chahiye
const products = [
  { name: "Grid notebook",      category: "Paper",    price: 14, stock: 24, image: "images/notebook.jpg",     description: "A5, 120 pages of dotted-grid paper." },
  { name: "Sticky note set",    category: "Paper",    price: 6,  stock: 60, image: "images/sticky-notes.jpg", description: "Six pastel pads, 50 sheets each." },
  { name: "Weekly planner",     category: "Paper",    price: 18, stock: 18, image: "images/planner.jpg",      description: "Undated weekly spreads with a goals column." },
  { name: "Gel pen trio",       category: "Writing",  price: 9,  stock: 40, image: "images/gel-pens.jpg",     description: "Three 0.38 mm gel pens." },
  { name: "Brass fountain pen", category: "Writing",  price: 42, stock: 6,  image: "images/fountain-pen.jpg", description: "Solid brass body with a steel nib." },
  { name: "Pencil case",        category: "Organize", price: 16, stock: 30, image: "images/pencil-case.jpg",  description: "Water-resistant canvas with a wide opening." },
  { name: "Desk lamp",          category: "Lighting", price: 58, stock: 14, image: "images/desk-lamp.jpg",    description: "Dimmable LED with a weighted base." },
  { name: "Clip light",         category: "Lighting", price: 24, stock: 35, image: "images/clip-light.jpg",   description: "Clamps to a shelf or monitor, USB-C charging." },
  { name: "Desk mat",           category: "Organize", price: 32, stock: 22, image: "images/desk-mat.jpg",     description: "80 x 40 cm felt desk mat." },
  { name: "Cable tidy",         category: "Organize", price: 11, stock: 80, image: "images/cable-tidy.jpg",   description: "Five silicone clips for cables." },
  { name: "Plant pot",          category: "Organize", price: 19, stock: 9,  image: "images/plant-pot.jpg",    description: "Small glazed pot with drainage." },
  { name: "Mini stapler",       category: "Paper",    price: 8,  stock: 45, image: "images/stapler.jpg",      description: "Pocket-sized, holds 20 sheets." }
];

(async () => {
  try {
    await connectDB();
    await Product.deleteMany({});               // purane hatao, taaki products dohra na jaayein
    const added = await Product.insertMany(products);
    console.log(added.length + " products added");
  } catch (err) {
    console.error("Seed failed:", err.message);
    if (err.errors) Object.values(err.errors).forEach(e => console.error(" -", e.message));
  }
  process.exit();
})();