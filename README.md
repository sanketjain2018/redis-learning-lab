# Redis Learning Lab 🚀

A hands-on Redis caching application built using **Spring Boot 4, Java 21, React, and Redis**. This project demonstrates how Redis improves API performance through in-memory caching, cache hit/miss tracking, cache eviction, and cache analytics.

The application provides an interactive dashboard where users can manage products and observe Redis caching behavior in real time.

## 📌 Project Overview

Redis Learning Lab is designed to understand and demonstrate Redis integration in a Spring Boot backend application.

Instead of retrieving product information repeatedly from the repository, the application uses Redis to cache frequently requested product data.

The frontend provides a dashboard to monitor cache performance and visualize cache statistics.

### Key Highlights

- Redis integration with Spring Boot.
- Product CRUD REST APIs.
- Redis caching with a 5-minute TTL.
- Cache hit and miss tracking.
- Cache eviction tracking.
- Live cache analytics dashboard.
- Bulk product insertion.
- React-based interactive user interface.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot 4.2.1 | REST API development |
| Spring Data Redis | Redis integration |
| Redis | In-memory caching |
| Maven | Dependency management |
| React | Frontend development |
| Vite | Frontend build tool |
| Tailwind CSS 4 | UI styling |
| Axios | API communication |
| Lucide React | UI icons |

## 🏗️ Application Architecture

```text
             React Frontend
             (Port: 5173)
                   |
                   | HTTP / REST API
                   |
             Spring Boot Backend
                (Port: 5050)
                   |
             Product Service
                   |
             Redis Cache Manager
                   |
             +-----+------+
             |            |
         Redis Cache   Product Repository
         (Port 6379)   (In-Memory)
```

### How caching works

1. The user requests a product using its ID.
2. The backend checks Redis for the requested product.
3. If the product exists in Redis, the application returns the cached data. This is a **Cache HIT**.
4. If the product does not exist in Redis, the application retrieves it from the product repository. This is a **Cache MISS**.
5. The retrieved product is stored in Redis for subsequent requests.
6. When a product is updated or deleted, its cached entry is evicted.

## ✨ Features

### 1. Product Management

- View all available products.
- Retrieve individual products.
- Create new products.
- Update existing products.
- Delete products.
- Insert multiple products using the bulk API.

### 2. Redis Caching

Redis is used to store frequently accessed product information.

**Cache configuration:**

| Configuration | Value |
|---|---|
| Cache provider | Redis |
| Redis host | localhost |
| Redis port | 6379 |
| Cache TTL | 5 minutes |
| Serialization | JSON |

### 3. Cache Performance Monitoring

The application tracks the following metrics:

- **Total Requests:** Total product-by-ID cache requests.
- **Cache Hits:** Requests served from Redis.
- **Cache Misses:** Requests where Redis did not contain the requested product.
- **Cache Evictions:** Cached entries successfully evicted.
- **Hit Ratio:** Percentage of requests served from the cache.

Hit ratio calculation:

```text
Hit Ratio = (Cache Hits / Total Requests) × 100
```

### 4. Interactive Dashboard

The React frontend provides:

- Overview dashboard.
- Product inventory management.
- Redis cache analytics.
- Cache performance statistics.
- Automatic analytics refresh every 3 seconds.

## 📂 Project Structure

```text
redis-learning-lab/
│
├── src/
│   ├── main/
│   │   ├── java/in/sj/
│   │   │   ├── config/
│   │   │   │   └── RedisConfig.java
│   │   │   ├── controller/
│   │   │   │   ├── CacheController.java
│   │   │   │   └── ProductController.java
│   │   │   ├── dto/
│   │   │   ├── metrics/
│   │   │   │   └── CacheMetrics.java
│   │   │   ├── model/
│   │   │   │   └── Product.java
│   │   │   ├── repository/
│   │   │   │   └── ProductRepository.java
│   │   │   ├── service/
│   │   │   │   └── ProductService.java
│   │   │   └── RedisLearningLabApplication.java
│   │   └── resources/
│   │       └── application.properties
│   │
│   └── test/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── .gitignore
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

## ⚙️ Prerequisites

Install the following before running the application:

- Java 21 or later.
- Maven (optional, Maven Wrapper is included).
- Node.js and npm.
- Redis Server.
- Git.

## 🚀 Getting Started

### Step 1: Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/redis-learning-lab.git
```

