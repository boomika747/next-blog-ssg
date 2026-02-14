
# Next Blog SSG Project

A modern static blog application built with Next.js 14 using Static Site Generation (SSG), dynamic routing, optimized images, pagination, and clean UI design.

---

## 🚀 Project Overview

This project demonstrates how to build a fully functional static blog using Next.js. It includes:

- Static Site Generation (SSG)
- Dynamic blog routing
- Optimized images
- Pagination support
- Clean modern UI
- Previous / Next post navigation
- TypeScript support
- Production-ready build setup

---

## 🛠 Tech Stack

- Next.js 14
- TypeScript
- Static Site Generation (SSG)
- CSS (Global styling)
- Unsplash images
- ESLint

---

## 📂 Project Structure
next-blog-ssg/
│
├── pages/
│ ├── blog/
│ │ ├── index.tsx
│ │ └── [slug].tsx
│ └── _app.tsx
│
├── lib/
│ └── posts.ts
│
├── styles/
│ └── globals.css
│
├── next.config.js
└── README.md


---

## 📦 Installation

Clone the repository:
git clone <your-repo-url>
cd next-blog-ssg


Install dependencies:
npm install


---

## ▶ Running Development Server
npm run dev


Open:
http://localhost:3000


---

## 🏗 Production Build

To build the project:
npm run build


To start production server:
npm start


---

## 🧠 Features Implemented

### 1️⃣ Static Site Generation (SSG)

- `getStaticProps`
- `getStaticPaths`
- Pre-rendered blog pages at build time

### 2️⃣ Dynamic Routing

Blog posts use:
pages/blog/[slug].tsx


Each post is generated dynamically using its slug.

### 3️⃣ Blog Listing Page

- Displays all posts
- Clean card layout
- Optimized image display
- Responsive design

### 4️⃣ Single Blog Page

- Displays post content
- Optimized image with controlled height
- Previous / Next navigation buttons
- Clean typography

### 5️⃣ Optimized Images

- Controlled image height
- Proper object-fit styling
- Performance optimized layout

### 6️⃣ Navigation

- Previous post button
- Next post button
- Smooth page transitions

---

## 🎨 UI Highlights

- Modern card-based design
- Subtle hover effects
- Responsive layout
- Controlled image sizing
- Clean spacing and typography

---

## 📊 Pagination (Optional Extension)

Pagination can be implemented by slicing the posts array and generating dynamic page routes.

---

## 🔍 SEO Ready

- Static pre-rendered pages
- Clean semantic structure
- Optimized images
- Fast loading performance

---

## 🐳 Docker Support (Optional Extension)

You can containerize the application using a simple Dockerfile for consistent deployment.

---

## 📈 Future Improvements

- Real MDX file parsing
- Markdown support
- Dark mode toggle
- Sitemap generation
- RSS feed
- Database integration
- Authentication system

---

## 👩‍💻 Author

Boomika Chowdary

---

## 📄 License

This project is for educational and demonstration purposes.

---

## ✅ Final Status

✔ 15 Blog Posts  
✔ Dynamic Routing  
✔ Static Generation  
✔ Optimized Images  
✔ Previous / Next Navigation  
✔ Clean Professional UI  
✔ Production Build Ready  

---

Thank you for reviewing this project.