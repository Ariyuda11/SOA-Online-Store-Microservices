# SOA Online Store Microservices

## Deskripsi Proyek

SOA Online Store Microservices merupakan sistem toko online yang dikembangkan menggunakan pendekatan Service-Oriented Architecture (SOA) dan Microservices. Sistem dibangun dengan memisahkan fungsi bisnis ke dalam beberapa layanan independen yang saling berkomunikasi menggunakan REST API, GraphQL, dan asynchronous messaging melalui RabbitMQ.

Proyek ini dikembangkan sebagai tugas Ujian Akhir Semester (UAS) mata kuliah Integrasi Aplikasi Enterprise (IAE) dengan tujuan mengimplementasikan konsep integrasi aplikasi, komunikasi antar service, manajemen database terdistribusi, serta containerization menggunakan Docker.

---

## Studi Kasus

Studi kasus yang digunakan adalah sistem toko online yang memungkinkan pengguna untuk:

* Melihat daftar produk yang tersedia.
* Menambahkan data pengguna.
* Membuat transaksi pemesanan produk.
* Mengirim notifikasi transaksi secara asynchronous.
* Mengakses data menggunakan GraphQL.
* Mengelola data melalui PostgreSQL dan Hasura.

---

## Arsitektur Sistem

Sistem terdiri dari beberapa service yang saling terintegrasi:

```text
Client / Postman
       |
       v
GraphQL Service (Apollo Server)
       |
       +------------------+
       |                  |
       v                  v
User Service      Product Service
(3001)            (3002)
       \            /
        \          /
         v        v
        Order Service
           (3003)
              |
              v
          RabbitMQ
              |
              v
   Notification Service
           (3004)

PostgreSQL <-> Hasura (8081)
```

---

## Teknologi yang Digunakan

| Teknologi             | Fungsi                          |
| --------------------- | ------------------------------- |
| Node.js               | Runtime JavaScript              |
| Express.js            | REST API Framework              |
| GraphQL Apollo Server | GraphQL API Gateway             |
| RabbitMQ              | Message Broker                  |
| PostgreSQL            | Database Management System      |
| Hasura                | GraphQL Engine untuk PostgreSQL |
| Docker                | Containerization                |
| Docker Compose        | Orkestrasi Service              |
| Postman               | API Testing Tool                |

---

## Struktur Proyek

```text
SOA-Online-Store-Microservices
│
├── graphql-service
├── user-service
├── product-service
├── order-service
├── notification-service
│
├── docker-compose.yml
├── README.md
└── PEMBAGIAN_TUGAS.md
```

---

## Implementasi Service

### User Service

Bertanggung jawab untuk mengelola data pengguna.

Endpoint:

```http
GET /users
GET /users/:id
POST /users
```

---

### Product Service

Bertanggung jawab untuk mengelola data produk.

Endpoint:

```http
GET /products
GET /products/:id
POST /products
```

---

### Order Service

Bertanggung jawab untuk mengelola transaksi pemesanan dan integrasi antar service.

Endpoint:

```http
GET /orders
GET /orders/:id
POST /orders
```

---

### Notification Service

Bertanggung jawab menerima event transaksi dari RabbitMQ dan menampilkan notifikasi secara asynchronous.

---

### GraphQL Service

Menyediakan endpoint GraphQL untuk mengakses data produk melalui Apollo Server.

Endpoint:

```text
http://localhost:4000
```

---

## Database dan Integrasi Data

Sistem menggunakan PostgreSQL sebagai database utama yang diintegrasikan dengan Hasura GraphQL Engine.

Tabel yang digunakan:

* users
* products
* orders
* notifications

Hasura menyediakan GraphQL API secara otomatis terhadap data yang tersimpan pada PostgreSQL.

---

## Cara Menjalankan Sistem

### Clone Repository

```bash
git clone https://github.com/Ariyuda11/SOA-Online-Store-Microservices.git
```

### Masuk ke Folder Project

```bash
cd SOA-Online-Store-Microservices
```

### Menjalankan Docker Compose

```bash
docker compose up --build
```

---

## Port Service

| Service              | Port  |
| -------------------- | ----- |
| User Service         | 3001  |
| Product Service      | 3002  |
| Order Service        | 3003  |
| Notification Service | 3004  |
| GraphQL Service      | 4000  |
| PostgreSQL           | 5432  |
| RabbitMQ Management  | 15672 |
| RabbitMQ Broker      | 5672  |
| Hasura               | 8081  |

---

## Fitur yang Berhasil Diimplementasikan

* REST API berbasis Microservices
* GraphQL API menggunakan Apollo Server
* Komunikasi Asynchronous menggunakan RabbitMQ
* PostgreSQL Database Integration
* Hasura GraphQL Engine
* Docker Containerization
* Docker Compose Orchestration
* Pengujian API menggunakan Postman

---

## Pengembang

Kelompok UAS Integrasi Aplikasi Enterprise (IAE)

1. I Gede Ariyuda Widnyana (1204230013)
2. Rafi Aditya Rizaldi (1204220035)
3. Muhammad Keanu Firdaus Santoso (1204230124)
4. Ahda Ibnu Afada (1204202098)
