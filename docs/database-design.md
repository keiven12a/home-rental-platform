# Database Design Document
## Home Rental and House Finder Web Application

| Document Information | Details |
|---|---|
| Project Name | Home Rental and House Finder Web Application |
| Document Name | Database Design |
| Version | 1.0 |
| Phase | Phase 1 – Requirements and Planning |
| Day | Day 7 – Database Planning and Phase Review |
| Database | PostgreSQL |
| ORM | Prisma |
| Target Market | Selected Cities in Ethiopia |
| Status | Initial Database Design |

---

# 1. Introduction

## 1.1 Purpose

The purpose of this document is to define the initial database design for the Home Rental and House Finder Web Application.

It describes the main database entities, their attributes, relationships, primary keys, foreign keys, constraints, and data management rules.

This document provides a foundation for implementing the database using PostgreSQL and Prisma ORM.

## 1.2 Project Overview

The Home Rental and House Finder Web Application is a web-based platform that connects renters with landlords.

The system allows renters to search for rental properties, view property details, submit inquiries, and request property viewings.

Landlords can publish rental properties, manage their listings, upload property images, and respond to renter inquiries and viewing requests.

Administrators manage user accounts, monitor property listings, review reports, and oversee platform activities.

## 1.3 Database Technology

The project will use the following database technologies:

| Technology | Purpose |
|---|---|
| PostgreSQL | Primary relational database |
| Prisma ORM | Database access and management |
| UUID | Primary key identification |
| SQL | Relational database operations |
| Cloudinary | External property image storage |

## 1.4 Database Design Objectives

The database is designed to:

1. Store user account information securely.
2. Store rental property information.
3. Maintain relationships between landlords and properties.
4. Store property image references.
5. Store renter inquiries.
6. Store property viewing requests.
7. Store property reviews and ratings.
8. Maintain data consistency and integrity.
9. Support efficient property searching and filtering.
10. Protect user and property information.

---

# 2. Database Architecture

## 2.1 Database Overview

The application uses a relational database management system.

PostgreSQL stores structured application information in related tables.

Prisma ORM provides communication between the backend application and PostgreSQL.

The frontend does not directly access the database. All database operations are performed through the backend API.

## 2.2 Database Architecture Flow

The database communication flow is:

1. The user interacts with the React frontend.
2. The frontend sends an HTTP request to the backend.
3. The Express.js backend validates the request.
4. Prisma ORM communicates with PostgreSQL.
5. PostgreSQL processes the database operation.
6. The backend receives the result.
7. The backend sends a response to the frontend.
8. The frontend displays the result.

## 2.3 Main Database Entities

The initial database design contains six main entities.

| No. | Entity | Description |
|---|---|---|
| 1 | User | Stores renter, landlord, and administrator accounts |
| 2 | Property | Stores rental property information |
| 3 | PropertyImage | Stores property image references and metadata |
| 4 | Inquiry | Stores messages submitted by renters |
| 5 | ViewingRequest | Stores requests to visit rental properties |
| 6 | Review | Stores property ratings and comments |

---

# 3. Entity Identification and Description

## 3.1 User Entity

The User entity stores information about all registered users.

The application supports three user roles:

- RENTER
- LANDLORD
- ADMIN

### User Attributes

| Attribute | Data Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Unique user identifier |
| fullName | VARCHAR(100) | NOT NULL | User's full name |
| email | VARCHAR(255) | UNIQUE, NOT NULL | User's email address |
| passwordHash | VARCHAR(255) | NOT NULL | Hashed password |
| phone | VARCHAR(30) | NULL allowed | Contact number |
| role | ENUM | NOT NULL | User role |
| accountStatus | ENUM | NOT NULL | Account status |
| createdAt | TIMESTAMP | NOT NULL | Account creation date |
| updatedAt | TIMESTAMP | NOT NULL | Last update date |

### Primary Key

`id`

### Unique Constraint

`email`

### User Role Values

- RENTER
- LANDLORD
- ADMIN

### Account Status Values

