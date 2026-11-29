# Home Rental and House Finder Web Application

A full-stack web application designed to connect landlords with people searching for rental houses in selected cities across Ethiopia.

The platform will allow landlords to publish and manage rental properties while renters can discover, search, filter, compare, and inquire about available houses.

This README serves as the main development roadmap and daily guidance document for the project.

---

# 1. Project Overview

## Project Name
Home Rental and House Finder Web Application

## Project Type
Full-Stack Web Application

## Initial Target Market
Selected cities in Ethiopia.

The specific launch cities will be selected during the requirements and planning phase. The application will be designed to support additional cities in the future.

## Main Users

1. **Renter:** Searches for houses, views property details, saves properties, and contacts landlords.
2. **Landlord:** Publishes rental properties, manages listings, and responds to renter inquiries.
3. **Administrator:** Manages users, monitors listings, handles reports, and oversees the platform.

## Main Goal

To develop a responsive, secure, and user-friendly rental property platform that simplifies property discovery and communication between renters and landlords.

---

# 2. Technology Stack

| Area | Technology |
|---|---|
| Frontend | React.js |
| Frontend Build Tool | Vite |
| Styling | Tailwind CSS |
| Programming Language | JavaScript initially |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | Secure cookie-based authentication |
| Password Security | bcrypt |
| API | REST API |
| Frontend Routing | React Router |
| Data Fetching | TanStack Query |
| Form Handling | React Hook Form |
| Validation | Zod |
| Image Storage | Cloudinary |
| Maps | Leaflet + OpenStreetMap |
| Testing | Vitest, Jest, Supertest, Playwright |
| Version Control | Git and GitHub |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Database Hosting | Neon or Render PostgreSQL |
| CI/CD | GitHub Actions |

---

# 3. Project Development Phases

The project will be completed in 12 weeks (84 days).

| Phase | Days | Main Activity |
|---|---|---|
| Phase 1 | 1–7 | Requirements and project planning |
| Phase 2 | 8–14 | Development environment and setup |
| Phase 3 | 15–21 | Database design and implementation |
| Phase 4 | 22–28 | Backend foundation and authentication |
| Phase 5 | 29–35 | Backend property and inquiry features |
| Phase 6 | 36–42 | Frontend foundation |
| Phase 7 | 43–49 | Property management and search UI |
| Phase 8 | 50–56 | Images, maps, and renter features |
| Phase 9 | 57–63 | Admin dashboard and integration |
| Phase 10 | 64–70 | Testing and quality assurance |
| Phase 11 | 71–77 | Deployment and production configuration |
| Phase 12 | 78–84 | CI/CD, optimization, documentation, and release |

---

# 4. Complete 84-Day Development Roadmap

# PHASE 1: REQUIREMENTS AND PROJECT PLANNING

**Duration:** Days 1–7

**Goal:** Understand the problem, define the requirements, identify users, and design the system before writing application code.

## Day 1 – Project Introduction and Proposal

Tasks:
- Understand the purpose of the application.
- Identify the rental housing problem.
- Write the problem statement.
- Define the general objective.
- Define specific objectives.
- Identify target users.
- Define the project scope.
- Select the technology stack.
- Confirm the initial target market: selected cities in Ethiopia.

Deliverable:
- `docs/project-proposal.md`

## Day 2 – User Roles and User Requirements

Tasks:
- Define the renter role.
- Define the landlord role.
- Define the administrator role.
- Identify what each user needs.
- List the activities each user can perform.
- Identify restrictions for each role.
- Define the main user journeys.

Deliverable:
- `docs/user-requirements.md`

## Day 3 – Functional Requirements

Tasks:
- Define registration and login requirements.
- Define user profile requirements.
- Define property publishing requirements.
- Define property editing and deletion requirements.
- Define property search requirements.
- Define property filtering requirements.
- Define inquiry requirements.
- Define viewing request requirements.
- Define admin management requirements.

Deliverable:
- `docs/functional-requirements.md`

## Day 4 – Non-Functional Requirements

Tasks:
- Define security requirements.
- Define performance requirements.
- Define usability requirements.
- Define availability requirements.
- Define responsiveness requirements.
- Define maintainability requirements.
- Define accessibility requirements.
- Define privacy requirements.

Deliverable:
- `docs/non-functional-requirements.md`

## Day 5 – Use Case Analysis

Tasks:
- Identify all system actors.
- Identify major use cases.
- Create renter use cases.
- Create landlord use cases.
- Create administrator use cases.
- Draw the use case diagram.
- Write descriptions of important use cases.

