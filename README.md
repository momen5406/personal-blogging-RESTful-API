# 📝 Personal Blogging RESTful API

A RESTful API that powers a personal blog platform. Built with **Node.js**, **Express**, and **MongoDB (Native Driver)**, it supports full CRUD operations for managing articles.

---

## 🚀 Tech Stack

- **Runtime:** Node.js (ESModules)
- **Framework:** Express v5
- **Database:** MongoDB (Native Driver)
- **Config:** dotenv

---

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/momen5406/personal-blogging-RESTful-API.git
   cd personal-blogging-RESTful-API
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy the example env file and fill in your values:

   ```bash
   cp config/.env.example config/.env
   ```

   Then edit `config/.env`:

   ```env
   PORT=3000
   DB_HOST=mongodb://localhost:27017/personal-blog
   ```

4. **Run the server**
   ```bash
   npm run start:dev
   ```

---

## 📡 API Endpoints

All routes are prefixed with `/article`.

| Method   | Endpoint            | Description                |
| -------- | ------------------- | -------------------------- |
| `POST`   | `/article`          | Create a new article       |
| `GET`    | `/article/articles` | Get a list of articles     |
| `GET`    | `/article/:id`      | Get a single article by ID |
| `PATCH`  | `/article/:id`      | Update an article by ID    |
| `DELETE` | `/article/:id`      | Delete an article by ID    |

---

## 🔍 Query Parameters

### `GET /article/articles`

| Param   | Type   | Default | Description                           |
| ------- | ------ | ------- | ------------------------------------- |
| `limit` | number | —       | Number of articles to return          |
| `order` | string | `desc`  | Sort by `createdAt` — `asc` or `desc` |

**Example:**

```
GET /article/articles?limit=5&order=desc
```

---

## 📋 Article Schema

```json
{
  "title": "Article Title",
  "description": "A short description of the article",
  "body": "Full content of the article",
  "tags": ["tag1", "tag2"]
}
```

> Articles are stored in the `articles` collection with an auto-generated `_id` and a `createdAt` timestamp.

---

## ✅ Response Format

### Success

```json
{
  "success": true,
  "message": "Article created successfully!",
  "article": {}
}
```

### Error

```json
{
  "success": false,
  "message": "Article not found."
}
```

---

## 🗂️ Project Structure

```
├── config/
│   ├── .env
│   ├── .env.example
│   └── config.service.js
├── src/
│   ├── database/
│   │   ├── connection.js
│   │   ├── index.js
│   │   └── models/
│   │       └── article.model.js
│   ├── modules/
│   │   ├── articles/
│   │   │   ├── articles.controller.js
│   │   │   └── articles.service.js
│   │   └── index.js
│   ├── app.controller.js
│   └── main.js
├── package.json
└── .gitignore
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
