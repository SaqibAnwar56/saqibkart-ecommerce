# SAQIBKART

### Modern Full-Stack E-Commerce Platform

\<p align="center">
&#x20; \<strong>A modern online shopping platform built with MongoDB, Express.js, React.js and Node.js.\</strong>
\</p>

\<p align="center">
&#x20; \<a href="[https://ecommercesaqibkart.onrender.com/](https://ecommercesaqibkart.onrender.com/)">\<strong>🌐 LIVE DEMO\</strong>\</a>
&#x20; \&nbsp; • \&nbsp;
&#x20; \<a href="[https://github.com/SaqibAnwar56/saqibkart-ecommerce](https://github.com/SaqibAnwar56/saqibkart-ecommerce)">\<strong>💻 SOURCE CODE\</strong>\</a>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Project-SaqibKart-2563EB?style=for-the-badge](https://img.shields.io/badge/Project-SaqibKart-2563EB?style=for-the-badge)" alt="SaqibKart"/>
&#x20; \<img src="[https://img.shields.io/badge/Stack-MERN-16A34A?style=for-the-badge](https://img.shields.io/badge/Stack-MERN-16A34A?style=for-the-badge)" alt="MERN Stack"/>
&#x20; \<img src="[https://img.shields.io/badge/Status-Live-success?style=for-the-badge](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)" alt="Live"/>
&#x20; \<img src="[https://img.shields.io/badge/Currency-PKR-0F766E?style=for-the-badge](https://img.shields.io/badge/Currency-PKR-0F766E?style=for-the-badge)" alt="PKR"/>
\</p>

---

## 01 — Overview

**SaqibKart** is a full-stack e-commerce application designed to deliver a convenient online shopping experience with an integrated administration system.

Built using the MERN stack, the application combines a React-based storefront, an Express and Node.js backend, and a MongoDB database.

The platform is designed around Pakistan-focused shopping requirements, including PKR pricing, Cash on Delivery, and an Easypaisa payment-reference workflow.

## 02 — Core Features

### Customer Experience

- Browse the product catalog.
- Explore detailed product information.
- Add products to the shopping cart.
- Manage cart items and quantities.
- Register and authenticate securely.
- Complete the checkout process.
- Place and track customer orders.
- View order history.
- Submit verified product reviews after delivery.

### Administration

- Protected administrator authentication.
- Centralized administration dashboard.
- Product and catalog management.
- Customer management.
- Order management and fulfillment.
- Payment-reference verification.
- Product review moderation.
- Notifications for new customers, orders and reviews.

### Order Management

The application supports the following order lifecycle:

`Confirmed → Processing → Shipped → Out for Delivery → Delivered`

Customers can cancel orders before fulfillment progresses beyond confirmation.

Reviews are accepted only for products included in delivered orders, with one review per customer/product enforced by the backend.

## 03 — Technology Stack

| Layer             | Technologies        |
| ----------------- | ------------------- |
| Frontend          | React.js, Vite      |
| Backend           | Node.js, Express.js |
| Database          | MongoDB Atlas       |
| ODM               | Mongoose            |
| Authentication    | JSON Web Token      |
| Password Security | bcryptjs            |
| API Requests      | Axios               |
| Deployment        | Render              |
| Version Control   | Git, GitHub         |

## 04 — Application Architecture

```text
                    SAQIBKART
                        |
          +-------------+-------------+
          |                           |
     CUSTOMER UI                 ADMIN PANEL
          |                           |
          +-------------+-------------+
                        |
                  React + Vite
                        |
                    Axios API
                        |
                 Express.js Server
                        |
              Node.js Backend Routes
                        |
                  Mongoose ODM
                        |
                  MongoDB Atlas
```

The Express server also serves the production-built React application, allowing the frontend and backend to run through one Render web service.

## 05 — Pakistan-Focused Shopping Rules

| Feature         | Business Rule                        |
| --------------- | ------------------------------------ |
| Currency        | PKR                                  |
| Tax             | PKR 0                                |
| Delivery Fee    | PKR 250 below PKR 2,000              |
| Free Delivery   | Orders of PKR 2,000 or above         |
| Payment Methods | COD and Easypaisa reference workflow |
| Market          | Pakistan                             |

## 06 — Project Structure

```text
saqibkart-ecommerce/
│
├── client/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   └── pages/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   └── server.js
│
├── .gitignore
├── package.json
└── README.md
```

## 07 — Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/SaqibAnwar56/saqibkart-ecommerce.git
cd saqibkart-ecommerce
```

### Step 2: Install backend dependencies

```bash
cd server
npm install
```

### Step 3: Configure environment variables

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
PORT=5000
```

Use your own secure credentials. Never publish actual secrets.

### Step 4: Seed the database

For a fresh development database:

```bash
npm run seed
```

### Step 5: Start the backend

```bash
npm start
```

Backend:

`http://localhost:5000`

### Step 6: Install frontend dependencies

Open a second terminal:

```bash
cd client
npm install
```

Create the frontend environment configuration:

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 7: Start the frontend

```bash
npm run dev
```

Frontend:

`http://localhost:5173`

## 08 — Production Deployment

SaqibKart is deployed on Render, with MongoDB Atlas providing cloud database services.

| Service             | Platform               |
| ------------------- | ---------------------- |
| Application Hosting | Render                 |
| Frontend Delivery   | Express static hosting |
| Backend API         | Render                 |
| Cloud Database      | MongoDB Atlas          |
| Source Repository   | GitHub                 |

**Production build command**

```bash
npm install --prefix server &&
npm install --include=dev --prefix client &&
npm run build --prefix client
```

**Production start command**

```bash
npm start --prefix server
```

Production environment variables must be configured privately through the hosting dashboard.

## 09 — Security Practices

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected administrator routes.
- Environment-based secret management.
- Server-side validation of order and review rules.
- Sensitive configuration excluded from version control.

## 10 — Future Development

Potential areas for further development include:

- Integrated online payment gateway.
- Advanced sales and business analytics.
- Enhanced product discovery and filtering.
- Personalized product recommendations.
- Further performance and security enhancements.

## 11 — Project Links

| Resource          | Link                                                               |
| ----------------- | ------------------------------------------------------------------ |
| Live Website      | [SaqibKart](https://ecommercesaqibkart.onrender.com/)              |
| GitHub Repository | [Source Code](https://github.com/SaqibAnwar56/saqibkart-ecommerce) |
| Developer Profile | [SaqibAnwar56](https://github.com/SaqibAnwar56)                    |

---

\<p align="center">   \<strong>SAQIBKART\</strong>   \<br/>   \<em>Shop Smart. Shop with Confidence.\</em>   \<br/>\<br/>   Built with dedication using the MERN Stack. \</p>
