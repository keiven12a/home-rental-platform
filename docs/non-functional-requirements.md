# Day 4 – Non-Functional Requirements Specification

## Home Rental and House Finder Web Application

**Project Name:** Home Rental and House Finder Web Application  
**Document Name:** Non-Functional Requirements Specification  
**Document Version:** 1.0  
**Development Duration:** 84 Days  
**Target Market:** Selected Cities in Ethiopia  

### Technology Stack

| Component | Technology |
|---|---|
| Frontend | React + Vite |
| Styling | Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | Secure cookie-based authentication |
| Password Hashing | bcrypt |
| API Architecture | REST API |
| Image Storage | Cloudinary |
| Maps | Leaflet + OpenStreetMap |
| Testing | Vitest, Supertest, React Testing Library, Playwright |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Database Hosting | Neon or Render PostgreSQL |

---

# 1. Introduction

## 1.1 Purpose

This document defines the non-functional requirements of the Home Rental and House Finder Web Application.

Non-functional requirements describe the quality attributes, performance expectations, security standards, and operational characteristics that the application must satisfy.

They explain how well the system should operate rather than describing individual business functions.

## 1.2 Project Overview

The Home Rental and House Finder Web Application is designed to connect renters with landlords through an online rental property platform.

The application will allow renters to find available rental properties, search by location, view property details, submit inquiries, and request property viewings.

Landlords will be able to publish and manage property listings, upload property images, and manage renter inquiries and viewing requests.

Administrators will manage users, monitor property listings, and oversee platform activities.

The first release will target selected cities in Ethiopia.

## 1.3 Purpose of Non-Functional Requirements

The main purposes are to:

- Protect user accounts and personal information.
- Ensure acceptable application performance.
- Provide a simple and understandable interface.
- Maintain reliable access to the application.
- Support different screen sizes and devices.
- Make the software easier to maintain and improve.
- Support users with different accessibility needs.
- Protect user privacy and personal data.

## 1.4 Requirement Identification

The following prefixes are used:

| Prefix | Requirement Category |
|---|---|
| NFR-SEC | Security |
| NFR-PERF | Performance |
| NFR-USE | Usability |
| NFR-AVL | Availability |
| NFR-RESP | Responsiveness |
| NFR-MAIN | Maintainability |
| NFR-ACC | Accessibility |
| NFR-PRIV | Privacy |

---

# 2. Security Requirements

Security is important because the application stores user account information, property information, and private communication between renters and landlords.

The system must protect against unauthorized access, account misuse, and common web application vulnerabilities.

## 2.1 Authentication Security

**NFR-SEC-001 – Password Hashing**

The system shall store passwords using a secure password-hashing algorithm such as bcrypt. Plain-text passwords shall never be stored.

**NFR-SEC-002 – Secure Authentication**

The system shall use secure authentication sessions to identify authenticated users.

**NFR-SEC-003 – Secure Cookies**

Authentication cookies shall use appropriate security attributes, including:

- HttpOnly
- Secure in production
- SameSite

**NFR-SEC-004 – Password Requirements**

The system shall enforce reasonable password-strength requirements during account registration and password changes.

**NFR-SEC-005 – Login Protection**

The system shall implement rate limiting or equivalent protections to reduce repeated automated login attempts.

## 2.2 Authorization Security

**NFR-SEC-006 – Role-Based Access Control**

The system shall enforce access permissions according to user roles: RENTER, LANDLORD, and ADMIN.

**NFR-SEC-007 – Ownership Verification**

The backend shall verify that a landlord owns a property before allowing that landlord to modify or archive it.

**NFR-SEC-008 – Protected Administrator Functions**

Administrator functions shall only be accessible to authorized administrator accounts.

**NFR-SEC-009 – Private Resource Protection**

Users shall not access another user's private inquiries, viewing requests, or profile information without permission.

**NFR-SEC-010 – Backend Authorization**

The backend shall independently verify permissions for protected operations. It shall not rely only on frontend controls or information supplied by the browser.

## 2.3 Application Security

**NFR-SEC-011 – Input Validation**

The backend shall validate and sanitize appropriate user inputs before processing or storing them.

**NFR-SEC-012 – SQL Injection Protection**

The application shall use safe database queries through Prisma and shall avoid unsafe construction of SQL queries from user input.

**NFR-SEC-013 – Cross-Site Scripting Protection**

The application shall handle user-generated content safely to reduce cross-site scripting (XSS) risks.

**NFR-SEC-014 – Cross-Site Request Forgery Protection**

The application shall implement appropriate CSRF protection for state-changing requests that use cookie-based authentication.

