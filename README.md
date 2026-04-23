# AWS Cached Projects App (EC2 + RDS + Redis)

## Overview

This project demonstrates a real-world cloud architecture where a Node.js application is deployed on AWS EC2, connected to an RDS MySQL database, and optimized using Redis caching (Amazon ElastiCache).

The goal is to reduce database load and improve performance using caching.

## Architecture

![Architecture](./app/IMAGES/architecture.png)

## Technologies Used

- AWS EC2 (Compute)
- AWS RDS MySQL (Database)
- AWS ElastiCache Redis (Caching)
- Node.js + Express
- MySQL2 (Node.js driver)
- Redis (Node.js client)

## Features

- Fetch project data from RDS
- Cache data in Redis
- Serve cached data for faster performance
- Reduce repeated database queries

## How It Works

### First Request (Cache Miss)

- App checks Redis → no data
- Fetches from RDS
- Stores result in Redis
- Logs: **Serving from MySQL**

### Subsequent Requests (Cache Hit)

- App checks Redis → data exists
- Returns cached data
- Logs: **Serving from Redis**

---

## Caching Proof

### First Request

Serving from MySQL

### Next Requests

Serving from Redis

This confirms Redis is successfully caching responses.

---

## API Endpoints

### Root

GET /

Response:
My AWS Cached Projects App is running

---

### Get Projects

GET /projects

Response:
JSON list of projects from database (or cache)

---

## Screenshots

## Proof of Implementation

### 1. EC2 Instance Running

![EC2](./app/IMAGES/ec2-running.png)

---



### 2. RDS Database (Projects Table)

![RDS](./app/IMAGES/rds-data.png)

---





### 3. Redis Cache (ElastiCache)

![Redis](./app/IMAGES/redis-cache.png)

---



### 4. API Response (/projects)

![API](./app/IMAGES/api-response.png)
git add .

---

### 5. Caching Behavior (Terminal Logs)

- First request → **Serving from MySQL**
- Subsequent requests → **Serving from Redis**

![Logs](./app/IMAGES/cache-logs.png)




## Performance Insight

Using Redis significantly reduces database calls and improves response time, which is a key concept in scalable cloud systems.

---

## Setup Instructions

### 1. SSH into EC2

ssh -i your-key.pem ec2-user@your-ec2-ip

### 2. Navigate to project

cd ~/app

### 3. Install dependencies

npm install

### 4. Run server

sudo node server.js

---

## Security Notes

- Redis is accessed within VPC (not public)
- Security groups restrict access to required ports only
- SSH access limited to personal IP

---

## What I Learned

- How to connect EC2 to RDS
- How to integrate Redis caching
- How caching improves performance
- How AWS services work together in real applications

---

## Future Improvements

- Add cache expiration (TTL)
- Add API authentication
- Deploy with Docker
- Use Load Balancer (ALB)
- Move EC2 to Auto Scaling Group

---

## Author

Naomi Ansah
Cloud & DevOps Enthusiast

---