- ACTIVE
- SUSPENDED

### Business Rules

1. Every user must have a unique email address.
2. Passwords must be hashed before storage.
3. Public registration supports RENTER and LANDLORD roles only.
4. ADMIN accounts must be created through a controlled administrative process.
5. Suspended accounts cannot perform restricted application operations.
6. A landlord can publish multiple properties.
7. A renter can submit multiple inquiries and viewing requests.

---

## 3.2 Property Entity

The Property entity stores rental property information published by landlords.

### Property Attributes

| Attribute | Data Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Unique property identifier |
| landlordId | UUID | Foreign Key, NOT NULL | Property owner |
| title | VARCHAR(150) | NOT NULL | Property title |
| description | TEXT | NOT NULL | Property description |
| price | DECIMAL(12,2) | NOT NULL | Rental price |
| propertyType | ENUM | NOT NULL | Property category |
| bedrooms | INTEGER | NOT NULL | Number of bedrooms |
| bathrooms | INTEGER | NOT NULL | Number of bathrooms |
| city | VARCHAR(100) | NOT NULL | Supported Ethiopian city |
| address | VARCHAR(255) | NOT NULL | Additional location information |
| latitude | DECIMAL(10,7) | NULL allowed | Geographic latitude |
| longitude | DECIMAL(10,7) | NULL allowed | Geographic longitude |
| availabilityStatus | ENUM | NOT NULL | Property availability |
| listingStatus | ENUM | NOT NULL | Listing publication status |
| createdAt | TIMESTAMP | NOT NULL | Property creation date |
| updatedAt | TIMESTAMP | NOT NULL | Last update date |

### Primary Key

`id`

### Foreign Key

`landlordId` references `User.id`.

### Property Type Values

Initial proposed values:

- HOUSE
- APARTMENT
- ROOM
- STUDIO
- COMMERCIAL

The final categories will be confirmed during implementation.

### Availability Status Values

- AVAILABLE
- UNAVAILABLE
- RENTED

### Listing Status Values

- DRAFT
- PUBLISHED
- PENDING
- REJECTED
- ARCHIVED

### Business Rules

1. Every property must belong to an existing landlord.
2. Only authenticated landlords can create property listings.
3. Landlords can edit only their own properties.
4. Landlords can archive their own listings.
5. Property prices must be greater than zero.
6. Bedrooms and bathrooms cannot have negative values.
7. Geographic coordinates are optional.
8. Coordinates must be valid when provided.
9. Only published and available listings appear in normal public search results.
10. Archived listings should not appear in normal public search results.
11. Historical inquiries and viewing requests should be preserved when a property is archived.

---

## 3.3 PropertyImage Entity

The PropertyImage entity stores references to images associated with rental properties.

Actual image files will be stored in Cloudinary. PostgreSQL stores the image URLs and metadata.

### PropertyImage Attributes

| Attribute | Data Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Unique image identifier |
| propertyId | UUID | Foreign Key, NOT NULL | Associated property |
| imageUrl | TEXT | NOT NULL | Cloudinary image URL |
| publicId | VARCHAR(255) | NOT NULL | Cloudinary public identifier |
| isPrimary | BOOLEAN | NOT NULL | Identifies main property image |
| createdAt | TIMESTAMP | NOT NULL | Image upload date |

### Primary Key

`id`

### Foreign Key

`propertyId` references `Property.id`.

### Business Rules

1. One property can have multiple images.
2. Every image must belong to an existing property.
3. Only the authorized landlord can manage property images.
4. One image can be selected as the primary image for a property.
5. Image uploads must be validated.
6. The database stores image references rather than the actual image files.
7. If an image is deleted from a property, its external storage reference should also be handled appropriately.

---

## 3.4 Inquiry Entity

The Inquiry entity stores messages submitted by renters who want information about rental properties.

### Inquiry Attributes

