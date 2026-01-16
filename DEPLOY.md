# 🚀 Деплой backend в облако

## 📋 Инструкция для работы в любой сети

### **Вариант 1: Render.com (Бесплатно)**

1. **Зарегистрируйтесь на [Render.com](https://render.com)**
2. **Создайте New Web Service**
3. **Загрузите код:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/cafe-backend.git
   git push origin main
   ```
4. **Настройте Render:**
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Environment Variables:
     - `MONGODB_URI`: `mongodb+srv://...` (MongoDB Atlas)
     - `NODE_ENV`: `production`

### **Вариант 2: Heroku (Бесплатно)**

1. **Установите Heroku CLI**
2. **Создайте приложение:**
   ```bash
   heroku create cafe-backend
   ```
3. **Добавьте MongoDB Atlas:**
   - Зарегистрируйтесь на [MongoDB Atlas](https://cloud.mongodb.com)
   - Создайте бесплатный кластер
   - Получите connection string
4. **Деплой:**
   ```bash
   git add .
   git commit -m "Deploy"
   git push heroku main
   ```

### **Вариант 3: Vercel (Бесплатно)**

1. **Установите Vercel CLI**
2. **Деплой:**
   ```bash
   vercel --prod
   ```

## 🔧 Настройка CORS для облака

Добавьте в server.js:
```javascript
app.use(cors({
    origin: '*', // Разрешаем все источники
    methods: ['GET', 'POST', 'PUT'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
```

## 📱 После деплоя

1. **Получите URL** вашего облачного сервера
2. **Обновите в приложении:**
   ```dart
   final cloudUrls = [
     'https://your-app.onrender.com/api',  // Ваш URL
   ];
   ```

## ✅ Результат

Приложение будет работать:
- ✅ **В любой сети** (через облако)
- ✅ **Без WiFi** (мобильный интернет)
- ✅ **Автоматически** (само найдет сервер)
- ✅ **Надёжно** (24/7 доступность)

## 🌍 Тестирование

После деплоя проверьте:
```bash
curl https://your-app.onrender.com/api/products
```

**Готово! Теперь приложение работает везде!** 🎉
