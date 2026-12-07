# Blog Management Application

A full-stack blog app where posts can be created, viewed, edited and deleted.
Each post has a title, description, image and publish date.

**Tech stack:** Next.js 14 (frontend) · Node.js + Express (backend) · MySQL (database)

## Features
- Add, edit and delete blog posts
- Homepage listing all posts (newest first)
- Individual post detail page
- Image upload (JPG/PNG/WEBP, max 2 MB) with preview
- Form validation on both the frontend and the backend
- REST API connected to MySQL

## Project Structure
```
blog-management-app/
├── backend/
│   ├── config/db.js              # MySQL connection pool
│   ├── controllers/postController.js   # CRUD logic
│   ├── middleware/upload.js      # multer image upload
│   ├── middleware/validate.js    # request validation
│   ├── routes/posts.js           # API routes
│   ├── uploads/                  # uploaded images
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── app/                      # pages (home, new, detail, edit)
│   ├── components/               # PostForm, DeleteButton
│   ├── lib/api.js                # API helpers
│   └── .env.example
└── database/schema.sql
```

## Prerequisites
- Node.js 18 or higher
- MySQL 8 (or MariaDB) running locally

## Setup

### 1. Database
```bash
mysql -u root -p < database/schema.sql
```
This creates the `blog_db` database and the `posts` table.

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env     # then edit .env with your MySQL password
npm run dev
```
Backend runs on http://localhost:5000

### 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```
Frontend runs on http://localhost:3000

## API Endpoints

| Method | Endpoint           | Description                         |
|--------|--------------------|-------------------------------------|
| GET    | /api/posts         | Get all posts                       |
| GET    | /api/posts/:id     | Get a single post                   |
| POST   | /api/posts         | Create a post (multipart/form-data) |
| PUT    | /api/posts/:id     | Update a post (image optional)      |
| DELETE | /api/posts/:id     | Delete a post and its image         |

Form fields: `title`, `description`, `publish_date` (YYYY-MM-DD), `image` (file).

## Validation Rules
- Title: 3–150 characters
- Description: at least 10 characters
- Publish date: valid date
- Image: required on create; JPG, PNG or WEBP; max 2 MB