| Attribute | Data Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Unique inquiry identifier |
| renterId | UUID | Foreign Key, NOT NULL | User submitting inquiry |
| propertyId | UUID | Foreign Key, NOT NULL | Property being discussed |
| message | TEXT | NOT NULL | Inquiry message |
| status | ENUM | NOT NULL | Inquiry status |
| createdAt | TIMESTAMP | NOT NULL | Inquiry submission date |
| updatedAt | TIMESTAMP | NOT NULL | Last update date |

### Primary Key

`id`

### Foreign Keys

- `renterId` references `User.id`.
- `propertyId` references `Property.id`.

### Inquiry Status Values

- PENDING
- RESPONDED
- CLOSED

### Business Rules

1. Only authenticated renters can submit inquiries.
2. Each inquiry belongs to one renter.
3. Each inquiry refers to one property.
4. A property can receive multiple inquiries.
5. A renter can submit multiple inquiries.
6. Landlords can access inquiries associated with their own properties.
7. Renters can access only their own inquiries.
8. Authorized users can update inquiry statuses.
9. Unauthorized users cannot view or modify another user's inquiries.

---

## 3.5 ViewingRequest Entity

The ViewingRequest entity stores requests submitted by renters who want to visit rental properties.

The project will use the name `ViewingRequest` instead of `Booking`.

A viewing request represents a proposed property visit, not a confirmed rental agreement or property reservation.

### ViewingRequest Attributes

| Attribute | Data Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Unique viewing request identifier |
| renterId | UUID | Foreign Key, NOT NULL | Renter submitting request |
| propertyId | UUID | Foreign Key, NOT NULL | Property to be visited |
| requestedDate | DATE | NOT NULL | Preferred viewing date |
| requestedTime | TIME | NOT NULL | Preferred viewing time |
| status | ENUM | NOT NULL | Viewing request status |
| message | TEXT | NULL allowed | Additional message |
| createdAt | TIMESTAMP | NOT NULL | Request creation date |
| updatedAt | TIMESTAMP | NOT NULL | Last update date |

### Primary Key

`id`

### Foreign Keys

- `renterId` references `User.id`.
- `propertyId` references `Property.id`.

### Viewing Request Status Values

- PENDING
- ACCEPTED
- DECLINED
- RESCHEDULED
- CANCELLED

### Business Rules

1. Only authenticated renters can submit viewing requests.
2. Every viewing request belongs to one renter.
3. Every viewing request refers to one property.
4. A renter can request viewings for multiple properties.
5. A property can receive multiple viewing requests.
6. The requested date must be valid and in the future when submitted.
7. Only the landlord responsible for the property can manage its viewing requests.
8. Renters can view their own viewing request statuses.
9. Renters cannot modify another renter's requests.
10. Viewing requests must not be treated as confirmed rental bookings.
11. Rescheduling history should be preserved when that feature is implemented.

---

## 3.6 Review Entity

The Review entity stores ratings and comments submitted by renters about properties.

This entity is included in the planned database design. Review functionality may be implemented after the initial MVP.

### Review Attributes

| Attribute | Data Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Unique review identifier |
| reviewerId | UUID | Foreign Key, NOT NULL | User submitting review |
| propertyId | UUID | Foreign Key, NOT NULL | Reviewed property |
| rating | INTEGER | NOT NULL | Rating from 1 to 5 |
| comment | TEXT | NULL allowed | Review comment |
| createdAt | TIMESTAMP | NOT NULL | Review creation date |
| updatedAt | TIMESTAMP | NOT NULL | Last update date |

### Primary Key

`id`

### Foreign Keys

- `reviewerId` references `User.id`.
- `propertyId` references `Property.id`.

### Business Rules

1. Only authenticated renters can submit reviews.
2. Every review belongs to one renter.
3. Every review refers to one property.
4. Ratings must be between 1 and 5.
5. A renter cannot review their own property.
6. Initially, one renter can submit at most one review per property.
7. Review eligibility should be connected to a completed or otherwise verified viewing or rental interaction before the feature is released.
8. Unauthorized users cannot modify or delete another user's review.

---

# 4. Primary Keys and Foreign Keys

