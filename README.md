# Secure Task Management System

A secure, full-stack enterprise-style task management application built to demonstrate modern authentication workflows, reverse proxy architecture, backend integration, and containerized deployment.

This project was developed during my internship at Jio Platforms Limited and focuses on designing a scalable and secure application architecture using industry-standard tools and frameworks.

Authenticated users can securely create, view, update, and manage tasks through a protected dashboard powered by enterprise-grade authentication and secure session handling.

---

## Tech Stack

### Frontend
- React
- Vite
- Material UI

### Backend
- Node.js (initial implementation)
- Spring Boot (final implementation)
- REST APIs

### Authentication & Security
- Keycloak
- OAuth2 Proxy
- OAuth 2.0
- OpenID Connect (OIDC)

### Infrastructure & Deployment
- NGINX
- Docker
- Ubuntu Linux

---

## Key Features

- Secure login using Keycloak authentication
- OAuth2-protected routes and APIs
- Full CRUD operations for task management
- User-specific dashboard
- Federated logout across services
- Containerized microservice architecture
- Backend migration from Node.js to Spring Boot without frontend changes

---

## System Architecture

The system is designed using a layered and containerized architecture integrating frontend, backend, authentication services, and reverse proxy routing.

![Architecture](screenshots/architecture.png)

---

## Authentication Flow

The authentication process is handled through OAuth2 Proxy and Keycloak, ensuring secure login and session management.

![Authentication Flow](screenshots/authenticationflow.png)

---

## Dashboard Overview

After successful login, users are redirected to a personalized dashboard where they can manage their tasks efficiently.

![Dashboard](screenshots/dashboard.png)

---

## Task Management

Users can create, update, and manage their tasks through a simple and intuitive interface.

### Create Task
![Create Task](screenshots/createtask.png)

### Task List
![Tasks](screenshots/Tasks.png)

---

## Logout Flow

The system ensures complete session termination using federated logout across OAuth2 Proxy and Keycloak.

![Logout Flow](screenshots/logout.png)

---

## Technical Challenges Solved

- Fixed Maven dependency resolution issues due to SSL truststore configuration
- Debugged database connectivity and backend integration issues
- Resolved OAuth redirect URI mismatches
- Fixed CSRF token validation errors during API calls
- Configured NGINX routing for frontend-backend communication
- Implemented secure federated logout across authentication layers

---

## Key Learnings

- Enterprise-grade authentication flows using Keycloak and OAuth2
- Reverse proxy configuration using NGINX
- Docker-based containerized deployment
- Backend architecture design and migration strategies
- Secure session management and logout flows
- Real-world debugging of distributed systems

---

## Future Enhancements

- Role-Based Access Control (RBAC)
- Task sharing and collaboration features
- Notifications and reminders system
- CI/CD pipeline integration
- Kubernetes-based deployment

---

## Conclusion

This project demonstrates practical experience in building a secure, scalable, and production-style full-stack application.

It reflects strong understanding of system design, authentication architecture, backend integration, and containerized deployment workflows.
