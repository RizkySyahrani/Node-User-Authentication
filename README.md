# User Authentication API

A simple Node.js REST API for user authentication with password hashing using bcrypt.

## Project Description

This project provides user registration and login functionality with secure password encryption. It uses Express.js to handle HTTP requests and bcrypt to hash passwords before storage.

## Dependencies

- **express** (5.2.1) - Web framework for building the API
- **bcrypt** (6.0.0) - Library for hashing passwords securely
- **nodemon** (3.1.14) - Dev dependency for auto-reloading during development

## Installation

1. Clone or download the project
2. Install dependencies:

   npm install

## How to Run

### Development Mode

npm run devstart

The server will start on `http://localhost:3000` with auto-reload enabled.

### Production Mode

node server.js

## API Endpoints

- **GET** `/users` - Retrieve all users
- **POST** `/users` - Register a new user (requires `name` and `password`)
- **POST** `/users/login` - Login user (requires `name` and `password`)

## Requirements

- Node.js installed on your system
