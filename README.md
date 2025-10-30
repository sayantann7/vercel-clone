# ZipHub API

## Overview
ZipHub is a Vercel-inspired, full-stack deployment platform built with Node.js, TypeScript, and React. It utilizes a microservices architecture with Redis for message queuing and AWS S3 for artifact storage to automate the process of deploying frontend and backend applications from a Git repository.

## Features
- **Node.js/Express**: Backend microservices for authentication, file uploads, deployment queuing, and request handling.
- **React/TypeScript**: A modern, responsive frontend for initiating and monitoring project deployments.
- **Redis**: High-performance message queue for managing deployment jobs and caching application state.
- **AWS S3**: Scalable, persistent object storage for project source code and final build artifacts.
- **Prisma & MongoDB**: A robust ORM and database solution for user management and authentication.
- **Reverse Proxy**: Dynamic request handlers for routing traffic to the correct deployed static sites and backend services based on subdomains.

## Getting Started

### Installation
This project uses a microservices architecture. Each service must be installed and run separately.

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/sayantann7/vercel-clone.git
    cd vercel-clone
    ```

2.  **Install Dependencies for Each Service**:
    Open a terminal for each service directory listed below and run `npm install`.

    -   **Authentication Service**:
        ```bash
        cd vercel-auth-service
        npm install
        ```
    -   **Upload Service**:
        ```bash
        cd ../vercel-upload-service
        npm install
        ```
    -   **Frontend Deploy Service**:
        ```bash
        cd ../vercel-deploy-service
        npm install
        ```
    -   **Backend Deploy Service**:
        ```bash
        cd ../vercel-be-deploy-service
        npm install
        ```
    -   **Frontend Request Handler**:
        ```bash
        cd ../vercel-request-handler
        npm install
        ```
    -   **Backend Request Handler**:
        ```bash
        cd ../vercel-be-request-handler
        npm install
        ```
    -   **Frontend UI**:
        ```bash
        cd ../vercel-frontend
        npm install
        ```
3.  **Setup Prisma**:
    Navigate to the authentication service directory and run the Prisma commands to sync your schema with the database.
    ```bash
    cd vercel-auth-service
    npx prisma generate
    npx prisma db push
    ```

4.  **Run the Services**:
    Open a new terminal for each service and run the development server.

    -   `vercel-auth-service`: `npm run dev` (Runs on port specified in `.env`)
    -   `vercel-upload-service`: `npm run dev` (Runs on port 3001)
    -   `vercel-deploy-service`: `npm run dev`
    -   `vercel-be-deploy-service`: `npm run dev`
    -   `vercel-request-handler`: `npm run dev` (Runs on port 3000)
    -   `vercel-be-request-handler`: `npm run dev` (Runs on port 3002)
    -   `vercel-frontend`: `npm run dev` (Runs on port 5173 by default)

### Environment Variables
Create a `.env` file in the root directory of each service that requires one (`vercel-auth-service`, `vercel-upload-service`, `vercel-deploy-service`, etc.).

| Variable          | Service(s)                | Example Value                                              | Description                               |
| ----------------- | ------------------------- | ---------------------------------------------------------- | ----------------------------------------- |
| `DATABASE_URL`    | `auth-service`            | `mongodb+srv://user:pass@cluster.mongodb.net/ziphub?retryWrites=true` | MongoDB connection string.                |
| `JWT_SECRET`      | `auth-service`            | `your-super-secret-jwt-key`                                | Secret key for signing JWTs.              |
| `PORT`            | `auth-service`            | `4000`                                                     | Port for the auth service to run on.      |
| `accessKeyId`     | All `aws.ts` users        | `your-s3-access-key-id`                                    | AWS S3 or compatible object storage key.  |
| `secretAccessKey` | All `aws.ts` users        | `your-s3-secret-access-key`                                | AWS S3 or compatible secret.              |
| `endpoint`        | All `aws.ts` users        | `https://s3.us-east-1.amazonaws.com`                       | S3 endpoint URL.                          |

**Note**: Redis connection details are currently hardcoded in `vercel-upload-service`, `vercel-deploy-service`, and `vercel-be-deploy-service`. It is recommended to move these to environment variables for production use.