Deliverable:
- `docs/use-case-diagram.png`
- `docs/use-case-descriptions.md`

## Day 6 – System Architecture Design

Tasks:
- Design the overall system architecture.
- Identify frontend responsibilities.
- Identify backend responsibilities.
- Identify database responsibilities.
- Design the client-server communication flow.
- Identify major application modules.
- Draw the system architecture diagram.

Deliverable:
- `docs/system-architecture.md`
- `docs/system-architecture.png`

## Day 7 – Database Planning and Phase Review

Tasks:
- Identify the main database entities.
- Identify relationships between entities.
- Plan the User entity.
- Plan the Property entity.
- Plan the PropertyImage entity.
- Plan the Inquiry entity.
- Plan the Booking or ViewingRequest entity.
- Plan the Review entity.
- Review all Phase 1 documents.

Deliverable:
- `docs/database-design.md`
- Initial ER diagram.

**Phase 1 completion:** Project requirements and initial system design are documented.

---

# PHASE 2: DEVELOPMENT ENVIRONMENT AND PROJECT SETUP

**Duration:** Days 8–14

**Goal:** Prepare the development environment and create the frontend and backend projects.

## Day 8 – Install and Verify Development Tools

Tasks:
- Install or verify Node.js.
- Install or verify npm.
- Install or verify Git.
- Install or verify Visual Studio Code.
- Install PostgreSQL.
- Install a PostgreSQL database client if needed.
- Install useful VS Code extensions.
- Verify all tools using the terminal.

Deliverable:
- Working development environment.

## Day 9 – Create Project Folder and GitHub Repository

Tasks:
- Create the main project folder.
- Open the project in VS Code.
- Create the `client` folder.
- Create the `server` folder.
- Create the `docs` folder.
- Create the root README.
- Initialize Git.
- Create a GitHub repository.
- Make the first commit.
- Push the project to GitHub.

Deliverable:
- Initial GitHub repository.

## Day 10 – Create React Frontend

Tasks:
- Create the React project using Vite.
- Install frontend dependencies.
- Start the development server.
- Understand the React project structure.
- Clean unnecessary starter files.
- Create the initial homepage component.

Deliverable:
- Working React application.

## Day 11 – Create Express Backend

Tasks:
- Initialize the Node.js backend.
- Install Express.
- Create the server entry point.
- Create the Express application.
- Configure a basic API route.
- Add a health-check endpoint.
- Start the backend server.

Deliverable:
- Working Express server.

## Day 12 – Install Core Dependencies

Tasks:
- Install React Router.
- Install Tailwind CSS using its current Vite-compatible setup.
- Install Axios or use the native Fetch API.
- Install Prisma.
- Install PostgreSQL database driver.
- Install dotenv.
- Install bcrypt.
- Install cookie and security middleware.
- Install development tools such as nodemon.

Deliverable:
- Core dependencies installed.

## Day 13 – Organize Frontend and Backend Structure

Tasks:
- Create frontend component folders.
- Create frontend page folders.
- Create frontend service folders.
- Create backend route folders.
- Create controller folders.
- Create service folders.
- Create middleware folders.
- Create configuration folders.
- Create utility folders.

Deliverable:
- Organized project structure.

## Day 14 – Environment Configuration and Git Workflow

Tasks:
- Create `.env` files.
- Create `.env.example` files.
- Configure `.gitignore`.
- Protect secrets and credentials.
- Configure frontend and backend environment variables.
- Create a development branch.
- Practice Git add, commit, pull, and push.
- Review Phase 2.

Deliverable:
- Configured development environment and Git workflow.

---

# PHASE 3: DATABASE DESIGN AND IMPLEMENTATION

**Duration:** Days 15–21

**Goal:** Design and create the PostgreSQL database using Prisma.

## Day 15 – PostgreSQL Database Creation

Tasks:
- Start PostgreSQL.
- Create the project database.
- Connect to the database.
- Understand database users and permissions.
- Test database connectivity.

Deliverable:
- PostgreSQL database created.

## Day 16 – Prisma Setup

Tasks:
- Initialize Prisma in the backend.
- Configure the database connection.
- Understand Prisma schema.
- Connect Prisma to PostgreSQL.
- Run the first database connection test.

Deliverable:
- Prisma connected to PostgreSQL.

## Day 17 – User and Authentication Models

Tasks:
- Design the User model.
- Add name and email fields.
- Add password hash field.
- Add user role.
- Add account status.
- Add timestamps.
- Define role values: RENTER, LANDLORD, ADMIN.
- Create the first migration.

