# 🛍️ Bol Bam Store – Modern E-Commerce Web Application

🔗 **Live Demo:** [View Website](https://bolbam-store.netlify.app/) 
📂 **GitHub Repository:** [View Code](https://github.com/nidhi-kumari10/shopping-app.git)

---

## 📌 Project Overview

Bol Bam Store is a fully responsive E-Commerce web application built using **React.js** and **Tailwind CSS**.  

The application simulates a real-world online shopping experience with product browsing, dynamic pricing, cart management, checkout workflow, and order confirmation.

This project demonstrates strong frontend architecture, routing, state management, and responsive UI/UX design principles.

---

## 🚀 Features

- 🏠 Responsive Hero Landing Page
- 🛍️ Product Listing with Category Filters
- 📦 Product Details Page with:
  - Brand Information
  - Star Ratings & Review Count
  - Description & Features
  - Discount Calculation
  - Image Zoom Effect
- 🛒 Cart Management System
  - Add to Cart
  - Remove from Cart
  - Quantity Handling
  - Dynamic Total Calculation
- 💳 Checkout Page
  - Shipping Information Form
  - Payment Method Selection
  - Order Summary
  - Validation Logic
- 🎉 Order Success Page
- 🔔 Toast Notifications
- 📱 Fully Responsive (Mobile-First Design)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|----------|
| React.js | UI Development |
| Tailwind CSS | Styling & Responsive Design |
| React Router DOM | Routing |
| Context API | Global State Management |
| React Hot Toast | Notifications |
| Netlify | Deployment |

---

## 📂 Project Structure
src/
│
├── components/
│ ├── Navbar.jsx
│ ├── Footer.jsx
│ ├── StarRating.jsx
│
├── pages/
│ ├── Home.jsx
│ ├── Products.jsx
│ ├── ProductDetails.jsx
│ ├── Cart.jsx
│ ├── Checkout.jsx
│ ├── OrderSuccess.jsx
│
├── context/
│ └── CartContext.jsx
│
├── utilities/
│ └── product.js
│
└── App.jsx

---

## 🧮 Core Logic Implemented

### 🔹 Discount Calculation
price - (price × discount / 100)

### 🔹 Cart Total Calculation
sum(discountedPrice × quantity)


### 🔹 Checkout Validation
- Required shipping fields
- Required payment method selection
- Cart cleared after successful order

---

## 📱 Responsive Design Strategy

This project follows a **Mobile-First Approach** using Tailwind CSS breakpoints:

- `sm:` – Small Screens
- `md:` – Tablets
- `lg:` – Laptops
- `xl:` – Large Screens

Responsive components include:
- Navbar
- Hero Section
- Product Cards
- Checkout Layout
- Order Summary Panel

---

## 🌍 Live Deployment

The project is deployed on **Netlify**:

👉 [Visit Live Site](https://bolbam-store.netlify.app/)
---

## 🎯 Learning Outcomes

Through this project, I implemented:

- React Component Architecture
- Context API for Global State
- Dynamic Routing
- Conditional Rendering
- Price & Discount Calculations
- Checkout Workflow Simulation
- Responsive UI Design
- Professional Project Structuring

---

## 👩‍💻 Author

**Nidhi**  
Computer Science Student  
Full-Stack Developer  

📧 Email: nidhibyahut8@gmail.com
🔗 LinkedIn: www.linkedin.com/in/kumari-nidhi-csit

---

## ⭐ If You Like This Project

If you found this project helpful or interesting, feel free to ⭐ the repository!







