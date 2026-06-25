# Zomato Clone Backend

## Overview

A microservices-based food delivery backend inspired by Zomato.

### Features

* JWT Authentication
* Restaurant Management
* Menu Management
* Order Processing
* Payment Management
* Delivery Tracking
* Notification Service
* Redis Caching
* MongoDB Database
* API Gateway

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Redis
* JWT
* Docker

## Architecture

Client
↓
API Gateway
↓
Auth Service
Restaurant Service
Menu Service
Order Service
Payment Service
Delivery Service
Notification Service
↓
MongoDB + Redis

## API Endpoints

### Authentication

POST /auth/register

POST /auth/login

### Restaurant

GET /restaurants

POST /restaurants

### Menu

GET /menus/:restaurantId

POST /menus

### Orders

POST /orders

GET /orders/:userId

PATCH /orders/:id/status

### Payments

POST /payments

GET /payments

### Deliveries

POST /deliveries

PATCH /deliveries/:orderId/status

## Running Locally

npm install

npm start