## 4.1 Primary Keys

A primary key uniquely identifies each record in a database table.

The project uses UUID values as primary keys.

| Entity | Primary Key |
|---|---|
| User | id |
| Property | id |
| PropertyImage | id |
| Inquiry | id |
| ViewingRequest | id |
| Review | id |

## 4.2 Foreign Keys

A foreign key establishes a relationship between two database tables.

| Entity | Foreign Key | References |
|---|---|---|
| Property | landlordId | User.id |
| PropertyImage | propertyId | Property.id |
| Inquiry | renterId | User.id |
| Inquiry | propertyId | Property.id |
| ViewingRequest | renterId | User.id |
| ViewingRequest | propertyId | Property.id |
| Review | reviewerId | User.id |
| Review | propertyId | Property.id |

## 4.3 Foreign Key Rules

Foreign keys ensure that related records refer to existing database records.

For example:

`Property.landlordId → User.id`

This means every property must reference an existing user record.

Deletion policies must preserve historical records and prevent accidental loss of important information.

---

# 5. Entity Relationships

## 5.1 User and Property

**Relationship:** One-to-Many (1:M)

One landlord can publish multiple properties.

Each property belongs to one landlord.

Example:

- Landlord A publishes Property 1.
- Landlord A publishes Property 2.
- Landlord A publishes Property 3.

## 5.2 Property and PropertyImage

**Relationship:** One-to-Many (1:M)

One property can have multiple images.

Each image belongs to one property.

## 5.3 User and Inquiry

**Relationship:** One-to-Many (1:M)

One renter can submit multiple inquiries.

Each inquiry belongs to one renter.

## 5.4 Property and Inquiry

**Relationship:** One-to-Many (1:M)

One property can receive multiple inquiries.

Each inquiry refers to one property.

## 5.5 User and ViewingRequest

**Relationship:** One-to-Many (1:M)

One renter can submit multiple viewing requests.

Each viewing request belongs to one renter.

## 5.6 Property and ViewingRequest

**Relationship:** One-to-Many (1:M)

One property can receive multiple viewing requests.

Each viewing request refers to one property.

## 5.7 User and Review

**Relationship:** One-to-Many (1:M)

One renter can write multiple reviews for different properties.

Each review belongs to one renter.

## 5.8 Property and Review

**Relationship:** One-to-Many (1:M)

One property can receive multiple reviews.

Each review refers to one property.

---

# 6. Entity Relationship Summary

| Relationship | Cardinality | Explanation |
|---|---|---|
| User → Property | 1:M | One landlord publishes many properties |
| Property → PropertyImage | 1:M | One property has many images |
| User → Inquiry | 1:M | One renter submits many inquiries |
| Property → Inquiry | 1:M | One property receives many inquiries |
| User → ViewingRequest | 1:M | One renter submits many viewing requests |
| Property → ViewingRequest | 1:M | One property receives many viewing requests |
| User → Review | 1:M | One renter writes many reviews |
| Property → Review | 1:M | One property receives many reviews |

The User entity participates in different relationships based on its role.

For example, the same User table is referenced as:

- A landlord in the Property entity.
- A renter in the Inquiry entity.
- A renter in the ViewingRequest entity.
- A reviewer in the Review entity.

---

# 7. Database Constraints and Integrity Rules

Database constraints protect the accuracy and consistency of stored information.

## 7.1 User Constraints

1. User email addresses must be unique.
2. Full name cannot be empty.
3. Password hash cannot be empty.
4. Role must be a valid user role.
5. Account status must be valid.

## 7.2 Property Constraints

1. Property title is required.
2. Property description is required.
3. Property price must be greater than zero.
4. Bedrooms cannot be negative.
5. Bathrooms cannot be negative.
6. City and address are required.
7. Latitude must be between -90 and 90 when provided.
8. Longitude must be between -180 and 180 when provided.
9. Landlord ID must reference an existing user.

## 7.3 PropertyImage Constraints

