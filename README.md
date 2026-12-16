
# 🛍️ SAQIBKART

## YOUR SMARTER WAY TO SHOP ONLINE.

<p align="center">

**A Modern Full-Stack E-Commerce Experience**

Built with the MERN Stack | Designed for Pakistan 🇵🇰

</p>

<p align="center">
  <a href="https://ecommercesaqibkart.onrender.com/">
    <strong>🌐 EXPLORE LIVE WEBSITE</strong>
  </a>
  &nbsp; | &nbsp;
  <a href="https://github.com/SaqibAnwar56/saqibkart-ecommerce">
    <strong>💻 VIEW SOURCE CODE</strong>
  </a>
</p>

<p align="center">
  ![MERN](https://img.shields.io/badge/MERN-Full%20Stack-2563EB?style=for-the-badge)
  ![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)
  ![Node](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
  ![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
  ![Render](https://img.shields.io/badge/Deployment-Render-6C47FF?style=for-the-badge)
</p>

---

## ✨ ABOUT SAQIBKART

**SaqibKart** is a modern full-stack online shopping platform developed to provide customers with a convenient shopping experience and administrators with a centralized store management system.

The platform brings together a responsive React storefront, a Node.js and Express backend, and a MongoDB database.

Designed around Pakistan-focused shopping requirements, SaqibKart supports PKR pricing, Cash on Delivery, and an Easypaisa payment-reference workflow.

---

## 🚀 EXPLORE THE PLATFORM

| 🛒 CUSTOMER EXPERIENCE | ⚙️ ADMINISTRATION |
|:---|:---|
| Browse products and product details | Manage products and catalog |
| Add items to shopping cart | Manage customer accounts |
| Register and securely log in | Monitor and manage orders |
| Checkout and place orders | Verify payment references |
| View order history | Moderate product reviews |
| Submit eligible product reviews | Receive activity notifications |

---

## 💎 KEY FEATURES

### 🛍️ Shopping Experience
- Product catalog and product details.
- Shopping cart and quantity management.
- Customer registration and authentication.
- Checkout and order placement.
- Customer order history.
- Verified product reviews after delivery.

### 👨‍💻 Admin Control Center
- Protected administrator access.
- Centralized dashboard.
- Product and customer management.
- Order processing and fulfillment.
- Payment-reference verification.
- Review moderation.
- Notifications for new customers, orders and reviews.

### 📦 Order Lifecycle

<p align="center">

**CONFIRMED** → **PROCESSING** → **SHIPPED** → **OUT FOR DELIVERY** → **DELIVERED**

</p>

Customers can cancel orders before fulfillment progresses beyond confirmation.

Product reviews are restricted to eligible delivered purchases, with one review per customer/product enforced by the backend.

---

## 🇵🇰 BUILT FOR PAKISTAN

| Feature | Configuration |
|:---|:---|
| Currency | PKR |
| Tax | PKR 0 |
| Standard Delivery | PKR 250 |
| Free Delivery | Orders of PKR 2,000 or above |
| Payment Options | Cash on Delivery and Easypaisa reference workflow |
| Target Market | Pakistan |

---

## 🧰 TECHNOLOGY POWERING SAQIBKART

<p align="center">

| FRONTEND | BACKEND | DATABASE |
|:---:|:---:|:---:|
| React.js | Node.js | MongoDB Atlas |
| Vite | Express.js | Mongoose |

</p>

**Additional Technologies**

- JSON Web Token (JWT) — Authentication
- bcryptjs — Password hashing
- Axios — API communication
- Git & GitHub — Version control
- Render — Application deployment

---

## 🏗️ APPLICATION ARCHITECTURE

```text
                    SAQIBKART
                        |
          +-------------+-------------+
          |                           |
     CUSTOMER UI                 ADMIN PANEL
          |                           |
          +-------------+-------------+
                        |
                   REACT + VITE
                        |
                    AXIOS API
                        |
                  EXPRESS.JS
                        |
                  NODE.JS SERVER
                        |
                   MONGOOSE
                        |
                  MONGODB ATLAS
```

The production Express server also serves the built React frontend, allowing the application to operate through one Render web service.

---

## 📂 PROJECT STRUCTURE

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

---

## ⚡ RUN SAQIBKART LOCALLY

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

### 3. Configure Environment Variables

Create `server/.env` using `server/.env.example` as your reference.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
PORT=5000
```

Use your own private credentials. Never publish real secrets.

### 4. Seed the Development Database

```bash
npm run seed
```

### 5. Start the Backend

```bash
npm start
```

Backend: `http://localhost:5000`

### 6. Start the Frontend

Open another terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Then run:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

---

## ☁️ LIVE DEPLOYMENT

<|-- Deployment information --|>

| Service | Platform |
|:---|:---|
| Live Application | Render |
| Frontend | Express static hosting |
| Backend API | Render |
| Cloud Database | MongoDB Atlas |
| Source Code | GitHub |

**Production Build Command**

```bash
npm install --prefix server && npm install --include=dev --prefix client && npm run build --prefix client
```

**Production Start Command**

```bash
npm start --prefix server
```

Configure production environment variables privately in the Render dashboard.

---

## 🔐 SECURITY

- Password hashing with bcryptjs.
- JWT-based authentication.
- Protected administrator routes.
- Private environment configuration.
- Server-side order and review validation.
- Sensitive files excluded from Git version control.

---

## 🔮 FUTURE ENHANCEMENTS

- Integrated online payment gateway.
- Advanced sales analytics.
- Enhanced product search and filtering.
- Personalized product recommendations.
- Further performance and security improvements.

---

## 🔗 PROJECT RESOURCES

| Resource | Visit |
|:---|:---|
| 🌐 Live Website | [SaqibKart](https://ecommercesaqibkart.onrender.com/) |
| 💻 GitHub Repository | [View Source Code](https://github.com/SaqibAnwar56/saqibkart-ecommerce) |
| 👨‍💻 Developer Profile | [GitHub Profile](https://github.com/SaqibAnwar56) |

---

<p align="center">

# 🛍️ SAQIBKART

### SHOP SMART. SHOP WITH CONFIDENCE.

**Designed & Developed with ❤️ using the MERN Stack**

</p>
