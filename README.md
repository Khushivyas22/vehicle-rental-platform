# Vehicle Rental Platform
Live Demo (Preview Mode):https://vehicle-rental-app-beta.vercel.app/

A full-stack **Vehicle Rental Management** platform built with **8 Spring Boot microservices** (Netflix Eureka, OpenFeign, MySQL) and a **React 19 + TypeScript** console frontend (`rental-frontend`).

---

## Architecture Overview

~~~text
React + Vite Console (rental-frontend)
   │   (Vite dev proxy forwards /api/<service> → localhost:<port>)
   ▼
┌───────────────────────────────────────────────────────────────────┐
│                  Netflix Eureka Registry (:8761)                  │
└───────────────────────────────────────────────────────────────────┘
   ├── customer-service (:8080)  → /customer
   ├── vehicle-service (:8081)   → /vehicle
   ├── driver-service (:8082)    → /driver
   ├── booking-service (:8083)   → /booking   (Feign → vehicle, customer)
   ├── payment-service (:8084)   → /payment   (Feign → booking, customer)
   ├── trip-service (:8085)      → /trip      (Feign → vehicle, driver)
   └── feedback-service (:8086)  → /feedback  (Feign → trip, booking, customer)

   Shared MySQL Database: jdbc:mysql:///vehicle
~~~

---

## Microservices Directory

| Service | Port | REST Base Path | Create Payload | OpenFeign Dependencies |
| :--- | :---: | :--- | :--- | :--- |
| `eureka-server` | `8761` | `/` | — | Service Discovery Registry |
| `customer-service` | `8080` | `/customer` | JSON body | — |
| `vehicle-service` | `8081` | `/vehicle` | JSON body | — |
| `driver-service` | `8082` | `/driver` | JSON body | — |
| `booking-service` | `8083` | `/booking` | Form / `@RequestParam` | `vehicle`, `customer` |
| `payment-service` | `8084` | `/payment` | Form / `@RequestParam` | `booking`, `customer` |
| `trip-service` | `8085` | `/trip` | Form / `@RequestParam` | `vehicle`, `driver` |
| `feedback-service` | `8086` | `/feedback` | Form / `@RequestParam` | `trip`, `booking`, `customer` |

Every domain service exposes standard CRUD endpoints (`GET`, `GET /{id}`, `POST`, `PUT /{id}`, `DELETE /{id}`).

---

## Tech Stack

**Backend**
- Java 21, Spring Boot 4.2.0 / 4.2.1
- Spring Cloud Netflix Eureka (service discovery)
- Spring Cloud OpenFeign (cross-service validation)
- Spring Data JPA & MySQL (`vehicle` database)

**Frontend (`rental-frontend`)**
- React 19, TypeScript, Vite 8
- Tailwind CSS v4, React Router v7
- Vitest & React Testing Library (`src/test/`)
- Built-in in-browser Mock Mode (`npm run dev:mock`)

---

## Local Setup

### 1. Start Microservices (in order)
1. `eureka-server` (`:8761`)
2. `customer-service` (`:8080`), `vehicle-service` (`:8081`), `driver-service` (`:8082`)
3. `booking-service` (`:8083`)
4. `payment-service` (`:8084`) and `trip-service` (`:8085`)
5. `feedback-service` (`:8086`)

Update MySQL credentials in each service's `src/main/resources/application.properties` if needed.

### 2. Start Frontend
~~~bash
cd rental-frontend
npm install
npm run dev        # live backend via Vite proxy
npm run dev:mock   # standalone mock mode
npm test           # Vitest unit tests
~~~

---

## Deployment Note (Vercel)
- **Root Directory:** `rental-frontend`
- **Build Command:** `npx tsc --noEmit && npx vite build --mode mock`
- **Output Directory:** `dist`
- Include `rental-frontend/vercel.json` with SPA rewrites (`/(.*) -> /index.html`).

---

## Planned Improvements
- Spring Cloud Gateway as a single entry point + unified CORS policy
- Spring Security with JWT authentication (replacing the demo mock login)
- Database-per-service isolation (moving each service off the shared `vehicle` DB)
- Docker Compose orchestration & CI pipeline