1. Image URL cannot be empty.
2. Cloudinary public ID must be available.
3. Property ID must reference an existing property.
4. Image ownership must be checked through the associated property.

## 7.4 Inquiry Constraints

1. Inquiry message is required.
2. Renter ID must reference an existing user.
3. Property ID must reference an existing property.
4. Inquiry status must be valid.

## 7.5 ViewingRequest Constraints

1. Renter ID must reference an existing user.
2. Property ID must reference an existing property.
3. Requested date and time are required.
4. Requested date must be valid.
5. Viewing request status must be valid.

## 7.6 Review Constraints

1. Rating must be between 1 and 5.
2. Reviewer ID must reference an existing user.
3. Property ID must reference an existing property.
4. A renter cannot review their own property.
5. The initial design allows one review per renter per property.

---

# 8. Database Indexing Strategy

Indexes improve the performance of database queries.

The following indexes are planned based on the application's expected operations.

| Entity | Attribute | Purpose |
|---|---|---|
| User | email | Efficient login lookup |
| Property | landlordId | Retrieve landlord properties |
| Property | city | Search by city |
| Property | availabilityStatus | Filter available properties |
| Property | listingStatus | Retrieve published listings |
| Property | price | Price filtering and sorting |
| Inquiry | renterId | Retrieve renter inquiries |
| Inquiry | propertyId | Retrieve property inquiries |
| ViewingRequest | renterId | Retrieve renter viewing requests |
| ViewingRequest | propertyId | Retrieve property viewing requests |
| Review | propertyId | Retrieve property reviews |

Additional composite indexes may be introduced after query patterns are tested.

---

# 9. Data Security and Privacy

The database contains personal and application information. It must be protected.

The following security measures will be applied:

1. Passwords must be hashed using bcrypt before storage.
2. Database credentials must be stored in environment variables.
3. Database access must be restricted.
4. The backend must validate all incoming data.
5. The backend must enforce role-based access control.
6. Users must only access records they are authorized to view.
7. Production database connections must use appropriate secure settings.
8. Database backups must be maintained.
9. Sensitive information must not be exposed in application logs.
10. Personal information must only be collected when necessary for application functionality.

The frontend must never be trusted as the final authority for user roles or record ownership.

---

# 10. Data Lifecycle and Deletion Policy

The application should preserve important historical information.

## 10.1 User Records

User accounts may be suspended instead of immediately deleted.

This helps preserve related property and request records.

## 10.2 Property Records

Properties should generally be archived instead of permanently deleted.

Archived properties should not appear in normal public search results.

## 10.3 Property Images

When a property image is removed, the database reference and the corresponding Cloudinary image should be handled consistently.

## 10.4 Inquiry Records

Inquiry records should be retained when a property is archived.

## 10.5 ViewingRequest Records

Viewing request records should be retained for historical reference.

## 10.6 Review Records

Review deletion and retention rules should be defined before implementing the review feature.

Foreign-key deletion behavior must be selected carefully to avoid accidental removal of historical records.

---

# 11. Database Design Decisions

The following decisions guide the initial database implementation:

1. PostgreSQL will be the primary database.
2. Prisma ORM will manage database operations.
3. UUID values will be used for primary keys.
4. The system will support RENTER, LANDLORD, and ADMIN roles.
5. Public registration will support RENTER and LANDLORD roles only.
6. Cloudinary will store property image files.
7. PostgreSQL will store image URLs and metadata.
8. The ViewingRequest entity will be used instead of Booking.
9. Review functionality will be planned but may be implemented after the MVP.
10. Property listings will use availability and publication status fields.
11. Historical inquiry and viewing records should be preserved.
12. Database relationships will be implemented using foreign keys.
13. Property search will support selected cities in Ethiopia.
14. The database will use appropriate constraints and indexes.

---

# 12. Initial Entity Relationship Diagram

The initial ER diagram represents the relationships between the six main database entities.

**Diagram file:** `docs/erd.png`

**Editable source:** `docs/erd.puml`

The diagram includes:

