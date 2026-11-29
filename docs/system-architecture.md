# Day 6 – System Architecture Design

# Home Rental and House Finder Web Application

**Document:** System Architecture Design  
**Version:** 1.0  
**Project Type:** Web-Based Application  
**Target Market:** Selected Cities in Ethiopia  
**Frontend:** React + Vite + Tailwind CSS  
**Backend:** Node.js + Express.js  
**Database:** PostgreSQL  
**ORM:** Prisma  

---

# 1. Introduction

## 1.1 Purpose

The purpose of this document is to describe the overall technical architecture of the Home Rental and House Finder Web Application.

It identifies the major system components, their responsibilities, communication methods, and relationships.

This document provides a technical foundation for implementation, integration, testing, and deployment.

## 1.2 System Overview

The Home Rental and House Finder Web Application is a web-based platform that connects renters with landlords.

The system allows renters to search for rental properties, view property details, submit inquiries, and request property viewings.

Landlords can publish and manage property listings, upload images, and respond to renter inquiries and viewing requests.

Administrators can manage user accounts, moderate property listings, review reports, and monitor platform activities.

The application follows a client-server architecture with separate frontend, backend, and database layers.

## 1.3 Architectural Style

The application uses a three-tier client-server architecture.

The three main tiers are:

1. Presentation Tier
2. Application Tier
3. Data Tier

The application also integrates external services for image storage and geographic map display.

---

# 2. Overall System Architecture

## 2.1 Architecture Diagram

The system architecture diagram is available at:

`docs/system-architecture.png`

It illustrates the relationship between the frontend, backend, database, and external services.

## 2.2 Architecture Layers

### A. Presentation Tier – Frontend

The presentation tier provides the user interface through which visitors, renters, landlords, and administrators interact with the application.

**Technologies:**

- React
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- React Hook Form
- Zod
- Leaflet

**Main responsibilities:**

- Display application pages and components.
- Provide registration and login forms.
- Display property listings.
- Provide property search and filtering interfaces.
- Display property details and images.
- Provide renter and landlord dashboards.
- Provide administrator dashboard interfaces.
- Collect user input.
- Perform basic client-side validation.
- Communicate with the backend REST API.
- Display loading states, success messages, and errors.
- Display property locations on maps.

The frontend must not directly access the PostgreSQL database.

### B. Application Tier – Backend

The application tier contains the business logic and controls how the application operates.

**Technologies:**

- Node.js
- Express.js
- Prisma ORM
- Zod
- bcrypt
- Secure cookie-based authentication

**Main responsibilities:**

- Receive HTTP requests from the frontend.
- Provide REST API endpoints.
- Authenticate registered users.
- Authorize operations based on user roles.
- Validate incoming data.
- Manage user accounts.
- Manage property listings.
- Process property searches and filters.
- Manage renter inquiries.
- Manage viewing requests.
- Manage administrator operations.
- Communicate with PostgreSQL through Prisma.
- Integrate with Cloudinary for image storage.
- Handle errors and return appropriate responses.
- Protect application resources.

The backend is responsible for enforcing business rules and access permissions.

### C. Data Tier – Database

The data tier stores and manages the application's persistent information.

**Technology:**

- PostgreSQL

**Main responsibilities:**

- Store user account information.
- Store user roles.
- Store property information.
- Store property image references and metadata.
- Store renter inquiries.
- Store viewing requests.
- Store reports and administrative records.
- Maintain relationships between database entities.
- Enforce data integrity through constraints.
- Support efficient searching through indexes.
- Provide persistent data storage.

The database is accessed through the backend using Prisma ORM.

---

# 3. Frontend Architecture and Responsibilities

## 3.1 Frontend Overview

The frontend is developed using React and Vite.

React is responsible for building reusable user interface components, while Vite provides the development and build environment.

Tailwind CSS is used for styling and responsive layouts.

## 3.2 Frontend Modules

The frontend is organized into the following major modules.

### 1. Authentication Module

Responsibilities:

- Registration page.
- Login page.
- Logout functionality.
- Authentication state.
- Protected routes.
- Role-based page access.

### 2. Property Module

Responsibilities:

- Property listing page.
- Property details page.
- Property creation form.
- Property editing form.
- Property image display.
- Property availability display.

### 3. Search and Filtering Module

Responsibilities:

- Search by supported city or location keyword.
- Filter by minimum and maximum price.
- Filter by property type.
- Filter by bedrooms and bathrooms.
- Sort search results.
- Display pagination.

### 4. Renter Module