**NFR-SEC-015 – Secure Communication**

The production application shall use HTTPS to protect information transmitted between the browser and the server.

**NFR-SEC-016 – File Upload Security**

The application shall validate uploaded images by checking permitted file types, file sizes, and other appropriate restrictions.

**NFR-SEC-017 – Environment Variables**

Database credentials, API keys, authentication secrets, and other sensitive configuration values shall be stored securely in environment variables or an appropriate secrets-management system.

**NFR-SEC-018 – Error Handling**

The application shall avoid exposing passwords, database credentials, stack traces, or other sensitive technical information in user-facing error messages.

**NFR-SEC-019 – Dependency Security**

The development team shall periodically review and update project dependencies to address known security vulnerabilities.

**NFR-SEC-020 – Security Testing**

The application shall undergo security checks before production deployment, including authentication, authorization, input validation, and access-control testing.

---

# 3. Performance Requirements

Performance describes how quickly and efficiently the application responds to user actions.

The application should provide a smooth experience when searching for properties, opening property details, submitting inquiries, and managing listings.

## 3.1 Response Time

**NFR-PERF-001 – API Response Time**

Under normal expected operating conditions, at least 95% of standard API requests should complete within 2 seconds.

This target excludes large file uploads and delays caused by external services.

**NFR-PERF-002 – Property Search Speed**

The system should return property search results within 2 seconds under normal expected operating conditions.

**NFR-PERF-003 – Page Loading**

The application should load its main pages efficiently and avoid unnecessary delays.

**NFR-PERF-004 – User Interaction**

Common interactions such as opening navigation menus, applying filters, and displaying form validation messages should respond without noticeable delay.

## 3.2 Database Performance

**NFR-PERF-005 – Efficient Database Queries**

The backend shall use efficient database queries to retrieve and update application information.

**NFR-PERF-006 – Database Indexing**

The database shall use appropriate indexes for frequently searched or filtered fields, such as property city, price, property type, listing status, and relevant relationship fields.

**NFR-PERF-007 – Pagination**

The system shall use pagination or controlled loading for property listings and other large result collections.

**NFR-PERF-008 – Data Retrieval**

The application shall retrieve only the information needed for each operation rather than unnecessarily loading entire database records.

## 3.3 Image Performance

**NFR-PERF-009 – Image Optimization**

Property images shall be optimized to reduce file sizes and improve loading speed.

**NFR-PERF-010 – Image Loading**

The frontend should use appropriate image-loading techniques, such as lazy loading for images outside the visible area.

**NFR-PERF-011 – Image Dimensions**

The application should use suitable image dimensions and formats for property cards and property detail pages.

## 3.4 Performance Measurement

**NFR-PERF-012 – Performance Testing**

The development team shall test important pages and API endpoints before deployment.

**NFR-PERF-013 – Performance Monitoring**

The deployed application should be monitored for unusually slow responses and performance problems.

---

# 4. Usability Requirements

Usability describes how easily users can understand and operate the application.

The application must be understandable for renters, landlords, and administrators with different levels of technical experience.

## 4.1 User Interface

**NFR-USE-001 – Simple Interface**

The system shall provide a simple, clear, and understandable user interface.

**NFR-USE-002 – Consistent Design**

The application shall use consistent colors, typography, buttons, spacing, and navigation patterns.

**NFR-USE-003 – Clear Navigation**

The application shall provide clear navigation to important sections.

**NFR-USE-004 – Role-Based Dashboard**

The application shall provide relevant dashboard information according to the authenticated user's role.

**NFR-USE-005 – Clear Labels**

Buttons, forms, navigation items, and other interactive elements shall use understandable labels.

## 4.2 Forms and Feedback

**NFR-USE-006 – Form Validation Messages**

The application shall display understandable validation messages when users submit incomplete or invalid information.

**NFR-USE-007 – Operation Feedback**

The application shall provide feedback after important actions, such as successful registration, property publication, inquiry submission, and profile updates.

**NFR-USE-008 – Error Messages**

Error messages shall explain the problem in simple language and, where appropriate, suggest how to correct it.

**NFR-USE-009 – Confirmation for Important Actions**

The application should request confirmation before important destructive actions, such as archiving a property.

## 4.3 User Experience

**NFR-USE-010 – Easy Property Search**

Users shall be able to find the main property search feature easily.

**NFR-USE-011 – Understandable Property Information**

Property listings shall present important information in a clear and organized format.

**NFR-USE-012 – Consistent User Experience**

Similar operations shall follow consistent interaction patterns throughout the application.

**NFR-USE-013 – Empty States**

