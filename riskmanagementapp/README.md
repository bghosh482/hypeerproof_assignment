# Risk Management Application - Backend

A Spring Boot REST API for managing organizational risks and their mitigations.

The application allows users to create and manage risks, calculate risk scores, add mitigations, and track how mitigations affect the residual risk score.

---

## Features

* Create a new risk
* Get all risks using pagination
* Get a risk by ID
* Update an existing risk
* Delete a risk
* Filter risks by category
* Filter risks by status
* Filter risks by both category and status
* Sort risks by residual risk score
* Calculate inherent risk scores
* Calculate residual risk scores
* Add mitigations to a risk
* View mitigations associated with a risk
* Show mitigation count for each risk
* Use pagination to efficiently retrieve large amounts of data
* Optimized database queries to prevent the N+1 query problem and improve application performance
* Unit testing using JUnit 5 and Mockito

---

## Tech Stack

* Java
* Spring Boot
* Spring Data JPA
* Hibernate
* PostgreSQL
* Maven
* JUnit 5
* Mockito

---

## Risk Scoring

### Inherent Risk Score

The inherent risk score is calculated using:

```text
Likelihood × Impact
```

Example:

```text
Likelihood = 4
Impact = 5

Inherent Risk Score = 4 × 5 = 20
```

### Residual Risk Score

The residual risk score represents the remaining level of risk after considering the mitigations associated with a risk.

## Residual Risk Score Formula

The residual risk score is calculated by starting with the inherent risk score and reducing it based on the effectiveness of each mitigation.

### Formula

```text
Residual Score = Current Score × (1 - Reduction Percentage)
```

| Effectiveness | Reduction |
| ------------- | --------- |
| 1             | 10%       |
| 2             | 25%       |
| 3             | 40%       |
| 4             | 60%       |
| 5             | 75%       |

## Justification

This approach was chosen because the assignment does not prescribe a specific residual risk formula while requiring that mitigations reduce the inherent risk in a meaningful way.

The formula applies each mitigation sequentially to the remaining risk. This means multiple mitigations have a cumulative effect without simply subtracting percentages from the original score, which could potentially produce unrealistic negative values.

The implementation also satisfies the required sanity checks:

* With zero mitigations, the residual score remains equal to the inherent score.
* A highly effective mitigation significantly reduces the risk. For example, effectiveness `5` reduces the current score by `75%`.
* `Math.max(1, ...)` ensures that the residual risk score never falls below `1`.

---

## Risk Information

Each risk contains the following information:

* Title
* Description
* Risk Category
* Owner
* Likelihood
* Impact
* Risk Status
* Inherent Score
* Inherent Severity
* Residual Score
* Residual Severity
* Mitigation Count
* Mitigations
* Created Date
* Updated Date

---

## Business Rule

A risk cannot be marked as `CLOSED` unless it has at least one mitigation.

Example:

```text
Risk Status = CLOSED
        ↓
Does the risk have a mitigation?
        ↓
     Yes / No
     ↓       ↓
   Allow    Throw Exception
   Update
```

---

## API Endpoints

### Risk APIs

| Method | Endpoint                | Description                |
| ------ | ----------------------- | -------------------------- |
| POST   | `/risks`                | Create a new risk          |
| GET    | `/risks?page=0&size=10` | Get risks using pagination |
| GET    | `/risks/{riskId}`       | Get a risk by ID           |
| PUT    | `/risks/{riskId}`       | Update a risk              |
| DELETE | `/risks/{riskId}`       | Delete a risk              |

### Filtering Risks

Filter by category:

```text
GET /risks?category=SECURITY&page=0&size=10
```

Filter by status:

```text
GET /risks?status=OPEN&page=0&size=10
```

Filter by both category and status:

```text
GET /risks?category=SECURITY&status=OPEN&page=0&size=10
```

The risks are returned sorted by residual risk score in descending order.

### Pagination

The application uses pagination when retrieving risks instead of fetching all records from the database at once.

Fetching hundreds or thousands of records in a single request is not an efficient approach because it can:

* Increase database load
* Increase memory usage
* Increase API response size
* Slow down application response time

Pagination allows the application to retrieve data in smaller chunks.

Example:

```text
GET /risks?page=0&size=10
```

This request returns only 10 risks at a time instead of loading every risk from the database.

```text
Database: 1,000 Risks
        │
        ▼
Fetch only requested page
        │
        ▼
Page 0 → First 10 Risks
Page 1 → Next 10 Risks
Page 2 → Next 10 Risks
```

This approach improves scalability and helps maintain good performance as the amount of data in the database grows.

---

## Risk Categories

The application supports the following categories:

* `OPERATIONAL`
* `FINANCIAL`
* `COMPLIANCE`
* `SECURITY`
* `STRATEGIC`

---

## Risk Status

The application supports the following statuses:

* `OPEN`
* `MITIGATING`
* `CLOSED`

---

## Application Architecture

The application follows a layered architecture.

```text
Client
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Repository
   │
   ▼
PostgreSQL Database
```

