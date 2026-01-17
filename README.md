# Blog CRUD API - Проект для Assignment 3

## 🚀 Установка и запуск проекта

### 1. Установите Node.js
Если еще не установлен, скачайте с https://nodejs.org/ (версия 16 или выше)

### 2. Клонируйте или распакуйте проект
```bash
cd путь/к/проекту
```

### 3. Установите все зависимости
```bash
npm install
```

Эта команда установит:
- express (веб-фреймворк)
- mongoose (для работы с MongoDB)
- dotenv (для переменных окружения)

### 4. Настройте MongoDB

#### Вариант A: Использовать MongoDB Atlas (облачная БД - РЕКОМЕНДУЕТСЯ)
1. Зайдите на https://www.mongodb.com/cloud/atlas
2. Создайте бесплатный аккаунт
3. Создайте новый кластер (Free tier)
4. В разделе "Database Access" создайте пользователя БД
5. В разделе "Network Access" добавьте IP: 0.0.0.0/0 (разрешить все)
6. Нажмите "Connect" → "Connect your application"
7. Скопируйте connection string

#### Вариант B: Локальная MongoDB
```bash
# Для macOS
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Для Windows - скачайте с https://www.mongodb.com/try/download/community
```

### 5. Создайте .env файл
Создайте файл `.env` в корне проекта:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blogDB?retryWrites=true&w=majority
PORT=3000
```

Замените `username`, `password`, и `cluster` на ваши данные из MongoDB Atlas.

Для локальной MongoDB:
```env
MONGO_URI=mongodb://localhost:27017/blogDB
PORT=3000
```

### 6. Запустите сервер
```bash
npm start
```

Или для автоматической перезагрузки при изменениях (dev режим):
```bash
npm run dev
```

### 7. Откройте браузер
Перейдите на http://localhost:3000

## 🧪 Тестирование API

### Использование Postman или Insomnia:

**1. Создать блог (POST)**
```
URL: http://localhost:3000/api/blogs
Method: POST
Body (JSON):
{
    "title": "My First Blog",
    "body": "This is the content of my blog",
    "author": "John Doe"
}
```

**2. Получить все блоги (GET)**
```
URL: http://localhost:3000/api/blogs
Method: GET
```

**3. Получить блог по ID (GET)**
```
URL: http://localhost:3000/api/blogs/{id}
Method: GET
```

**4. Обновить блог (PUT)**
```
URL: http://localhost:3000/api/blogs/{id}
Method: PUT
Body (JSON):
{
    "title": "Updated Title",
    "body": "Updated content",
    "author": "Jane Doe"
}
```

**5. Удалить блог (DELETE)**
```
URL: http://localhost:3000/api/blogs/{id}
Method: DELETE
```

## 📁 Структура проекта

```
blog-crud-api/
│
├── models/
│   └── Blog.js           # Mongoose схема для блога
│
├── routes/
│   └── blogRoutes.js     # API endpoints
│
├── public/
│   ├── index.html        # Frontend интерфейс
│   └── style.css         # Темно-красные стили
│
├── .env                  # Переменные окружения
├── .gitignore           # Игнорируемые файлы
├── server.js            # Точка входа приложения
└── package.json         # Зависимости проекта
```

## 🎨 Особенности дизайна

- Темно-красная цветовая схема
- Адаптивный дизайн
- Современный UI с анимациями
- Модальные окна для редактирования

## ⚠️ Возможные проблемы

**Ошибка подключения к MongoDB:**
- Проверьте правильность MONGO_URI в .env
- Убедитесь что IP разрешен в Network Access (MongoDB Atlas)
- Проверьте интернет соединение

**Port already in use:**
- Измените PORT в .env на другой (например, 3001)
- Или остановите процесс на порту 3000

**Module not found:**
- Выполните `npm install` снова

## 📝 

✅ CRUD операции (Create, Read, Update, Delete)
✅ MongoDB с Mongoose
✅ Валидация данных
✅ Обработка ошибок
✅ Timestamps (createdAt, updatedAt)
✅ Фронтенд интерфейс
✅ RESTful API endpoints