Responsibilities:

- Renter dashboard.
- Submit inquiries.
- Request property viewings.
- View inquiry history.
- Track viewing request statuses.
- Manage renter profile.

### 5. Landlord Module

Responsibilities:

- Landlord dashboard.
- Create property listings.
- Edit property listings.
- Archive property listings.
- Manage property images.
- View renter inquiries.
- Manage viewing requests.

### 6. Administrator Module

Responsibilities:

- Administrator dashboard.
- View user accounts.
- Manage user accounts.
- Review property listings.
- Moderate listings when moderation is enabled.
- Review reports.
- Monitor platform statistics.

### 7. Map Module

Responsibilities:

- Display property locations.
- Display map markers.
- Show available geographic information.
- Provide a fallback when map information is unavailable.

## 3.3 Frontend Folder Structure

The planned frontend structure is:

client/
  src/
    assets/
    components/
    pages/
    features/
    hooks/
    services/
    context/
    routes/
    utils/
    App.jsx
    main.jsx

**Folder responsibilities:**

| Folder | Responsibility |
|---|---|
| assets | Images, icons, and static assets |
| components | Reusable interface components |
| pages | Main application pages |
| features | Feature-specific frontend modules |
| hooks | Reusable React hooks |
| services | API communication functions |
| context | Shared application context |
| routes | Application routing |
| utils | Helper functions |

---

# 4. Backend Architecture and Responsibilities

## 4.1 Backend Overview

The backend is developed using Node.js and Express.js.

It exposes REST API endpoints that allow the frontend to communicate with the application's business logic and database.

The backend is responsible for security, validation, authorization, data processing, and external service integration.

## 4.2 Backend Modules

### 1. Authentication Module

Responsibilities:

- Register users.
- Authenticate users.
- Create and manage secure sessions.
- Log out users.
- Retrieve authenticated user information.
- Protect authentication-related operations.

### 2. User Management Module

Responsibilities:

- Retrieve user profiles.
- Update user profiles.
- Manage user account status.
- Enforce role-based permissions.

### 3. Property Management Module

Responsibilities:

- Create property listings.
- Retrieve property listings.
- Update property information.
- Archive property listings.
- Verify property ownership.
- Manage property availability.

### 4. Search Module

Responsibilities:

- Search properties.
- Apply property filters.
- Sort search results.
- Support pagination.
- Return matching available properties.

### 5. Inquiry Module

Responsibilities:

- Create renter inquiries.
- Retrieve renter inquiries.
- Retrieve landlord inquiries.
- Update inquiry statuses.
- Enforce inquiry access permissions.

### 6. Viewing Request Module

Responsibilities:

- Create viewing requests.
- Retrieve viewing requests.
- Accept or decline requests.
- Propose alternative viewing times.
- Update viewing request statuses.

### 7. Administrator Module

Responsibilities:

- Manage users.
- Review property listings.
- Moderate listings.
- Manage reports.
- Provide administrative statistics.

### 8. Image Management Module

Responsibilities:

- Validate image uploads.
- Communicate with Cloudinary.
- Store image references.
- Associate images with properties.
- Handle image upload errors.

## 4.3 Backend Folder Structure

The planned backend structure is:

server/
  prisma/
    schema.prisma
  src/
    config/
    controllers/
    middleware/
    routes/
    services/
    validators/
    utils/
    app.js
    server.js
  tests/

**Folder responsibilities:**

| Folder | Responsibility |
|---|---|
| prisma | Database schema and migrations |
| config | Application configuration |
| controllers | Handle HTTP requests and responses |
| middleware | Authentication, authorization, validation, and error handling |
| routes | Define API endpoints |
| services | Implement business logic |
| validators | Validate incoming data |
| utils | Shared helper functions |
| tests | Backend automated tests |

---

# 5. Database Architecture and Responsibilities

## 5.1 Database Overview

PostgreSQL is used as the primary relational database.

Prisma ORM provides communication between the backend and PostgreSQL.

The database stores structured application information and maintains relationships between entities.

## 5.2 Main Database Entities

### User

Stores registered user information.

Important fields:

- id
- fullName
- email
- passwordHash
- phone
- role
- accountStatus
- createdAt
- updatedAt

### Property

Stores rental property information.

Important fields:

- id
- landlordId
- title
- description
- price
- propertyType
- bedrooms
- bathrooms
- city
- address
- latitude
- longitude
- availabilityStatus
- createdAt
- updatedAt

### PropertyImage

Stores references and metadata for property images.

