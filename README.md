# MO Marketplace Backend

## 📌 Overview

This project is a mock backend for the MO Marketplace assessment built using NestJS.
It demonstrates backend architecture, database design, and production-level considerations such as idempotency, logging, and scalability.

---

## 🚀 Tech Stack

* NestJS
* PostgreSQL
* TypeORM
* Firebase Cloud Messaging (planned)
* Winston (logging)

---

## 📁 Project Structure

```
src/
  modules/
    products/
    variants/
    orders/
    notifications/
  common/
  config/
```

---

## ⚙️ Setup Instructions

### 1. Install dependencies

```
npm install
```

### 2. Setup environment variables

Create a `.env` file based on `.env.example`

### 3. Run the application

```
npm run start:dev
```

---

## 🧠 Database Design

### Products

Stores base product details.

### Variants

Each product can have multiple variants (e.g., color, size, material).

Each variant is uniquely identified using a `combination_key`
(e.g. `"red-M-cotton"`).

A composite unique constraint ensures no duplicate variants per product.

---

## ✅ Features (In Progress)

* [x] Project setup
* [ ] Product module
* [ ] Variant system with combination keys
* [ ] Pagination for product listing
* [ ] Order system with idempotency
* [ ] Firebase notifications
* [ ] Structured logging

---

## 🧩 Design Decisions

* Variants are separated from products for scalability
* Combination keys are used to prevent duplicate variants
* Database-level constraints ensure data integrity

---

## 📌 Notes

This project is being built incrementally with clean commit history to reflect real-world development practices.