Deliverable:
- User database model.

## Day 18 – Property Models

Tasks:
- Design the Property model.
- Add property title.
- Add description.
- Add price.
- Add property type.
- Add bedrooms and bathrooms.
- Add city and address.
- Add latitude and longitude.
- Add availability status.
- Connect properties to landlords.

Deliverable:
- Property database model.

## Day 19 – Property Images and Inquiries

Tasks:
- Create PropertyImage model.
- Define image relationships.
- Create Inquiry model.
- Define renter and landlord relationships.
- Define inquiry status.
- Create and run migrations.

Deliverable:
- Property image and inquiry models.

## Day 20 – Viewing Requests and Reviews

Tasks:
- Create ViewingRequest model.
- Add requested viewing date and status.
- Connect renter and property.
- Create Review model if reviews are included in the MVP.
- Define relationships and constraints.
- Create migrations.

Deliverable:
- Viewing request and review models.

## Day 21 – Database Relationships and Testing

Tasks:
- Review all models.
- Verify one-to-many relationships.
- Verify foreign keys.
- Add useful indexes.
- Test database queries.
- Check migration history.
- Create an ER diagram.
- Review Phase 3.

Deliverable:
- Complete initial database schema.

---

# PHASE 4: BACKEND FOUNDATION AND AUTHENTICATION

**Duration:** Days 22–28

**Goal:** Build the backend foundation and secure user authentication.

## Day 22 – Express Application Configuration

Tasks:
- Configure Express.
- Add JSON parsing.
- Configure CORS.
- Add centralized error handling.
- Add request logging.
- Create API versioning.
- Create a health-check endpoint.

Deliverable:
- Backend application foundation.

## Day 23 – User Registration API

Tasks:
- Create the registration route.
- Create the registration controller.
- Validate user input.
- Check duplicate email addresses.
- Hash passwords using bcrypt.
- Save users in PostgreSQL.
- Test registration using an API client.

Deliverable:
- Working registration API.

## Day 24 – User Login API

Tasks:
- Create the login route.
- Validate email and password.
- Verify password hashes.
- Create secure authentication sessions.
- Configure HTTP-only cookies.
- Handle invalid credentials.
- Test login.

Deliverable:
- Working login API.

## Day 25 – Authentication Middleware

Tasks:
- Implement authentication middleware.
- Identify authenticated users.
- Protect private routes.
- Implement role-based authorization.
- Add ownership-checking principles.
- Test protected routes.

Deliverable:
- Authentication and authorization middleware.

## Day 26 – Logout and Current User API

Tasks:
- Implement logout.
- Clear authentication cookies.
- Implement the current-user endpoint.
- Return safe user profile information.
- Test login and logout flows.

Deliverable:
- Complete basic authentication flow.

## Day 27 – User Profile APIs

Tasks:
- Create profile retrieval endpoint.
- Create profile update endpoint.
- Validate profile updates.
- Prevent unauthorized profile changes.
- Test profile functionality.

Deliverable:
- User profile API.

## Day 28 – Authentication Testing and Review

Tasks:
- Test registration.
- Test login.
- Test logout.
- Test invalid passwords.
- Test duplicate accounts.
- Test role permissions.
- Test protected routes.
- Fix authentication errors.
- Review Phase 4.

Deliverable:
- Tested authentication module.

---

# PHASE 5: PROPERTY, SEARCH, INQUIRY, AND VIEWING APIs

**Duration:** Days 29–35

**Goal:** Implement the main business functionality of the platform.

## Day 29 – Create Property API

Tasks:
- Create property routes.
- Create property controllers.
- Validate property information.
- Allow authorized landlords to publish listings.
- Connect properties to landlord accounts.
- Test property creation.

Deliverable:
- Property creation API.

## Day 30 – Read Property APIs

Tasks:
- Retrieve all properties.
- Retrieve property details by ID.
- Include landlord information where appropriate.
- Include property images.
- Handle properties that do not exist.
- Test property retrieval.

Deliverable:
- Property listing and detail APIs.

## Day 31 – Update and Delete Property APIs

Tasks:
- Implement property updates.
- Implement property deletion or archiving.
- Verify landlord ownership.
- Prevent unauthorized modifications.
- Validate updated fields.
- Test property management.

Deliverable:
- Property CRUD functionality.

## Day 32 – Property Search and Filters