Important fields:

- id
- propertyId
- imageUrl
- publicId
- createdAt

### Inquiry

Stores inquiries submitted by renters.

Important fields:

- id
- renterId
- propertyId
- message
- status
- createdAt
- updatedAt

### ViewingRequest

Stores property viewing requests.

Important fields:

- id
- renterId
- propertyId
- requestedDate
- requestedTime
- status
- message
- createdAt
- updatedAt

### Report

Stores reports submitted about properties or users.

Important fields:

- id
- reporterId
- propertyId
- reportedUserId
- reason
- description
- status
- createdAt

### Session

Stores authentication session information when using a persistent server-side session store.

Important fields depend on the selected session implementation and storage adapter.

## 5.3 Database Relationships

The main relationships include:

1. One user can publish many properties.
2. One property belongs to one landlord.
3. One property can have many images.
4. One renter can submit many inquiries.
5. One property can receive many inquiries.
6. One renter can submit many viewing requests.
7. One property can receive many viewing requests.
8. One user can submit many reports.
9. A report may reference a property or reported user.

These relationships will be implemented through PostgreSQL foreign keys and Prisma relations.

## 5.4 Database Security

The database must be protected by:

- Strong database credentials.
- Restricted database network access.
- Environment-based configuration.
- Proper database permissions.
- Input validation at the application layer.
- Database constraints and relationships.
- Regular backups.
- Secure production connection settings.

---

# 6. Client-Server Communication Flow

## 6.1 Communication Overview

The frontend communicates with the backend through REST API endpoints.

The communication uses:

- HTTP/HTTPS.
- JSON request and response bodies.
- Cookie-based authentication sessions.
- Standard HTTP status codes.

In production, HTTPS must be used.

## 6.2 Example: User Login Flow

1. The user opens the login page.
2. The user enters their email and password.
3. React collects the submitted information.
4. The frontend sends a POST request to `/api/v1/auth/login`.
5. Express receives the request.
6. Authentication middleware and validation logic process the request.
7. The backend retrieves the user through Prisma.
8. The backend verifies the password using bcrypt.
9. The backend establishes a secure session.
10. The server returns a success response and sets the session cookie.
11. The frontend updates its authentication state.
12. The user accesses the appropriate dashboard.

## 6.3 Example: Property Search Flow

1. The user opens the property search page.
2. The user selects a city.
3. The user enters search filters.
4. React sends a GET request to `/api/v1/properties`.
5. Express receives the search request.
6. The backend validates the search parameters.
7. Prisma queries PostgreSQL.
8. PostgreSQL returns matching property records.
9. The backend processes the results.
10. The backend returns JSON data.
11. TanStack Query manages the response.
12. React displays the property listings.

## 6.4 Example: Publish Property Flow

1. The landlord logs in.
2. The landlord opens the property creation page.
3. The landlord enters property information.
4. The landlord selects property images.
5. The frontend sends the information and image files to the backend.
6. Express verifies authentication and landlord permissions.
7. The backend validates the property information.
8. The backend uploads images to Cloudinary.
9. Cloudinary returns image references.
10. Prisma stores the property and image records in PostgreSQL.
11. The backend returns a successful response.
12. The frontend displays the new property listing.

If image upload or database persistence fails, the backend must handle the failure and avoid leaving inconsistent property and image records.

---

# 7. API Communication Architecture

## 7.1 API Base URL

The API uses the following base path:

`/api/v1`

Versioning allows the application to evolve while maintaining a clear API structure.

## 7.2 Main API Groups

| API Group | Responsibility |
|---|---|
| /api/v1/auth | Registration, login, logout, and current user |
| /api/v1/users | User profile management |
| /api/v1/properties | Property management and search |
| /api/v1/inquiries | Renter inquiries |
| /api/v1/viewing-requests | Property viewing requests |
| /api/v1/admin | Administrator operations |

## 7.3 Example API Endpoints

### Authentication

- POST `/api/v1/auth/register`
- POST `/api/v1/auth/login`
- POST `/api/v1/auth/logout`
- GET `/api/v1/auth/me`

### Users

- GET `/api/v1/users/me`
- PUT `/api/v1/users/me`

### Properties

- GET `/api/v1/properties`
- GET `/api/v1/properties/:id`
- POST `/api/v1/properties`
- PUT `/api/v1/properties/:id`
- DELETE `/api/v1/properties/:id`

The delete endpoint should implement the project's archive or soft-delete policy rather than automatically destroying historical records.

### Inquiries

