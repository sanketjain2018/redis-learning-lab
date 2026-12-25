<div align="center">

# 🚀 Redis Learning Lab

### See Redis caching happen in real time

A full-stack playground for cache hits, misses, evictions and TTL, built with Spring Boot and React.

![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.2.1-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-Cache-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

[Features](#-features) • [Architecture](#️-architecture) • [Quick Start](#-quick-start) • [API](#-api-reference) • [Roadmap](#️-roadmap)

</div>

---

<!-- Add a dashboard screenshot or GIF here:
![Dashboard](docs/dashboard.png)
-->

## ✨ Features

| | Feature | What you get |
|---|---|---|
| 📦 | **Product management** | Create, read, update, delete and bulk insert |
| ⚡ | **Redis caching** | JSON serialization with a 5-minute TTL |
| 🎯 | **Hit / miss tracking** | Know whether Redis served each product-by-ID request |
| 🧹 | **Cache eviction** | Entries are removed on update and delete |
| 📊 | **Live dashboard** | Analytics refresh every 3 seconds |

## 🏗️ Architecture

```mermaid
flowchart LR
    UI["⚛️ React<br/>:5173"] -->|REST| API["🍃 Spring Boot<br/>:5050"]
    API --> SVC["Product Service"]
    SVC <--> REDIS[("🔴 Redis<br/>:6379")]
    SVC <--> REPO[("📦 In-Memory<br/>Repository")]
```

### Request lifecycle

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Spring Boot
    participant R as Redis
    participant P as Repository

    C->>S: GET /api/products/{id}
    S->>R: Look up product
    alt Cache HIT
        R-->>S: Cached product
    else Cache MISS
        R-->>S: Not found
        S->>P: Fetch product
        P-->>S: Product
        S->>R: Store (TTL 5 min)
    end
    S-->>C: Product
```

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Backend** | Java 21, Spring Boot 4.2.1, Spring Data Redis, Maven |
| **Cache** | Redis |
| **Frontend** | React, Vite, Tailwind CSS 4, Axios, Lucide React |

## 🚀 Quick Start

**Prerequisites:** Java 21+, Node.js with npm, Redis and Git. Maven Wrapper is included.

**1. Clone**

```bash
git clone https://github.com/YOUR_USERNAME/redis-learning-lab.git
cd redis-learning-lab
```

**2. Start Redis** (WSL Ubuntu)

```bash
sudo service redis-server start
redis-cli ping   # PONG
```

**3. Start the backend** (project root)

```bash
./mvnw spring-boot:run
```

**4. Start the frontend** (new terminal)

```bash
cd frontend
npm install
npm run dev
```

**5. Open** [http://localhost:5173](http://localhost:5173) 🎉

| Service | Address |
|---|---|
| Frontend | `http://localhost:5173` |
| Backend | `http://localhost:5050` |
| Redis | `localhost:6379` |

## 🔗 API Reference

Base URL: `http://localhost:5050/api`

| Method | Endpoint | Description |
|:---:|---|---|
| `GET` | `/products` | List all products |
| `GET` | `/products/{id}` | Get one product (cached) |
| `POST` | `/products` | Create a product |
| `POST` | `/products/bulk` | Create multiple products |
| `PUT` | `/products/{id}` | Update and evict |
| `DELETE` | `/products/{id}` | Delete and evict |
| `GET` | `/cache/stats` | Cache statistics |

<details>
<summary><b>Sample <code>/cache/stats</code> response</b> (illustrative)</summary>

```json
{
  "totalRequests": 0,
  "cacheHits": 0,
  "cacheMisses": 0,
  "cacheEvictions": 0,
  "hitRatio": 0
}
```

`Hit Ratio = (Cache Hits / Total Requests) × 100`

</details>

## 🧪 Try the Cache

| Step | Action | Expected result |
|:---:|---|---|
| 1 | Request a product ID not requested before | ❌ **MISS** counter goes up |
| 2 | Request the same ID again within 5 minutes | ✅ **HIT** counter goes up |
| 3 | Update or delete that product | 🧹 **Eviction** counter goes up |

## 📂 Project Structure

```text
redis-learning-lab/
├── 🍃 src/
│   ├── main/
│   │   ├── java/in/sj/
│   │   │   ├── config/          # Redis configuration
│   │   │   ├── controller/      # Product and cache endpoints
│   │   │   ├── dto/             # Data transfer objects
│   │   │   ├── metrics/         # Cache counters
│   │   │   ├── model/           # Product model
│   │   │   ├── repository/      # In-memory data store
│   │   │   ├── service/         # Business and caching logic
│   │   │   └── RedisLearningLabApplication.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── ⚛️ frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/          # Reusable UI
│       ├── pages/               # Dashboard views
│       ├── services/            # API calls
│       └── App.jsx
├── pom.xml
├── mvnw / mvnw.cmd
└── README.md
```

## ⚠️ Good to Know

> [!NOTE]
> Products and cache metrics live in application memory, so both reset when the backend restarts. Statistics cover product-by-ID requests only, not product-list requests.

## 🗺️ Roadmap

- [ ] MySQL or PostgreSQL persistence
- [ ] TTL expiry visualization
- [ ] Redis Pub/Sub
- [ ] Distributed caching
- [ ] Docker deployment
- [ ] Authentication and authorization
- [ ] Monitoring and logging
- [ ] Unit and integration tests

## 👨‍💻 Author

**Sanket Jain** · [GitHub](https://github.com/sanketjain2018)

---

<div align="center">

⭐ **Star this repo if it helped you learn Redis!**

</div>