The application shall display helpful messages when users have no properties, inquiries, or viewing requests.

---

# 5. Availability and Reliability Requirements

Availability describes whether users can access the application when needed.

Reliability describes the application's ability to operate correctly and recover from failures.

## 5.1 System Availability

**NFR-AVL-001 – Application Availability**

The production application should target at least 99% monthly availability, excluding planned maintenance and clearly documented external service interruptions.

This is an initial project target, not a guarantee.

**NFR-AVL-002 – Service Accessibility**

Users should be able to access the application whenever the deployed hosting services are operational.

**NFR-AVL-003 – Maintenance Notification**

The development team should communicate planned maintenance when it may affect application access.

## 5.2 Reliability

**NFR-AVL-004 – Error Recovery**

The application shall handle unexpected errors without unnecessarily crashing the entire system.

**NFR-AVL-005 – Database Reliability**

The application shall handle database connection failures gracefully and provide appropriate error responses.

**NFR-AVL-006 – Data Consistency**

The application shall maintain consistent data when performing related database operations.

**NFR-AVL-007 – Transaction Management**

The backend shall use database transactions where multiple related database operations must succeed or fail together.

## 5.3 Backup and Recovery

**NFR-AVL-008 – Database Backup**

The production database should have regular automated backups when supported by the selected hosting service.

**NFR-AVL-009 – Recovery Testing**

The development team should periodically verify that database backups can be restored.

**NFR-AVL-010 – Recovery Documentation**

The project shall document the basic steps required to restore the database and recover application services.

**NFR-AVL-011 – Recovery Targets**

The initial recovery targets are:

- Recovery Point Objective (RPO): Up to 24 hours of data loss in a major database failure.
- Recovery Time Objective (RTO): Restore the main application service within 8 hours after a major failure.

These are project targets and depend on hosting-provider capabilities and backup configuration.

---

# 6. Responsiveness Requirements

Responsiveness describes the application's ability to adapt its layout to different screen sizes and devices.

The application should work on desktop computers, laptops, tablets, and smartphones.

## 6.1 Device Compatibility

**NFR-RESP-001 – Desktop Compatibility**

The application shall support modern desktop browsers.

**NFR-RESP-002 – Laptop Compatibility**

The application shall display correctly on common laptop screen sizes.

**NFR-RESP-003 – Tablet Compatibility**

The application shall provide a usable interface on tablet devices.

**NFR-RESP-004 – Mobile Compatibility**

The application shall support common smartphone screen sizes.

## 6.2 Responsive Layout

**NFR-RESP-005 – Flexible Layout**

The application shall use responsive layouts that adjust according to available screen width.

**NFR-RESP-006 – Responsive Navigation**

The navigation menu shall adapt to smaller screens.

**NFR-RESP-007 – Responsive Property Cards**

Property cards and search results shall adjust their layout to fit the available screen size.

**NFR-RESP-008 – Responsive Forms**

Forms shall remain readable and usable on smaller screens.

**NFR-RESP-009 – Responsive Images**

Images shall scale appropriately without unnecessary distortion or horizontal overflow.

**NFR-RESP-010 – Touch-Friendly Controls**

Interactive controls shall be usable with touch input on mobile devices.

## 6.3 Browser Compatibility

**NFR-RESP-011 – Modern Browser Support**

The application shall support recent versions of major browsers, including:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

**NFR-RESP-012 – Consistent Browser Experience**

The application should provide a consistent experience across supported browsers.

---

# 7. Maintainability Requirements

Maintainability describes how easily developers can understand, modify, test, and improve the application.

The project should use organized code and clear development practices.

## 7.1 Code Organization

**NFR-MAIN-001 – Modular Architecture**

The application shall use a modular architecture that separates frontend, backend, database, and application responsibilities.

**NFR-MAIN-002 – Organized Folder Structure**

The project shall follow a clear and consistent folder structure.

**NFR-MAIN-003 – Reusable Components**

The frontend shall use reusable components where appropriate to reduce duplicated code.

**NFR-MAIN-004 – Backend Separation**

The backend shall separate routes, controllers, services, middleware, validation, and configuration responsibilities.

**NFR-MAIN-005 – Consistent Naming**

The development team shall follow consistent naming conventions for files, variables, functions, components, and database models.

## 7.2 Documentation

**NFR-MAIN-006 – Code Documentation**

Important and complex functions shall include useful documentation or comments where necessary.

**NFR-MAIN-007 – API Documentation**

The project shall document its API endpoints, request formats, response formats, and authentication requirements.

**NFR-MAIN-008 – Setup Documentation**

