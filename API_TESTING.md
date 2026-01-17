# API TESTING GUIDE - POSTMAN EXAMPLES

## Коллекция тестов для всех CRUD операций

### 📍 BASE URL
```
http://localhost:3000/api/blogs
```

---

## 1️⃣ CREATE - POST /api/blogs

**Request:**
```http
POST http://localhost:3000/api/blogs
Content-Type: application/json

{
    "title": "Introduction to Node.js",
    "body": "Node.js is a powerful JavaScript runtime built on Chrome's V8 engine. It allows developers to use JavaScript for server-side programming.",
    "author": "John Smith"
}
```

**Expected Response (201 Created):**
```json
{
    "success": true,
    "data": {
        "_id": "65abc123def456789",
        "title": "Introduction to Node.js",
        "body": "Node.js is a powerful JavaScript runtime...",
        "author": "John Smith",
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T10:30:00.000Z"
    }
}
```

**Test with default author:**
```json
{
    "title": "My Anonymous Post",
    "body": "This post has no author specified"
}
```

**Expected Response:**
```json
{
    "success": true,
    "data": {
        "_id": "65abc456def789012",
        "title": "My Anonymous Post",
        "body": "This post has no author specified",
        "author": "Anonymous",
        "createdAt": "2024-01-15T10:35:00.000Z",
        "updatedAt": "2024-01-15T10:35:00.000Z"
    }
}
```

**Error Test - Missing required fields:**
```json
{
    "title": "Only Title"
}
```

**Expected Response (400 Bad Request):**
```json
{
    "success": false,
    "message": "Title and body are required"
}
```

---

## 2️⃣ READ ALL - GET /api/blogs

**Request:**
```http
GET http://localhost:3000/api/blogs
```

**Expected Response (200 OK):**
```json
[
    {
        "_id": "65abc123def456789",
        "title": "Introduction to Node.js",
        "body": "Node.js is a powerful JavaScript runtime...",
        "author": "John Smith",
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T10:30:00.000Z"
    },
    {
        "_id": "65abc456def789012",
        "title": "My Anonymous Post",
        "body": "This post has no author specified",
        "author": "Anonymous",
        "createdAt": "2024-01-15T10:35:00.000Z",
        "updatedAt": "2024-01-15T10:35:00.000Z"
    }
]
```

**Empty Response:**
```json
[]
```

---

## 3️⃣ READ ONE - GET /api/blogs/:id

**Request:**
```http
GET http://localhost:3000/api/blogs/
```

**Expected Response (200 OK):**
```json
{
    "success": true,
    "data": {
        "_id": "65abc123def456789",
        "title": "Introduction to Node.js",
        "body": "Node.js is a powerful JavaScript runtime...",
        "author": "John Smith",
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T10:30:00.000Z"
    }
}
```

**Error Test - Invalid ID:**
```http
GET http://localhost:3000/api/blogs/
```

**Expected Response (404 Not Found):**
```json
{
    "success": false,
    "message": "Blog not found"
}
```

---

## 4️⃣ UPDATE - PUT /api/blogs/:id

**Request:**
```http
PUT http://localhost:3000/api/blogs/:id
Content-Type: application/json

{
    "title": "Advanced Node.js Concepts",
    "body": "Updated content about advanced Node.js features including streams, events, and async programming.",
    "author": "Jane Doe"
}
```

**Expected Response (200 OK):**
```json
{
    "success": true,
    "data": {
        "_id": "65abc123def456789",
        "title": "Advanced Node.js Concepts",
        "body": "Updated content about advanced Node.js features...",
        "author": "Jane Doe",
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T11:45:00.000Z"
    }
}
```

**Error Test - Missing required field:**
```json
{
    "title": "Only Title Update"
}
```

**Expected Response (400 Bad Request):**
```json
{
    "success": false,
    "message": "Title and body are required"
}
```

**Error Test - Non-existent ID:**
```http
PUT http://localhost:3000/api/blogs/:id
Content-Type: application/json

{
    "title": "Test",
    "body": "Test content"
}
```

**Expected Response (404 Not Found):**
```json
{
    "success": false,
    "message": "Blog not found"
}
```

---

## 5️⃣ DELETE - DELETE /api/blogs/:id

**Request:**
```http
DELETE http://localhost:3000/api/blogs/:id
```

**Expected Response (200 OK):**
```json
{
    "success": true,
    "message": "Blog deleted successfully",
    "data": {
        "_id": "65abc123def456789",
        "title": "Advanced Node.js Concepts",
        "body": "Updated content about advanced Node.js features...",
        "author": "Jane Doe",
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T11:45:00.000Z"
    }
}
```

**Error Test - Non-existent ID:**
```http
DELETE http://localhost:3000/api/blogs/:id
```

**Expected Response (404 Not Found):**
```json
{
    "success": false,
    "message": "Blog not found"
}
```