- POST `/api/v1/inquiries`
- GET `/api/v1/inquiries/my`
- GET `/api/v1/landlord/inquiries`
- PATCH `/api/v1/inquiries/:id/status`

### Viewing Requests

- POST `/api/v1/viewing-requests`
- GET `/api/v1/viewing-requests/my`
- PATCH `/api/v1/viewing-requests/:id/status`

### Administration

- GET `/api/v1/admin/dashboard`
- GET `/api/v1/admin/users`
- PATCH `/api/v1/admin/users/:id/status`
- GET `/api/v1/admin/properties`
- PATCH `/api/v1/admin/properties/:id/status`

The exact endpoint list will be refined during backend implementation.

---

# 8. External Service Integration

## 8.1 Cloudinary – Image Storage

Cloudinary is used for storing and delivering property and profile images.

Responsibilities:

- Store uploaded images.
- Provide image URLs.
- Manage image references.
- Support image delivery to the frontend.

The backend controls authorization and validates uploads.

Cloudinary credentials must be stored in environment variables and must not be exposed in frontend source code.

## 8.2 Leaflet and OpenStreetMap – Maps

Leaflet is used to display interactive maps in the frontend.

OpenStreetMap provides map data.

Responsibilities:

- Display property locations.
- Display location markers.
- Allow users to explore geographic information.
- Support map-based property browsing where implemented.

The application should provide an address or location description when geographic coordinates or map data are unavailable.

---

# 9. Security Architecture

Security is applied across the frontend, backend, database, and external integrations.

Important security measures include:

1. Hash passwords using bcrypt.
2. Use secure HTTP-only session cookies.
3. Use Secure and appropriate SameSite cookie settings in production.
4. Implement CSRF protection for cookie-authenticated state-changing requests.
5. Validate incoming data on the backend.
6. Enforce role-based authorization.
7. Verify property ownership before editing or archiving listings.
8. Protect renter inquiries and viewing requests.
9. Apply API rate limiting.
10. Configure CORS with an explicit frontend origin allowlist.
11. Keep secrets in environment variables.
12. Use HTTPS in production.
13. Avoid logging passwords, session identifiers, or sensitive personal data.
14. Back up production database records.

The backend is the final authority for authentication, authorization, and business rules.

---

# 10. Major Application Modules

The main application modules are:

| No. | Module | Main Responsibility |
|---|---|---|
| 1 | Authentication | Registration, login, logout, and sessions |
| 2 | User Management | User profiles and account management |
| 3 | Property Management | Create, edit, archive, and view listings |
| 4 | Search and Filtering | Search, filter, sort, and paginate properties |
| 5 | Image Management | Upload and display property images |
| 6 | Inquiry Management | Submit and manage renter inquiries |
| 7 | Viewing Request Management | Request and manage property viewings |
| 8 | Renter Dashboard | Renter activities and request tracking |
| 9 | Landlord Dashboard | Property and renter request management |
| 10 | Administrator Dashboard | User, property, and report management |
| 11 | Map Integration | Display property geographic locations |

---

# 11. Deployment Architecture

The planned production deployment uses:

| Component | Planned Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | Managed PostgreSQL, such as Neon or Render |
| Image Storage | Cloudinary |
| Source Code | GitHub |
| CI/CD | GitHub Actions |

The frontend and backend will be deployed separately.

The frontend communicates with the deployed backend through HTTPS.

The backend connects to the managed PostgreSQL database using a protected connection string.

Deployment configuration, environment variables, database migrations, CORS, and secure cookies must be configured before production release.

---

# 12. Architecture Design Principles

The following principles guide implementation:

1. **Separation of concerns:** frontend, backend, and database have distinct responsibilities.
2. **Modularity:** application functionality is organized into independent modules.
3. **Reusability:** shared components and services are reused.
4. **Security by design:** authorization and validation are enforced by the backend.
5. **Maintainability:** source code is organized into understandable folders and layers.
6. **Scalability:** pagination, database indexes, and modular services support future growth.
7. **Reliability:** errors and external service failures are handled appropriately.
8. **Data integrity:** database relationships and constraints protect stored information.

---

# 13. Conclusion

This document defines the overall architecture of the Home Rental and House Finder Web Application.

The system follows a three-tier client-server architecture consisting of the React frontend, Node.js and Express backend, and PostgreSQL database.

Prisma ORM manages database access, Cloudinary supports image storage, and Leaflet with OpenStreetMap supports geographic map display.

The architecture provides a clear foundation for implementation, integration, testing, and deployment.

