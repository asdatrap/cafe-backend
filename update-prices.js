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

// Функция обновления цен
async function updatePrices() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cafe');
        
        // Новые цены - меняйте здесь!
        const newPrices = {
            "Капучино": 150,    // было 109
            "Латте": 160,       // было 119  
            "Эспрессо": 80,     // было 60
            "Чай": 50,          // было 40
            "Пирожное": 90      // было 70
        };
        
        // Обновляем каждый продукт
        for (const [name, price] of Object.entries(newPrices)) {
            await Product.updateOne(
                { name: name },
                { 
                    price: price,
                    updatedAt: new Date()
                }
            );
            console.log(`✅ Обновлено: ${name} - ${price} ₸`);
        }
        
        console.log('🎉 Все цены обновлены!');
        mongoose.connection.close();
        
    } catch (error) {
        console.error('❌ Ошибка обновления цен:', error);
    }
}

updatePrices();