The project shall provide instructions for installing dependencies, configuring environment variables, preparing the database, and running the application.

**NFR-MAIN-009 – Database Documentation**

The project shall maintain database schema documentation and explain important relationships.

## 7.3 Testing and Code Quality

**NFR-MAIN-010 – Automated Testing**

The project shall include automated tests for important application functions.

**NFR-MAIN-011 – Code Quality**

The development team shall use consistent formatting and linting practices.

**NFR-MAIN-012 – Error Logging**

The backend shall record useful application errors without exposing sensitive user information.

**NFR-MAIN-013 – Version Control**

The project shall use Git and GitHub to track code changes.

**NFR-MAIN-014 – Dependency Management**

The project shall maintain dependency files and lockfiles to support reproducible installations.

**NFR-MAIN-015 – Environment Separation**

The project shall separate development and production configuration.

**NFR-MAIN-016 – Maintainable Database Changes**

Database schema changes shall be managed through Prisma migrations.

---

# 8. Accessibility Requirements

Accessibility describes how the application can be used by people with different abilities and assistive technologies.

The application should follow recognized accessibility practices.

The target is WCAG 2.2 Level AA where practical.

## 8.1 Visual Accessibility

**NFR-ACC-001 – Color Contrast**

Text and important interface elements shall provide sufficient contrast for readability.

For normal text, the target contrast ratio shall be at least 4.5:1.

**NFR-ACC-002 – Readable Text**

The application shall use readable fonts and appropriate text sizes.

**NFR-ACC-003 – Information Beyond Color**

The application shall not communicate important information using color alone.

For example, form errors should include text in addition to a red indicator.

**NFR-ACC-004 – Image Alternatives**

Meaningful images shall have appropriate alternative text.

Decorative images should not create unnecessary screen-reader announcements.

## 8.2 Keyboard Accessibility

**NFR-ACC-005 – Keyboard Navigation**

Users shall be able to navigate important application functions using a keyboard.

**NFR-ACC-006 – Visible Focus**

The application shall provide visible focus indicators for interactive elements.

**NFR-ACC-007 – Keyboard Controls**

Interactive elements such as buttons, forms, menus, and dialogs shall support appropriate keyboard operation.

## 8.3 Screen Reader and Forms

**NFR-ACC-008 – Semantic HTML**

The frontend shall use appropriate semantic HTML elements.

**NFR-ACC-009 – Form Labels**

Input fields shall have clear and programmatically associated labels.

**NFR-ACC-010 – Error Identification**

Form errors shall be clearly identified and associated with the relevant fields where practical.

**NFR-ACC-011 – Accessible Navigation**

The application shall provide understandable page headings and navigation structure.

**NFR-ACC-012 – Accessible Dialogs**

Dialogs and modal windows shall support appropriate focus management and keyboard interaction.

## 8.4 Accessibility Testing

**NFR-ACC-013 – Accessibility Checks**

The development team shall perform accessibility checks using automated tools and manual keyboard testing.

---

# 9. Privacy Requirements

Privacy describes how the application collects, stores, uses, and protects personal information.

The system must respect users' privacy and avoid unnecessary collection or exposure of personal data.

## 9.1 Personal Information Protection

**NFR-PRIV-001 – Data Minimization**

The application shall collect only the personal information necessary for its intended functions.

**NFR-PRIV-002 – Private Account Information**

The application shall protect private account information from unauthorized access.

**NFR-PRIV-003 – Password Privacy**

The application shall never display or return stored password hashes through normal application interfaces or API responses.

**NFR-PRIV-004 – Personal Data Access**

Users shall only access personal information that they are authorized to view.

**NFR-PRIV-005 – Contact Information Protection**

The application shall avoid unnecessarily exposing personal contact information.

The visibility of landlord contact details shall follow the platform's defined privacy rules.

## 9.2 Data Handling

**NFR-PRIV-006 – Secure Data Storage**

The application shall store sensitive information securely.

**NFR-PRIV-007 – Secure Data Transmission**

The production application shall transmit sensitive information over HTTPS.

**NFR-PRIV-008 – Data Retention**

The project shall define appropriate retention periods for personal information and application records.

**NFR-PRIV-009 – Account Deletion or Deactivation**

The application should provide a documented process for account deactivation or deletion, subject to legitimate record-retention requirements.

**NFR-PRIV-010 – Data Sharing**

The application shall not share private user information with unrelated third parties without an appropriate purpose and authorization.

## 9.3 Privacy Transparency

**NFR-PRIV-011 – Privacy Information**