Tasks:
- Search by city.
- Search by location.
- Filter by minimum and maximum price.
- Filter by property type.
- Filter by bedrooms and bathrooms.
- Add sorting.
- Add pagination.
- Validate search parameters.

Deliverable:
- Property search API.

## Day 33 – Inquiry API

Tasks:
- Allow renters to contact landlords.
- Create inquiry records.
- Validate inquiry information.
- Prevent unauthorized inquiry access.
- Allow renters to view their inquiries.
- Test inquiry creation.

Deliverable:
- Inquiry API.

## Day 34 – Landlord Inquiry Management

Tasks:
- Allow landlords to view inquiries for their properties.
- Implement inquiry status updates.
- Restrict access to the relevant landlord.
- Test inquiry management.

Deliverable:
- Landlord inquiry management API.

## Day 35 – Viewing Request API and Backend Review

Tasks:
- Create viewing request endpoint.
- Validate requested viewing dates.
- Allow renters to view their requests.
- Allow landlords to manage requests.
- Implement request status updates.
- Test all major backend endpoints.
- Review Phase 5.

Deliverable:
- Main backend functionality completed.

---

# PHASE 6: FRONTEND FOUNDATION

**Duration:** Days 36–42

**Goal:** Build the frontend structure and initial user interface.

## Day 36 – Tailwind CSS and Global Styling

Tasks:
- Configure Tailwind CSS.
- Set global styles.
- Define application colors.
- Define typography.
- Configure responsive breakpoints.
- Create a consistent design system.

Deliverable:
- Frontend styling foundation.

## Day 37 – Reusable Components

Tasks:
- Create Navbar.
- Create Footer.
- Create Button.
- Create Input.
- Create Card.
- Create Loading component.
- Create reusable property card.

Deliverable:
- Reusable UI components.

## Day 38 – Homepage Design

Tasks:
- Create the homepage.
- Add a hero section.
- Add a property search section.
- Add featured property cards.
- Add property categories.
- Add a call-to-action section.
- Make the homepage responsive.

Deliverable:
- Initial homepage.

## Day 39 – Registration and Login Pages

Tasks:
- Create registration page.
- Create login page.
- Add form validation.
- Display error messages.
- Add loading states.
- Connect forms to authentication APIs.

Deliverable:
- Registration and login interface.

## Day 40 – Frontend Authentication Integration

Tasks:
- Connect login to backend.
- Connect registration to backend.
- Retrieve current user.
- Implement protected frontend routes.
- Implement role-aware navigation.
- Handle logout.

Deliverable:
- Frontend authentication flow.

## Day 41 – Property Listing Page

Tasks:
- Create property listing page.
- Fetch properties from the backend.
- Display property cards.
- Display prices and locations.
- Add loading states.
- Add empty states.
- Add error handling.

Deliverable:
- Property listing interface.

## Day 42 – Property Details Page

Tasks:
- Create property details page.
- Display property description.
- Display images.
- Display price and features.
- Display location.
- Add landlord contact information.
- Add inquiry action.
- Review Phase 6.

Deliverable:
- Initial renter-facing frontend.

---

# PHASE 7: PROPERTY SEARCH AND LANDLORD DASHBOARD

**Duration:** Days 43–49

**Goal:** Build search functionality and the landlord property management interface.

## Day 43 – Search Interface

Tasks:
- Create search input.
- Add city selection.
- Add location search.
- Connect search interface to backend.
- Display matching results.

Deliverable:
- Property search interface.

## Day 44 – Property Filters

Tasks:
- Add minimum price.
- Add maximum price.
- Add property type.
- Add bedroom filter.
- Add bathroom filter.
- Apply multiple filters together.
- Test filter combinations.

Deliverable:
- Property filtering interface.

## Day 45 – Sorting and Pagination

Tasks:
- Add lowest-price sorting.
- Add highest-price sorting.
- Add newest-listing sorting.
- Implement pagination.
- Preserve search filters when changing pages.
- Test results.

Deliverable:
- Complete search experience.

## Day 46 – Landlord Dashboard

Tasks:
- Create landlord dashboard.
- Display total properties.
- Display active listings.
- Display pending inquiries.
- Display viewing requests.
- Create dashboard navigation.

Deliverable:
- Landlord dashboard foundation.

## Day 47 – Add Property Interface

Tasks:
- Create add-property form.
- Add property title and description.
- Add price and property type.
- Add bedrooms and bathrooms.
- Add city and address.
- Add location coordinates when available.
- Connect form to backend.

Deliverable:
- Property publishing interface.

