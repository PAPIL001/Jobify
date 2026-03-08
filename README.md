<div align="center">

# 🚀 Jobify

**A full-stack Job Portal for Recruiters and Job Seekers**

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green?logo=node.js)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-5.x-black?logo=express)](https://expressjs.com)
[![EJS](https://img.shields.io/badge/EJS-Templating-orange)](https://ejs.co)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue)](#license)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Render-46e3b7?logo=render)](https://jobify-17wq.onrender.com)

### 🌐 [Live Demo → jobify-17wq.onrender.com](https://jobify-17wq.onrender.com)

</div>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Deployment on Render](#-deployment-on-render)
- [Contributing](#-contributing)
- [Author](#-author)
- [License](#-license)

---

## 🌟 About the Project

**Jobify** is a full-stack web application that connects job seekers with recruiters. It provides a polished, responsive interface for browsing job listings, applying with a resume upload, and managing applicants — all without any front-end framework, using only vanilla HTML, CSS, and EJS templating.

---

## ✨ Features

### 👤 For Job Seekers

- 🔍 Browse all available job listings with rich details (salary, skills, company size)
- 🎛️ Filter jobs by **Job Type** (Full Time, Part Time, Remote) and **Experience Level**
- 📄 Apply for any job by submitting Name, Phone Number, and uploading a **Resume** (PDF/DOCX)

### 🏢 For Recruiters

- 📝 **Register & Log In** with a secure, session-based authentication system
- ➕ **Post new jobs** with full details (company, location, salary, skills, role category, etc.)
- 👁️ **View applicants** for only the jobs you've posted
- 📥 **Download resumes** of any applicant directly with one click

### 🎨 UI / UX

- Premium, modern design with a consistent indigo color palette
- Fully **responsive** (mobile, tablet, desktop)
- Sticky frosted-glass **Navbar** with hamburger menu on mobile
- Smooth hover animations and micro-interactions throughout
- Glassmorphic authentication cards

---

## 📸 Screenshots

|                     Home Page                     |               Jobs Board               |          Register          |
| :-----------------------------------------------: | :------------------------------------: | :------------------------: |
| Hero, company cards, categories, recommended jobs | Sticky filter sidebar + job cards grid | Premium centered auth card |

---

## 🛠️ Tech Stack

| Layer            | Technology                                     |
| ---------------- | ---------------------------------------------- |
| **Runtime**      | Node.js (v18+)                                 |
| **Framework**    | Express.js 5.x                                 |
| **Templating**   | EJS + express-ejs-layouts                      |
| **Sessions**     | express-session                                |
| **File Uploads** | Multer                                         |
| **Styling**      | Vanilla CSS (custom design system)             |
| **Fonts**        | Google Fonts – Inter                           |
| **Deployment**   | [Render.com](https://jobify-17wq.onrender.com) |

---

## 📁 Project Structure

```
jobify/
├── controllers/
│   ├── main.controller.js       # Job listing, application, applicant logic
│   └── user.controller.js       # Registration, login, logout
│
├── middlewares/
│   ├── auth.middleware.js        # Session-based route protection
│   └── fileUpload.middleware.js  # Multer configuration for resume uploads
│
├── models/
│   ├── jobs.model.js            # In-memory job data store
│   └── user.model.js            # In-memory user data store
│
├── public/
│   └── uploads/                 # Uploaded resumes (served statically)
│
├── views/
│   ├── layout.ejs               # Global HTML shell (navbar + footer)
│   ├── layout.css               # Global styles, navbar, footer
│   ├── home.ejs / home.css      # Landing page
│   ├── jobs.ejs / jobs.css      # Jobs listing + filters
│   ├── new-job.ejs / new-job.css # Post a job form
│   ├── apply.ejs                # Application form
│   ├── applicants.ejs           # Recruiter applicant dashboard
│   ├── applicants.css
│   ├── register.ejs / register.css
│   └── login.ejs / login.css
│
├── .gitignore
├── .env.example
├── index.js                     # App entry point and routes
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/PAPIL001/Jobify.git
cd Jobify

# 2. Install dependencies
npm install

# 3. Copy environment variables
cp .env.example .env
# Then edit .env and set your SESSION_SECRET

# 4. Start the development server
npm run dev
```

Open your browser at **http://localhost:3000**

---

## 🔑 Environment Variables

Create a `.env` file based on `.env.example`:

| Variable         | Description                            | Default      |
| ---------------- | -------------------------------------- | ------------ |
| `SESSION_SECRET` | Secret key for signing session cookies | _(required)_ |
| `PORT`           | Port the server listens on             | `3000`       |

> ⚠️ **Never commit your `.env` file.** It is already excluded by `.gitignore`.

---

## ☁️ Deployment on Render

1. **Fork/push this repository** to your GitHub account.
2. Go to [render.com](https://render.com) → **New Web Service**.
3. Connect your GitHub repo.
4. Set the following:

   | Setting           | Value         |
   | ----------------- | ------------- |
   | **Build Command** | `npm install` |
   | **Start Command** | `npm start`   |
   | **Environment**   | `Node`        |

5. Add **Environment Variables** in the Render dashboard:
   - `SESSION_SECRET` → set to a long, random string
   - `NODE_ENV` → `production`

6. Click **Deploy**. Render will automatically assign a public URL.

🌐 **Live App:** [https://jobify-17wq.onrender.com](https://jobify-17wq.onrender.com)

> **Note:** Render's free tier uses an ephemeral file system. Resume files uploaded by applicants will not persist across server restarts. For production use, integrate a cloud storage solution like **Cloudinary** or **AWS S3**.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 👨‍💻 Author

**Papil Verma**

- GitHub: [@PAPIL001](https://github.com/PAPIL001)

---

## 📄 License

This project is licensed under the **ISC License**.

---

<div align="center">
  Made with ❤️ by Papil Verma
</div>
