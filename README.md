# 🛍️ SaqibKart — Modern MERN Stack E-Commerce Platform

<p align="center">
  <strong>A modern, full-stack online shopping platform built for a smooth and convenient shopping experience.</strong>
</p>

<p align="center">
  <a href="https://ecommercesaqibkart.onrender.com/">🌐 Live Website</a> •
  <a href="https://github.com/SaqibAnwar56/saqibkart-ecommerce">💻 GitHub Repository</a>
</p>

---

## 🚀 Project Overview

**SaqibKart** is a full-stack e-commerce web application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The platform provides a customer shopping experience along with an administration system for managing products, customers, orders, payments, and reviews.

The application is deployed on Render and uses MongoDB Atlas for cloud database management.

## ✨ Key Features

### 🛒 Customer Shopping Experience
- Browse and explore available products.
- View product details, images, prices, and ratings.
- Add products to the shopping cart.
- Manage cart quantities and items.
- Register and securely log in.
- Place and track orders.
- View order status and order history.
- Submit product reviews after successful delivery.

### 🔐 Admin Management
- Admin authentication and protected access.
- Dashboard for managing store operations.
- Product and catalog management.
- Customer management.
- Order management and fulfillment updates.
- Payment verification workflow.
- Review moderation.
- Notifications for new customers, orders, and reviews.

### 💳 Shopping & Order Rules
- Currency: Pakistani Rupee (PKR).
- Delivery charges: PKR 250 below PKR 2,000.
- Free delivery on orders of PKR 2,000 or above.
- Cash on Delivery (COD) and Easypaisa reference workflow.
- Customers can cancel orders before fulfillment progresses beyond confirmation.
- Reviews are restricted to customers with delivered orders containing the reviewed product.

## 🧰 Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build |
| Node.js | Backend runtime |
| Express.js | REST API and server |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Axios | API communication |
| Render | Application deployment |

## 🏗️ Project Architecture

```text
saqibkart-ecommerce/
│
├── client/                  # React frontend
│   ├── public/
│   │   └── images/          # Product images
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   └── ...
│   └── package.json
│
├── server/                  # Node.js backend
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── controllers/
│   └── server.js
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation & Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SaqibAnwar56/saqibkart-ecommerce.git
cd saqibkart-ecommerce
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Backend Environment

Create a `.env` file inside the `server` directory using the provided `.env.example` as a reference.

Configure your private environment variables, including:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
PORT=5000
```

Never publish your actual credentials.

### 4. Seed the Database

For a fresh local database, run:

```bash
npm run seed
```

### 5. Start the Backend

```bash
npm start
```

The backend runs locally on:

`http://localhost:5000`

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 7. Configure Frontend

Create the frontend environment file using the appropriate example and configure:

```env
VITE_API_URL=http://localhost:5000/api
```

### 8. Start the Frontend

```bash
npm run dev
```

The frontend runs locally on:

`http://localhost:5173`

## ☁️ Deployment

SaqibKart is deployed using **Render** with MongoDB Atlas as its cloud database.

| Component | Platform |
|---|---|
| Frontend | Render |
| Backend API | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

The Express server serves the built React frontend and handles API requests through the same deployed service.

### Production Build

```bash
npm install --prefix server
npm install --include=dev --prefix client
npm run build --prefix client
```

### Start Production Server

```bash
npm start --prefix server
```

Configure production environment variables through the Render dashboard. Do not commit private credentials.

## 🔒 Security

- Passwords are hashed using bcryptjs.
- Authentication uses JSON Web Tokens.
- Protected routes restrict unauthorized access.
- Environment variables are used for private configuration.
- Sensitive credentials should never be committed to GitHub.

## 🔮 Future Improvements

- Online payment gateway integration.
- Enhanced product recommendations.
- Advanced sales analytics.
- Improved search and filtering.
- Additional performance and security improvements.

## 👨‍💻 Developer

**Saqib Anwar**

Full-Stack Web Development Project

- GitHub: [SaqibAnwar56](https://github.com/SaqibAnwar56)
- Repository: [SaqibKart Ecommerce](https://github.com/SaqibAnwar56/saqibkart-ecommerce)
- Live Project: [SaqibKart](https://ecommercesaqibkart.onrender.com/)

---

<p align="center">
  <strong>🛍️ SaqibKart — Making Online Shopping Simple.</strong>
</p>

<p align="center">
  Built with ❤️ using the MERN Stack.
</p>