## Day 48 – Edit and Delete Property Interface

Tasks:
- Create edit-property page.
- Load existing property information.
- Update property information.
- Add confirmation before deletion.
- Restrict management to authorized landlords.
- Test property management.

Deliverable:
- Landlord property management interface.

## Day 49 – Landlord Dashboard Review

Tasks:
- Display landlord properties.
- Display inquiry information.
- Display viewing requests.
- Test dashboard permissions.
- Improve responsive design.
- Fix UI errors.
- Review Phase 7.

Deliverable:
- Functional landlord dashboard.

---

# PHASE 8: IMAGES, MAPS, AND RENTER FEATURES

**Duration:** Days 50–56

**Goal:** Improve property discovery with image uploads, maps, and renter tools.

## Day 50 – Cloudinary Setup

Tasks:
- Create a Cloudinary account.
- Configure environment variables.
- Understand secure image uploads.
- Configure backend upload handling.
- Protect upload endpoints.

Deliverable:
- Cloud image storage configuration.

## Day 51 – Property Image Upload

Tasks:
- Upload property images.
- Validate image file types.
- Set file-size limits.
- Associate images with properties.
- Save image URLs in the database.
- Test uploads.

Deliverable:
- Property image upload functionality.

## Day 52 – Property Image Gallery

Tasks:
- Display property images.
- Create an image gallery.
- Add image navigation.
- Display a main property image.
- Handle missing images.
- Improve image presentation.

Deliverable:
- Property image gallery.

## Day 53 – Map Integration

Tasks:
- Install Leaflet.
- Configure OpenStreetMap.
- Display an interactive map.
- Display property markers.
- Show property location information.
- Test map responsiveness.

Deliverable:
- Interactive property map.

## Day 54 – Map and Location Search

Tasks:
- Connect property coordinates to maps.
- Display markers for available properties.
- Allow users to inspect locations.
- Connect map selection with property results.
- Validate location data.

Deliverable:
- Map-based property discovery.

## Day 55 – Renter Dashboard

Tasks:
- Create renter dashboard.
- Display renter profile.
- Display submitted inquiries.
- Display viewing requests.
- Add saved-property functionality if included in the MVP.
- Display request statuses.

Deliverable:
- Renter dashboard.

## Day 56 – Renter Inquiry and Viewing Features

Tasks:
- Create inquiry form.
- Connect inquiry form to backend.
- Create viewing request form.
- Display submission confirmation.
- Display inquiry and viewing statuses.
- Test renter workflows.
- Review Phase 8.

Deliverable:
- Main renter functionality completed.

---

# PHASE 9: ADMIN DASHBOARD AND SYSTEM INTEGRATION

**Duration:** Days 57–63

**Goal:** Build administrative tools and connect all application modules.

## Day 57 – Admin Dashboard Foundation

Tasks:
- Create admin dashboard layout.
- Add dashboard navigation.
- Display application statistics.
- Protect admin routes.
- Test admin access.

Deliverable:
- Admin dashboard foundation.

## Day 58 – User Management

Tasks:
- Display registered users.
- View user details.
- Manage user account status.
- Restrict administrative actions.
- Add pagination.
- Test user management.

Deliverable:
- User management module.

## Day 59 – Property Moderation

Tasks:
- Display property listings.
- Review property information.
- Approve or reject listings if moderation is enabled.
- Handle inappropriate listings.
- Record listing status changes.
- Test moderation permissions.

Deliverable:
- Property moderation module.

## Day 60 – Reports and Platform Monitoring

Tasks:
- Allow users to report suspicious listings or activity.
- Display reports to administrators.
- Manage report statuses.
- Create basic platform statistics.
- Test reporting workflows.

Deliverable:
- Reporting and monitoring module.

## Day 61 – Notifications

Tasks:
- Identify important notification events.
- Create notification records if included in the MVP.
- Notify users about inquiry updates.
- Notify users about viewing request updates.
- Display notifications in dashboards.

Deliverable:
- Basic notification functionality.

## Day 62 – Full Frontend and Backend Integration

Tasks:
- Connect all frontend pages to backend APIs.
- Test authentication across modules.
- Test property creation and search.
- Test inquiries.
- Test viewing requests.
- Test dashboards.
- Fix integration errors.

Deliverable:
- Integrated application.

## Day 63 – System Review

Tasks:
- Review all modules.
- Test renter workflows.
- Test landlord workflows.
- Test administrator workflows.
- Check role permissions.
- Fix major bugs.
- Review Phase 9.

