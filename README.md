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
---

## 🗺️ ER Diagram

The database structure and relationships can be viewed here:

👉 [View ER Diagram](https://drive.google.com/file/d/1RNM09tid-7FvS2PpT8iOYCraGOU6Lmiy/view?usp=sharing)

This diagram illustrates:
- Product and Variant relationships
- Order structure
- Constraints such as unique combination keys and idempotency handling

---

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
* [x] Product module
* [x] Variant system with combination keys
* [x] Pagination for product listing
* [x] Order system with idempotency
* [x] Firebase notifications
* [x] Structured logging

---

## 🔔 Notification Testing

A simple HTML test page was created to simulate a client application and verify Firebase Cloud Messaging (FCM) integration.

This allows:
- Sending test push notifications
- Validating end-to-end notification flow
- Debugging Firebase integration during development

> Note: This is a lightweight testing utility and not part of the production system.

---

## 🧩 Design Decisions

* Variants are separated from products for scalability
* Combination keys are used to prevent duplicate variants
* Database-level constraints ensure data integrity

---


## ☁️ Deployment on Google Cloud Platform (GCP)

The backend is containerized and deployed on **Cloud Run** with a **Cloud SQL (PostgreSQL)** backend.
Traffic is routed through a **Cloud Load Balancer** with HTTPS enabled. CI/CD is automated via GitHub Actions.

### Architecture Overview
```text
User (Web / Mobile)
       |
       v
[Cloud Load Balancer] --> [Cloud Run Service: MO Marketplace API]
                               |
                               v
                         [Cloud SQL: PostgreSQL]
                               |
                               v
                     [Firebase Cloud Messaging]


### Key Deployment Features

- **Cloud Run:** Serverless deployment for NestJS backend with auto-scaling
- **Cloud SQL (PostgreSQL):** Managed database instance for all data
- **Load Balancer & HTTPS:** Secure traffic routing and SSL termination
- **CI/CD:** Automated build and deployment using GitHub Actions
- **Environment Variables / Secret Manager:** Secure storage of DB and Firebase credentials
- **Logging & Monitoring:** Structured logs with Winston and Cloud Logging for observability
- **Notifications:** Firebase Cloud Messaging triggers on order creation

### Deployment Steps (Planned)

1. Containerize the backend with Docker.
2. Push Docker image to Google Container Registry (GCR).
3. Deploy the container to Cloud Run with proper environment variables.
4. Connect Cloud Run service to Cloud SQL database.
5. Configure Cloud Load Balancer for custom domain and HTTPS.
6. Set up CI/CD pipeline for automated deployment on push to main branch.

> **Note:** This deployment plan is ready for production, but the backend is currently running locally for development.

---