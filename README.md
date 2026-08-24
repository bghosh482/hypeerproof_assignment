# Risk Management Application

A full-stack Risk Management Application for managing organizational risks and their mitigations.

The application consists of a React frontend and a Spring Boot backend. The frontend provides a user-friendly interface for managing risks and mitigations, while the backend handles business logic, risk scoring, validation, and database operations.

---

## Project Structure

```text
risk-management-application/
│
├── README.md                  # Main project documentation
│
├── frontend/
│   ├── README.md              # Frontend documentation
│   └── ...
│
└── backend/
    ├── README.md              # Backend documentation
    └── ...
```

---

## Project Overview

The project is divided into two main applications:

### Frontend

The frontend is built using React and provides a user interface for managing risks and mitigations.

### Backend

The backend is built using Spring Boot and provides REST APIs for risk management, mitigation management, risk scoring, validation, and database operations.

---

## Architecture

```text
React Frontend
      │
      │ HTTP/REST API
      ▼
Spring Boot Backend
      │
      │ JPA / Hibernate
      ▼
PostgreSQL Database
```

---

## Documentation

This `README.md` serves as the **main documentation and overview for the complete Risk Management Application**.

For detailed information about each individual project, please refer to their respective README files:

* **Frontend:** See `frontend/README.md` for frontend-specific features, setup instructions, UI implementation, and technical details.
* **Backend:** See `backend/README.md` for API documentation, business logic, database configuration, risk scoring, testing, and backend-specific implementation details.

---

## Getting Started

### Clone the Repository

```bash
git clone <repository-url>
cd risk-management-application
```

### Run the Backend

```bash
cd backend
mvn spring-boot:run
```

The backend runs on:

```text
http://localhost:8080
```

For complete backend setup and configuration details, please refer to `backend/README.md`.

### Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

For complete frontend setup and configuration details, please refer to `frontend/README.md`.

---

## Tech Stack

### Frontend

* React
* JavaScript
* HTML
* CSS

### Backend

* Java
* Spring Boot
* Spring Data JPA
* Hibernate
* PostgreSQL
* Maven
* JUnit 5
* Mockito

---

## Future Improvements

* Add pagination for efficiently handling large amounts of data
* Further optimize database queries to improve application performance
* Add authentication and authorization
* Add role-based access control
* Improve logging and error handling
* Add more integration tests
* Add Docker and cloud deployment configuration

---

## Author

**Bubai Ghosh**