Deliverable:
- Feature-complete MVP candidate.

---

# PHASE 10: TESTING AND QUALITY ASSURANCE

**Duration:** Days 64–70

**Goal:** Verify that the application works correctly, securely, and consistently.

## Day 64 – Testing Setup

Tasks:
- Choose and configure testing tools.
- Configure backend tests.
- Configure frontend tests.
- Prepare test environment variables.
- Prepare test database.
- Document test commands.

Deliverable:
- Testing environment.

## Day 65 – Authentication Testing

Tasks:
- Test registration.
- Test login.
- Test logout.
- Test invalid credentials.
- Test protected routes.
- Test role permissions.
- Test session expiration and cookie behavior.

Deliverable:
- Authentication test suite.

## Day 66 – Property API Testing

Tasks:
- Test property creation.
- Test property retrieval.
- Test property updates.
- Test property deletion.
- Test ownership restrictions.
- Test invalid property data.

Deliverable:
- Property API test suite.

## Day 67 – Search and Inquiry Testing

Tasks:
- Test city search.
- Test price filtering.
- Test property type filtering.
- Test pagination.
- Test inquiry creation.
- Test inquiry permissions.
- Test viewing requests.

Deliverable:
- Search and communication test suite.

## Day 68 – Frontend Component Testing

Tasks:
- Test reusable components.
- Test registration forms.
- Test login forms.
- Test property cards.
- Test search controls.
- Test dashboard components.
- Test error and loading states.

Deliverable:
- Frontend test suite.

## Day 69 – End-to-End Testing

Tasks:
- Test complete renter registration and search journey.
- Test landlord registration and property publishing journey.
- Test inquiry and viewing request journeys.
- Test administrator workflows.
- Test navigation between pages.

Deliverable:
- End-to-end test results.

## Day 70 – Responsive Design and Security Review

Tasks:
- Test desktop layouts.
- Test tablet layouts.
- Test mobile layouts.
- Check input validation.
- Check authorization.
- Check secure cookie settings.
- Check CORS configuration.
- Check rate limiting.
- Review dependency vulnerabilities.
- Fix high-priority issues.

Deliverable:
- Tested and improved application.

---

# PHASE 11: DEPLOYMENT AND PRODUCTION CONFIGURATION

**Duration:** Days 71–77

**Goal:** Publish the application online and configure production services.

## Day 71 – Production Preparation

Tasks:
- Review production environment variables.
- Remove development-only settings.
- Check database configuration.
- Check API configuration.
- Prepare production build.
- Review security settings.

Deliverable:
- Production-ready configuration.

## Day 72 – Production Database Setup

Tasks:
- Choose a managed PostgreSQL provider.
- Create a production database.
- Configure secure database credentials.
- Configure Prisma for production.
- Run production migrations.
- Verify database connectivity.

Deliverable:
- Hosted PostgreSQL database.

## Day 73 – Backend Deployment

Tasks:
- Prepare the backend for deployment.
- Connect GitHub repository to Render.
- Configure build and start commands.
- Configure environment variables.
- Deploy the backend.
- Test the health-check endpoint.

Deliverable:
- Live backend API.

## Day 74 – Frontend Deployment

Tasks:
- Prepare the React production build.
- Connect the frontend to Vercel.
- Configure the frontend API URL.
- Deploy the frontend.
- Test the deployed website.

Deliverable:
- Live frontend application.

## Day 75 – Frontend and Backend Connection

Tasks:
- Connect frontend to production API.
- Configure allowed CORS origins.
- Configure secure cookie behavior.
- Verify authentication.
- Test property search.
- Test property publishing.
- Test inquiry functionality.

Deliverable:
- Connected production application.

## Day 76 – Domain, HTTPS, and Production Testing

Tasks:
- Configure a domain if available.
- Verify HTTPS.
- Test login and logout.
- Test all major pages.
- Test image uploads.
- Test map functionality.
- Check production logs.
- Fix deployment issues.

Deliverable:
- Publicly accessible application.

## Day 77 – Production Review

Tasks:
- Review application performance.
- Review security settings.
- Test mobile usability.
- Verify database migrations.
- Verify production environment variables.
- Test important user workflows.
- Review Phase 11.

Deliverable:
- Stable production release candidate.

---

# PHASE 12: CI/CD, OPTIMIZATION, DOCUMENTATION, AND FINAL RELEASE

**Duration:** Days 78–84

**Goal:** Improve the application, automate deployment workflows, and prepare the final project presentation.

