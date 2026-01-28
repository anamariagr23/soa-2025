# SOA Assignment – Task Management Application

## Overview

This project is a **Task Management application** built using a **microservices architecture**.
Users can create and manage tasks, while the system generates task summaries, publishes events,
and delivers **real-time notifications** to the UI.

The application demonstrates:

- Secure REST APIs
- Service scaling behind a load balancer
- Asynchronous communication using messaging and event streaming
- Micro-frontends with independent deployment

---

## Architecture Diagram

The diagram below shows the overall system architecture, including micro-frontends,
backend services, load balancer, and messaging components.

![Architecture Diagram](./architecture.png)

---

## General Aspects

### Number of services

- **6 backend microservices**
- **3 frontend micro-frontends**

---

## Backend Microservices

| #   | Service              | Port(s)    | Responsibility                              |
| --- | -------------------- | ---------- | ------------------------------------------- |
| 1   | API Gateway          | 3000       | JWT validation and request routing          |
| 2   | Auth Service         | 3001       | User registration and login                 |
| 3   | Task Service         | 3002, 3005 | CRUD operations for tasks (2 instances)     |
| 4   | Notification Service | 3003       | WebSocket server, consumes RabbitMQ         |
| 5   | Analytics Service    | 3004       | Consumes Kafka events, generates statistics |
| 6   | FaaS Function        | 4010       | Generates task summaries                    |

---

## Frontend (Micro-frontends)

| #   | Application      | Port | Responsibility        |
| --- | ---------------- | ---- | --------------------- |
| 1   | Shell            | 5173 | Main host application |
| 2   | mf-tasks         | 5174 | Task management UI    |
| 3   | mf-notifications | 5175 | Notifications UI      |

---

## Technologies Used

| Category           | Technologies                |
| ------------------ | --------------------------- |
| Language           | JavaScript (Node.js, React) |
| Backend framework  | Express.js                  |
| Frontend framework | React + Vite                |
| Micro-frontends    | Module Federation           |
| Authentication     | JWT (jsonwebtoken)          |
| Load balancer      | Nginx                       |
| Message broker     | RabbitMQ                    |
| Event streaming    | Apache Kafka                |
| Real-time          | Socket.IO                   |
| Containerization   | Docker & Docker Compose     |

---

## Communication Between Services

| Type             | Flow                                    |
| ---------------- | --------------------------------------- |
| REST (sync)      | Client → API Gateway → Backend services |
| HTTP (sync)      | Task Service → FaaS Function            |
| RabbitMQ (async) | Task Service → Notification Service     |
| Kafka (async)    | Task Service → Analytics Service        |
| WebSocket        | Notification Service → Browser          |

---

## Dockerized Components

RabbitMQ, Kafka, Zookeeper, Nginx

---

## Ports Overview

### Backend

API Gateway (3000), Auth (3001), Task (3002 / 3005), Notifications (3003),
Analytics (3004), FaaS (4010)

### Frontend

Shell (5173), mf-tasks (5174), mf-notifications (5175)

---

## Running the Project (Development)

1. Start infrastructure using Docker Compose
2. Run each backend service with `npm start`
3. Run frontend apps with `npm run dev`
4. Open `http://localhost:5173`