### Layer Responsibilities

#### Controller

Handles HTTP requests and responses.

```text
HTTP Request
     ↓
Controller
     ↓
Service
```

#### Service

Contains the business logic, including:

* Risk creation
* Risk updates
* Risk scoring
* Business rule validation
* Pagination handling
* Conversion between entities and DTOs

#### Repository

Handles database operations using Spring Data JPA.

The repository layer also uses optimized queries to efficiently retrieve related data and prevent unnecessary database queries.

#### Database

PostgreSQL stores the risk and mitigation data.

---

## Performance Optimization

### Pagination

The application does not fetch all risk records at once. Instead, it uses pagination to retrieve only the required number of records for each request.

For example, if the database contains 1,000 risks, the API can return only 10 or 20 records per request.

```text
Client Request
     │
     ▼
GET /risks?page=0&size=10
     │
     ▼
Spring Data Pagination
     │
     ▼
Fetch Only 10 Records
     │
     ▼
Return Paginated Response
```

This reduces memory usage, database load, and response size, making the application more scalable.

### N+1 Query Problem Optimization

The application uses optimized database fetching strategies to prevent the N+1 query problem.

The N+1 query problem can occur when retrieving multiple risks and then executing additional queries to fetch mitigations for each individual risk.

For example:

```text
1 Query → Fetch all Risks

N Queries → Fetch mitigations for each Risk
```

If there are 100 risks, this could result in:

```text
1 Risk Query
+
100 Mitigation Queries
=
101 Database Queries
```

This approach is inefficient and can significantly affect application performance.

To prevent unnecessary database queries, optimized JPA fetching strategies can be used, such as:

* `JOIN FETCH`
* `@EntityGraph`
* Optimized repository queries

The optimized approach reduces the number of database queries required when retrieving risks and their associated mitigations.

```text
Optimized Query
        │
        ▼
Fetch Required Risk and Mitigation Data
        │
        ▼
Reduce Unnecessary Database Queries
        │
        ▼
Improve Application Performance
```

### Why These Optimizations Are Important

As the application grows and the database contains hundreds or thousands of risks, fetching all records at once or executing unnecessary queries can reduce application performance.

Using pagination and preventing the N+1 query problem helps the application remain:

* Scalable
* Efficient
* Responsive
* Better optimized for larger datasets

---

## Project Structure

```text
src
├── main
│   ├── java
│   │   └── com.rishmanagement.riskmanagementapp
│   │       │
│   │       ├── controller
│   │       ├── entity
│   │       │   ├── dtos
│   │       │   └── entityEnum
│   │       ├── exception
│   │       ├── repository
│   │       └── service
│   │
│   └── resources
│       └── application.yml
│
└── test
    └── java
        └── com.rishmanagement.riskmanagementapp
```

---

## DTO Conversion

The application uses DTOs to separate API data from database entities.

### Creating a Risk

```text
RiskRequest
     │
     ▼
convertToEntity()
     │
     ▼
Risk Entity
     │
     ▼
Repository.save()
     │
     ▼
Database
```

### Returning a Risk

```text
Risk Entity
     │
     ▼
convertToResponse()
     │
     ├── Calculate Inherent Score
     ├── Calculate Residual Score
     ├── Calculate Severity
     └── Convert Mitigations
     │
     ▼
RiskResponse
```

---

## Running the Application

### Prerequisites

Make sure the following are installed:

* Java
* Maven
* PostgreSQL

### Configure PostgreSQL

Update the database configuration in:

```text
src/main/resources/application.yml
```

Example:

```yaml
spring:
  datasource:
    url: ${DB_URL}
    username: ${DB_USERNAME}
    password: ${DB_PASSWORD}

  jpa:
    hibernate:
      ddl-auto: update
```

Set the required environment variables:

```text
DB_URL
DB_USERNAME
DB_PASSWORD
```

### Run the Application

Use the following command:

```bash
mvn spring-boot:run
```

The application runs on:

```text
http://localhost:8080
```

---

## Testing

The project uses:

* JUnit 5
* Mockito

Run all tests using:

```bash
mvn test
```

### Unit Testing Approach

`RiskServiceImpl` depends on other components such as:

* `RiskRepository`
* `RiskScoringService`
* `MitigationService`

These dependencies can be mocked while testing the service.

```text
RiskServiceImplTest
        │
        ▼
   RiskServiceImpl
    /      |      \
   ▼       ▼       ▼
Mock     Mock     Mock
Repository Scoring Mitigation
```

This allows the `RiskServiceImpl` business logic to be tested independently without requiring a real database.

---

## Example Test Flow

```text
1. Create RiskRequest
        ↓
2. Mock RiskRepository.save()
        ↓
3. Mock RiskScoringService
        ↓
4. Call riskService.addRisk()
        ↓
5. Assert the RiskResponse
```

Example assertions:

```text
Expected Title: More
Expected Inherent Score: 20
Expected Residual Score: 20
```

---

## Author

**Bubai Ghosh**