## Day 78 – GitHub Actions Setup

Tasks:
- Understand GitHub Actions.
- Create a workflow file.
- Configure dependency installation.
- Configure automated tests.
- Configure frontend build checks.
- Configure backend checks.

Deliverable:
- Initial CI pipeline.

## Day 79 – Automated Deployment Workflow

Tasks:
- Review deployment triggers.
- Configure safe deployment workflows.
- Test deployments after approved changes.
- Verify failed builds do not publish broken releases.
- Document deployment procedures.

Deliverable:
- CI/CD workflow.

## Day 80 – Frontend Performance Optimization

Tasks:
- Optimize images.
- Review unnecessary component rendering.
- Use lazy loading where appropriate.
- Improve page loading.
- Review bundle size.
- Improve responsive performance.

Deliverable:
- Optimized frontend.

## Day 81 – Backend and Database Optimization

Tasks:
- Review database queries.
- Add missing indexes where justified.
- Improve pagination.
- Review API response sizes.
- Add appropriate error handling.
- Review backend performance.

Deliverable:
- Optimized backend and database.

## Day 82 – Final Security and Reliability Review

Tasks:
- Review authentication security.
- Review role permissions.
- Review ownership checks.
- Review input validation.
- Review file upload restrictions.
- Review rate limits.
- Configure database backup procedures.
- Review logging and error handling.
- Confirm no secrets are committed to GitHub.

Deliverable:
- Final security and reliability checklist.

## Day 83 – Documentation and Final Presentation

Tasks:
- Complete the project README.
- Document installation instructions.
- Document environment variables.
- Document API endpoints.
- Add screenshots.
- Add architecture diagrams.
- Add ER diagram.
- Document testing procedures.
- Prepare a project demonstration.
- Prepare presentation slides if required.

Deliverable:
- Complete project documentation.

## Day 84 – Final Release and Project Evaluation

Tasks:
- Perform final application testing.
- Verify all MVP features.
- Fix remaining critical bugs.
- Verify frontend deployment.
- Verify backend deployment.
- Verify database connection.
- Verify GitHub repository.
- Create a release tag.
- Prepare final project demonstration.
- Evaluate the completed project.
- Write future improvement recommendations.

Deliverable:
- Completed Home Rental and House Finder Web Application.

---

# 5. Recommended Project Folder Structure

The project will use a monorepo structure.

```text
home-rental-platform/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── features/
│       ├── hooks/
│       ├── services/
│       ├── context/
│       ├── routes/
│       └── utils/
│
├── server/
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   │
│   └── tests/
│
├── docs/
│   ├── project-proposal.md
│   ├── user-requirements.md
│   ├── functional-requirements.md
│   ├── non-functional-requirements.md
│   ├── use-case-descriptions.md
│   ├── system-architecture.md
│   └── database-design.md
│
├── .gitignore
└── README.md
```

---

# 6. Main Application Modules

## Authentication Module
- User registration
- User login
- User logout
- User profile
- Role-based authorization

## Property Management Module
- Add properties
- Edit properties
- Delete or archive properties
- Upload property images
- Manage listing status

## Property Discovery Module
- View available properties
- Search by city and location
- Filter by price
- Filter by property type
- Filter by bedrooms and bathrooms
- Sort and paginate results
- View property maps

## Communication Module
- Submit inquiries
- View inquiry history
- Manage inquiries
- Request property viewings
- Manage viewing requests

## Renter Dashboard
- View profile
- View inquiries
- View viewing requests
- Manage saved properties if included

## Landlord Dashboard
- Manage properties
- View inquiries
- Manage viewing requests
- View listing statistics

## Admin Module
- Manage users
- Review property listings
- Handle reports
- Monitor platform activity

---

# 7. Core API Endpoint Plan

All APIs will use the `/api/v1` prefix.

| Module | Method | Endpoint |
|---|---|---|
| Auth | POST | `/api/v1/auth/register` |
| Auth | POST | `/api/v1/auth/login` |
| Auth | POST | `/api/v1/auth/logout` |
| Auth | GET | `/api/v1/auth/me` |
| Properties | GET | `/api/v1/properties` |
| Properties | GET | `/api/v1/properties/:id` |
| Properties | POST | `/api/v1/properties` |
| Properties | PUT | `/api/v1/properties/:id` |
| Properties | DELETE | `/api/v1/properties/:id` |
| Inquiries | POST | `/api/v1/inquiries` |
| Inquiries | GET | `/api/v1/inquiries/my` |
| Inquiries | GET | `/api/v1/landlord/inquiries` |
| Inquiries | PATCH | `/api/v1/inquiries/:id/status` |
| Viewing Requests | POST | `/api/v1/viewing-requests` |
| Viewing Requests | GET | `/api/v1/viewing-requests/my` |
| Viewing Requests | PATCH | `/api/v1/viewing-requests/:id/status` |