## API Documentation
The API is split into two main public-facing services: Authentication and Upload/Deploy.

### Base URL
- **Auth Service**: `http://localhost:4000` (or your configured `PORT`)
- **Upload Service**: `http://localhost:3001`

---
### Endpoints (Auth Service)

#### POST /signup
Creates a new user account.

**Request**:
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "strongpassword123"
}
```

**Response** (201 Created):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "60d0fe4f5311236168a109ca",
    "email": "john.doe@example.com"
  }
}
```

**Errors**:
- `400 Bad Request`: `name`, `email`, and `password` are required.
- `409 Conflict`: Email already in use.
- `500 Internal Server Error`: Server-side processing error.

#### POST /signin
Authenticates a user and returns a JWT.

**Request**:
```json
{
  "email": "john.doe@example.com",
  "password": "strongpassword123"
}
```

**Response** (200 OK):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "60d0fe4f5311236168a109ca",
    "email": "john.doe@example.com",
    "name": "John Doe"
  }
}
```

**Errors**:
- `400 Bad Request`: `email` and `password` are required.
- `401 Unauthorized`: Invalid credentials.
- `500 Internal Server Error`: Server-side processing error.

#### GET /health
Health check endpoint.

**Request**:
_None_

**Response** (200 OK):
```json
{
  "status": "ok"
}
```

**Errors**:
- _None_

---
### Endpoints (Upload Service)

#### POST /deploy
Initiates a new deployment by cloning a Git repository and queueing it for build.

**Request**:
```json
{
  "repoUrl": "https://github.com/username/repo-name",
  "projectType": "frontend",
  "envVars": "API_KEY=value1\nDATABASE_URL=value2",
  "installCommand": "npm install",
  "buildCommand": "npm run build",
  "runCommand": "npm start"
}
```
*Fields other than `repoUrl` are optional and have sensible defaults.*

**Response** (200 OK):
```json
{
  "id": "a1b2c",
  "projectType": "frontend"
}
```

**Errors**:
- `500 Internal Server Error`: Failed to clone repository or queue the build.

#### GET /status
Polls the deployment status for a given project ID.

**Request**:
`/status?id=a1b2c&projectType=frontend`

**Response** (200 OK):
```json
{
  "status": "deployed"
}
```
*Possible statuses: `uploaded`, `building`, `deployed`, `failed`.*

**Errors**:
- _None_ (Returns `null` status if ID is not found).

## Technologies Used

| Technology                                                 | Description                                            |
| ---------------------------------------------------------- | ------------------------------------------------------ |
| [**React**](https://reactjs.org/)                          | A JavaScript library for building user interfaces.     |
| [**Node.js**](https://nodejs.org/)                         | JavaScript runtime for building backend services.      |
| [**Express**](https://expressjs.com/)                      | Fast, unopinionated, minimalist web framework for Node.js. |
| [**TypeScript**](https://www.typescriptlang.org/)          | Typed superset of JavaScript that compiles to plain JS.|
| [**Redis**](https://redis.io/)                             | In-memory data structure store, used as a message broker.|
| [**MongoDB**](https://www.mongodb.com/)                    | NoSQL database for flexible, JSON-like documents.      |
| [**Prisma**](https://www.prisma.io/)                       | Next-generation ORM for Node.js and TypeScript.        |
| [**AWS S3**](https://aws.amazon.com/s3/)                   | Scalable object storage for code and build artifacts.  |
| [**Tailwind CSS**](https://tailwindcss.com/)               | A utility-first CSS framework for rapid UI development.|

## License
This project is not under a specific license. All rights are reserved by the author.

## Author

**Sayantan**

-   **LinkedIn**: [Your LinkedIn Profile](https://linkedin.com/in/your-username)
-   **Twitter**: [@YourTwitterHandle](https://twitter.com/your-twitter-handle)

---

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=flat&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=flat&logo=react&logoColor=%2361DAFB)
![Node.js](https://img.shields.io/badge/node.js-6DA55F?style=flat&logo=node.js&logoColor=white)
![Redis](https://img.shields.io/badge/redis-%23DD0031.svg?style=flat&logo=redis&logoColor=white)

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)