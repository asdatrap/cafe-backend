# 📊 Настройка MongoDB Atlas

## 🗄️ Создание бесплатной базы данных

1. **Перейдите на [MongoDB Atlas](https://cloud.mongodb.com)**
2. **Зарегистрируйтесь** (бесплатно)
3. **Создайте новый проект:**
   - Название: `cafe-app`
   - Выберите бесплатный план M0
4. **Создайте пользователя базы данных:**
   - Username: `cafeuser`
   - Password: `cafepassword123`
5. **Настройте доступ:**
   - IP Access: `0.0.0.0/0` (разрешить все IP)
6. **Получите connection string:**
   - Нажмите "Connect" → "Drivers"
   - Скопируйте строку подключения

## 🔗 Connection String пример:
```
mongodb+srv://cafeuser:cafepassword123@cluster0.xxxxx.mongodb.net/cafe?retryWrites=true&w=majority
```

## 📝 Environment Variables для Render:
- `MONGODB_URI`: ваша connection string
- `NODE_ENV`: `production`
