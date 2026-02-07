**🍽️ Food Order Management System**

A full-stack food ordering application built with React, Node.js, Express, and MongoDB, featuring user authentication, cart management, order placement, and real-time order status tracking.

This project demonstrates clean architecture, production-level code structure, and a smooth end-to-end user experience.

**🚀 Features**

**🔐 Authentication**

User registration & login

JWT-based authentication

Protected routes for authenticated users

**🍕 Menu & Cart**

Browse food menu with images

Add items to cart

Increase quantity / remove items

Persistent cart across pages

**🛒 Checkout**

Delivery details form

Order summary with total amount

Order placement with validation

**📦 Orders**

View order confirmation with detailed summary

Order lifecycle tracking:

Placed

Preparing

Out for Delivery

Delivered

View past orders anytime from My Orders

**🎨 UI & UX**

Modern, responsive UI using Tailwind CSS

Global header with navigation, cart count, and logout

Clean card-based layouts

Empty states & loading states handled

**🛠️ Tech Stack**

**Frontend**
React (Vite)
React Router
Context API (Auth & Cart)
Tailwind CSS
Axios

**Backend**
Node.js
Express.js
MongoDB (Mongoose)
JWT Authentication

**📂 Project Structure**
frontend/
├─ src/
│ ├─ auth/
│ ├─ pages/
│ ├─ components/
│ ├─ context/
│ ├─ api/
│ └─ assets/

backend/
├─ controllers/
├─ routes/
├─ models/
├─ middleware/
└─ server.js

**⚙️ Setup Instructions**

**Backend Setup**
cd backend
npm install
npm run dev

**Frontend Setup**
cd frontend
npm install
npm run dev

**🔄 Order Status Simulation**

Order status updates are simulated on the backend using timed updates to demonstrate a real-world order lifecycle without additional infrastructure like queues or workers.

**🧠 Design Decisions**

Used Context API for auth and cart state to keep state management simple and readable.

Used local images for menu items to avoid external CDN dependency during demos.

Centralized layout handling in App.jsx for consistent UI across protected routes.

Focused on clarity and maintainability over over-engineering.

**👤 Author**

Vinaykumar Kurani
Backend Developer | Node.js | Express | MySQL | React
