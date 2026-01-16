const mongoose = require('mongoose');
require('dotenv').config();

// Product Model
const Product = mongoose.model('Product', {
    name: String,
    price: Number,
    category: String,
    available: { type: Boolean, default: true },
    updatedAt: { type: Date, default: Date.now }
});

// Initial products data
const initialProducts = [
    { name: "Капучино", price: 109, category: "coffee" },
    { name: "Латте", price: 119, category: "coffee" },
    { name: "Эспрессо", price: 60, category: "coffee" },
    { name: "Чай", price: 40, category: "tea" },
    { name: "Пирожное", price: 70, category: "dessert" }
];

// Initialize database
async function initializeData() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cafe');
        
        // Clear existing products
        await Product.deleteMany({});
        
        // Insert initial products
        await Product.insertMany(initialProducts);
        
        console.log('✅ База данных инициализирована!');
        console.log('📦 Добавлены продукты:');
        initialProducts.forEach(p => console.log(`   - ${p.name}: ${p.price} ₸`));
        
        mongoose.connection.close();
    } catch (error) {
        console.error('❌ Ошибка инициализации:', error);
    }
}

initializeData();
