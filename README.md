# Cafe Backend Server

Backend для приложения кафе с управлением ценами и заказами

## 🚀 Установка и запуск

1. **Установить зависимости:**
```bash
npm install
```

2. **Установить MongoDB:**
- Скачайте с https://www.mongodb.com/try/download/community
- Установите и запустите MongoDB

3. **Запустить сервер:**
```bash
npm run dev
```

Сервер будет работать на http://localhost:3000

## 📡 API Эндпоинты

### Продукты:
- `GET /api/products` - получить все продукты
- `PUT /api/products/:id` - обновить продукт

### Заказы:
- `POST /api/orders` - создать заказ
- `GET /api/orders` - получить все заказы
- `PUT /api/orders/:id/status` - обновить статус заказа

## 🗄️ Структура данных

### Product:
```json
{
  "name": "Капучино",
  "price": 109,
  "category": "coffee",
  "available": true
}
```

### Order:
```json
{
  "items": [
    {
      "name": "Капучино",
      "price": 109,
      "quantity": 2
    }
  ],
  "total": 218,
  "status": "pending",
  "customerInfo": {
    "name": "Иван",
    "phone": "+77001234567",
    "address": "ул. Абая 123"
  }
}
```

## 🔄 Интеграция с Flutter

В Flutter приложении добавьте HTTP запросы к этим эндпоинтам для:
- Загрузки актуальных цен
- Сохранения заказов
- Обновления статусов