Navigate into the project:

```bash
cd redis-learning-lab
```

### Step 2: Start Redis

If Redis is installed inside WSL Ubuntu, open your Ubuntu terminal and run:

```bash
sudo service redis-server start
```

Verify Redis:

```bash
redis-cli ping
```

Expected output:

```text
PONG
```

### Step 3: Start the Spring Boot backend

Open Git Bash inside the project root.

Run:

```bash
./mvnw spring-boot:run
```

Backend URL:

```text
http://localhost:5050
```

### Step 4: Start the React frontend

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### Step 5: Open the application

Open the following URL in your browser:

**http://localhost:5173**

Make sure Redis and the Spring Boot backend are running before using the application.

## 🔗 REST API Endpoints

Base URL:

```text
http://localhost:5050/api
```

### Product APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | Get all products |
| GET | `/products/{id}` | Get product by ID |
| POST | `/products` | Create a product |
| POST | `/products/bulk` | Insert multiple products |
| PUT | `/products/{id}` | Update a product |
| DELETE | `/products/{id}` | Delete a product |

### Cache APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/cache/stats` | Retrieve cache performance statistics |

## 🧪 Testing Redis Cache

You can test Redis caching through the following steps:

**Test 1: Cache MISS**

1. Select a product ID that has not previously been requested.
2. Call `GET /api/products/{id}`.
3. The application checks Redis.
4. Redis does not contain the product.
5. The repository returns the product.
6. The cache miss counter increases.

**Test 2: Cache HIT**

1. Request the same product ID again.
2. The application finds the product in Redis.
3. The cached product is returned.
4. The cache hit counter increases.

**Test 3: Cache Eviction**

1. Request a product to populate Redis.
2. Update or delete that product.
3. The application evicts its cached entry.
4. The cache eviction counter increases when an entry is successfully evicted.

## 📊 Cache Metrics

The application exposes cache statistics through:

```http
GET http://localhost:5050/api/cache/stats
```

The response includes:

```json
{
  "totalRequests": 0,
  "cacheHits": 0,
  "cacheMisses": 0,
  "cacheEvictions": 0,
  "hitRatio": 0
}
```

*The values above are illustrative.*

## 🧠 Concepts Demonstrated

This project provides practical experience with:

1. Redis fundamentals.
2. In-memory caching.
3. Cache hit and cache miss.
4. Cache eviction.
5. Time-to-Live (TTL).
6. Redis serialization.
7. Spring Boot REST API development.
8. Service and repository layers.
9. React frontend integration.
10. Cache performance monitoring.

## ⚠️ Important Notes

- Product data is currently stored in an in-memory repository, not a persistent database. It is lost when the backend restarts.
- Cache metrics are maintained in application memory and reset when the backend restarts.
- Cache statistics currently track product-by-ID requests, not product-list requests.
- Redis cache entries are configured with a five-minute TTL.

## 🔮 Future Enhancements

Potential improvements for future versions:

- Persistent product storage using MySQL or PostgreSQL.
- Redis TTL expiration testing and visualization.
- Redis Pub/Sub integration.
- Distributed caching.
- Docker-based deployment.
- Authentication and authorization.
- Application monitoring and logging.
- Unit and integration testing.

## 👨‍💻 Author

**[Your Name]**

GitHub: [Your GitHub Profile](https://github.com/YOUR_USERNAME)

---

⭐ If you find this project useful for learning Redis and Spring Boot, consider giving the repository a star!

**Redis Learning Lab — Learn Redis Through Practical Implementation.**