- User
- Property
- PropertyImage
- Inquiry
- ViewingRequest
- Review

It also identifies the primary keys, foreign keys, and one-to-many relationships.

The ER diagram will be refined during the database implementation phase.

---

# 13. Future Database Improvements

The database may be expanded as new features are introduced.

Potential future entities include:

| Entity | Purpose |
|---|---|
| SavedProperty | Stores properties saved by renters |
| Report | Stores reports about properties or users |
| Notification | Stores application notifications |
| Message | Stores conversations between renters and landlords |
| Payment | Stores payment transaction references if payments are introduced |
| Verification | Stores user or property verification records |
| AuditLog | Stores important administrative actions |

These entities are not part of the initial six-entity database model and will be introduced when their corresponding features are approved.

---

# 14. Phase 1 Review – Requirements and Planning

Phase 1 covers Days 1–7 of the project roadmap.

Its purpose is to define the project requirements, users, use cases, architecture, and initial database structure before implementation.

## 14.1 Phase 1 Documents

| Day | Document | Description |
|---|---|---|
| Day 1 | project-proposal.md | Project background, objectives, scope, and target users |
| Day 2 | user-requirements.md | User roles and user needs |
| Day 3 | functional-requirements.md | Functional system requirements |
| Day 4 | non-functional-requirements.md | Security, performance, usability, and quality requirements |
| Day 5 | use-case-diagram.png | Visual representation of actors and use cases |
| Day 5 | use-case-descriptions.md | Detailed use case descriptions |
| Day 6 | system-architecture.md | Overall system architecture |
| Day 6 | system-architecture.png | Visual system architecture |
| Day 7 | database-design.md | Initial database design |
| Day 7 | erd.png | Initial entity relationship diagram |

## 14.2 Main Project Decisions

The following decisions are carried forward into the implementation phase:

**Project:** Home Rental and House Finder Web Application.

**Target market:** Selected cities in Ethiopia.

**User roles:**
- RENTER
- LANDLORD
- ADMIN

**Technology stack:**

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Data Fetching | TanStack Query |
| Forms | React Hook Form |
| Validation | Zod |
| Backend | Node.js + Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | Secure cookie-based sessions |
| Password Hashing | bcrypt |
| Image Storage | Cloudinary |
| Maps | Leaflet + OpenStreetMap |
| Testing | Vitest/Jest, Supertest, React Testing Library, Playwright |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Source Control | Git and GitHub |
| CI/CD | GitHub Actions |

## 14.3 Phase 1 Review Checklist

Before moving to the implementation phase, verify the following:

- The project objectives are documented.
- The target users are identified.
- The user roles are defined.
- Functional requirements are documented.
- Non-functional requirements are documented.
- Use cases are identified.
- The use case diagram is created.
- The system architecture is documented.
- Frontend responsibilities are defined.
- Backend responsibilities are defined.
- Database responsibilities are defined.
- Main database entities are identified.
- Entity relationships are defined.
- Primary keys and foreign keys are identified.
- The initial ER diagram is created.
- The selected technology stack is consistent.

## 14.4 Open Design Decisions

The following details still require confirmation before final implementation:

1. Which Ethiopian cities will be supported in the initial release?
2. Will rental prices be monthly, weekly, or support multiple rental periods?
3. What exact property categories will be supported?
4. What image formats and upload limits will be allowed?
5. Will property listings require administrator approval before publication?
6. What conditions make a renter eligible to submit a review?
7. How will viewing request rescheduling history be recorded?
8. What data retention rules will apply to inactive users and historical requests?

These items will be finalized during detailed design and implementation.

---

# 15. Conclusion

This document defines the initial database design for the Home Rental and House Finder Web Application.

It identifies six main entities:

1. User
2. Property
3. PropertyImage
4. Inquiry
5. ViewingRequest
6. Review

It also defines their attributes, data types, primary keys, foreign keys, relationships, constraints, indexes, security considerations, and data management policies.

The database design provides a foundation for implementing the application using PostgreSQL and Prisma ORM.


