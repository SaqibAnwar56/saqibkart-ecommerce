# SAQIBKART

A polished MERN ecommerce storefront and admin control center for Pakistan-focused shopping.

## Store flow
Home → Products → Product detail → Cart → Checkout → Order placed → Confirmed → Processing → Shipped → Out for delivery → Delivered → Verified customer review.

Customers can cancel orders only before fulfillment progresses beyond confirmation. Product reviews are accepted only after a delivered order containing that product, and one review per customer/product is enforced server-side.

## Admin flow
Dashboard → notifications → order review/payment verification → fulfillment status → customer management → product/catalog management → review moderation.

Admin notifications cover new customers, new orders and new reviews.

## Pricing rules
- Currency: PKR
- Tax: PKR 0
- Delivery: PKR 250 below PKR 2,000; free at/above PKR 2,000
- COD and Easypaisa reference workflow are Pakistan-only

## Setup
1. `cd server && npm install`
2. Create `server/.env` from `.env.example` and add your private credentials.
3. `npm run seed`
4. `npm start`
5. In another terminal: `cd client && npm install && npm run dev`

Never commit `.env` or real credentials.