The application shall provide users with clear information about the personal data it collects and how that information is used.

**NFR-PRIV-012 – Sensitive Logging Protection**

The application shall avoid storing passwords, authentication tokens, or unnecessary personal information in application logs.

**NFR-PRIV-013 – Property Location Privacy**

The application shall define what property location information is publicly visible and avoid exposing private location details unnecessarily.

**NFR-PRIV-014 – Third-Party Services**

The project shall document relevant third-party services, such as image storage and map services, and consider the information shared with them.

---

# 10. Non-Functional Requirements Summary

| Category | Main Objective | Priority |
|---|---|---|
| Security | Protect accounts and application resources | High |
| Performance | Provide fast and efficient operations | High |
| Usability | Make the system easy to use | High |
| Availability | Keep the application accessible and reliable | High |
| Responsiveness | Support different devices and screen sizes | High |
| Maintainability | Make the software easy to update and maintain | High |
| Accessibility | Support users with different accessibility needs | Medium |
| Privacy | Protect personal information | High |

---

# 11. Proposed Quality Targets

The following targets will guide development and testing.

| Quality Attribute | Initial Target |
|---|---|
| Standard API response time | 95% of requests within 2 seconds under normal expected conditions |
| Property search response | Within 2 seconds under normal expected conditions |
| Monthly availability | At least 99% target |
| Database backup | Daily where supported by hosting |
| Recovery Point Objective | Up to 24 hours |
| Recovery Time Objective | Within 8 hours |
| Supported screen width | From approximately 360 CSS pixels upward |
| Normal text contrast | At least 4.5:1 |
| Accessibility target | WCAG 2.2 Level AA where practical |
| Automated testing | Tests for important business functions |
| Secure production communication | HTTPS |
| Password storage | Secure bcrypt hashing |

These are initial engineering targets. They must be verified through testing and adjusted if actual hosting, infrastructure, or project constraints require it.

---

# 12. Verification and Testing Strategy

Non-functional requirements must be verified during development and before the final release.

| Requirement Area | Verification Method | Example Tool or Approach |
|---|---|---|
| Security | Authentication and authorization tests | Supertest, manual security checks |
| Performance | API and page performance testing | Browser DevTools, Lighthouse |
| Usability | User interaction testing | Manual testing |
| Availability | Uptime monitoring | Hosting provider monitoring |
| Responsiveness | Test different screen sizes | Chrome DevTools |
| Maintainability | Code review and linting | ESLint, Prettier |
| Accessibility | Keyboard and automated checks | Lighthouse, axe |
| Privacy | Review data access and API responses | Manual testing, API tests |

## 12.1 Security Verification

The development team shall verify that:

- Users cannot access protected pages without authentication.
- Renters cannot use landlord-only functions.
- Landlords cannot modify properties belonging to other landlords.
- Non-administrators cannot access administrator functions.
- Passwords are not stored in plain text.
- Sensitive information is not returned unnecessarily by APIs.

## 12.2 Performance Verification

The development team shall verify that:

- Property searches return results within the proposed target.
- Important API endpoints respond efficiently.
- Large property images do not unnecessarily slow page loading.
- Database queries use appropriate indexes.

## 12.3 Responsive Design Verification

The application shall be tested on:

- Desktop screens
- Laptop screens
- Tablet screens
- Smartphone screens

## 12.4 Accessibility Verification

The development team shall check:

- Keyboard navigation
- Visible focus indicators
- Form labels
- Image alternative text
- Color contrast
- Screen-reader-friendly structure

---

# 13. Assumptions and Constraints

The following assumptions and constraints apply to the initial project:

1. The initial release will support selected cities in Ethiopia.
2. The application will be developed as a responsive web application.
3. The initial deployment will use the planned cloud hosting services.
4. Performance and availability depend partly on hosting-provider capabilities and users' internet connections.
5. Third-party services may experience interruptions outside the development team's control.
6. Image upload limits will be defined during implementation.
7. Security and privacy requirements will be reviewed before production deployment.
8. The application will initially focus on the MVP features defined in the project documentation.
9. The application will use English as its initial interface language unless the project scope is updated.
10. Future improvements may introduce additional security, performance, and accessibility requirements.

---

# 14. Conclusion

This document defines the non-functional requirements of the Home Rental and House Finder Web Application.

It establishes the quality expectations for security, performance, usability, availability, responsiveness, maintainability, accessibility, and privacy.

These requirements will guide the design, development, testing, deployment, and maintenance of the application.

The development team should use this document together with the project proposal, user requirements, and functional requirements to ensure that the final application is secure, reliable, accessible, and easy to use.