Additional endpoints will be designed as the requirements become more detailed.

---

# 8. Daily Development Rules

Follow these rules throughout the 84 days:

1. Work on one day's objectives at a time.
2. Understand the concept before writing code.
3. Follow the planned folder structure.
4. Write clean and readable code.
5. Use meaningful variable and function names.
6. Test each feature before moving forward.
7. Fix important errors before adding more features.
8. Keep documentation updated.
9. Commit working changes to GitHub regularly.
10. Never upload `.env` files, passwords, API keys, or database credentials.
11. Use feature branches for significant development tasks.
12. Review completed work at the end of every week.

## Suggested Daily Schedule

| Time | Activity |
|---|---|
| 08:00–09:00 | Learn the day's concepts |
| 09:00–11:00 | Implement the first tasks |
| 11:00–11:30 | Break |
| 11:30–13:00 | Continue development |
| 13:00–14:00 | Lunch |
| 14:00–15:00 | Testing, debugging, and GitHub commit |

The schedule can be adjusted depending on the difficulty of the day's tasks.

---

# 9. Daily Completion Checklist

At the end of each day, verify:

- [ ] I understand today's objectives.
- [ ] I completed the planned tasks.
- [ ] I tested the work.
- [ ] I fixed important errors.
- [ ] I updated the relevant documentation.
- [ ] I committed my changes to GitHub.
- [ ] I understand what I need to do tomorrow.

Do not mark a day complete just because the code has been written. Make sure the feature or document works as expected.

---

# 10. Git and GitHub Workflow

Use clear commit messages.

Examples:

```bash
git add .
git commit -m "docs: add project proposal"
git commit -m "feat: implement user registration"
git commit -m "feat: add property search"
git commit -m "fix: correct property filter"
git commit -m "test: add authentication tests"
git push
```

Recommended commit prefixes:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `test:` Testing
- `refactor:` Code improvement
- `style:` Formatting and styling
- `chore:` Configuration and maintenance

---

# 11. MVP Features and Future Improvements

## Minimum Viable Product (MVP)

The first release should prioritize:

- User registration and login.
- Renter, landlord, and administrator roles.
- Landlord property management.
- Property image uploads.
- Property search and filtering.
- Property detail pages.
- Interactive maps.
- Renter inquiries.
- Property viewing requests.
- Renter and landlord dashboards.
- Basic administrator management.

## Future Improvements

After the MVP is stable, consider:

- Real-time messaging.
- Email notifications.
- Advanced geographic search.
- Reviews and ratings.
- Property availability calendars.
- Multilingual support, including Amharic.
- Payment integration.
- Rental agreement management.
- Landlord and property verification.
- AI-powered property recommendations.
- Mobile application.

Future features should not delay the completion of the core application.

---

# 12. Final Project Success Criteria

The project will be considered successfully completed when:

- The frontend is accessible online.
- The backend API is deployed and working.
- PostgreSQL is connected successfully.
- Users can register and log in securely.
- Landlords can publish and manage properties.
- Renters can search and filter properties.
- Property details and images display correctly.
- Property locations appear on maps.
- Renters can contact landlords.
- Renters can request property viewings.
- Dashboards work according to user roles.
- Administrators can manage platform activity.
- Major features have been tested.
- The application works on desktop and mobile screens.
- Project documentation is complete.
- Source code is available in GitHub.

---

# 13. Our Development Commitment

We will develop this application step by step, following the 84-day roadmap.

For each development day, we will:

1. Explain the day's objectives.
2. Explain the concepts needed.
3. Give step-by-step instructions.
4. Provide the required code when applicable.
5. Explain where each file should be created.
6. Explain how to run and test the work.
7. Troubleshoot errors.
8. Identify the expected deliverable.
9. Prepare for the next day.

**Important:** We will not rush through the roadmap. If a task takes longer than one day, we will finish it properly before moving forward.

---

# Project Status

**Current Phase:** Phase 1 – Requirements and Project Planning

**Current Target Market:** Selected cities in Ethiopia

**Roadmap Duration:** 84 Days

**Project Status:** In Progress

**Next Task:** Day 2 – User Roles and User Requirements
