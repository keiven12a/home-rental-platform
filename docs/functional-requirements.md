# Day 3 – Functional Requirements Specification

## Home Rental and House Finder Web Application

**Project Name:** Home Rental and House Finder Web Application  
**Document Name:** Functional Requirements Specification  
**Document Version:** 1.0  
**Development Duration:** 84 Days  
**Target Market:** Selected Cities in Ethiopia  
**Frontend:** React + Vite + Tailwind CSS  
**Backend:** Node.js + Express.js  
**Database:** PostgreSQL  
**ORM:** Prisma  
**API Architecture:** REST API  

---

# 1. Introduction

## 1.1 Purpose

This document defines the functional requirements of the Home Rental and House Finder Web Application.

Functional requirements describe the specific operations, services, and features that the application must provide to its users.

This document serves as a reference for developers, testers, project supervisors, and other stakeholders throughout the development process.

## 1.2 Project Overview

The Home Rental and House Finder Web Application is a web-based platform designed to connect people searching for rental properties with landlords who want to publish and manage their properties.

The system allows renters to search for available rental properties, view property details, contact landlords, and request property viewings.

Landlords can register, publish rental properties, upload property images, manage their listings, and respond to renter inquiries and viewing requests.

Administrators can manage users, monitor property listings, review reported content, and maintain the overall operation of the platform.

The initial target market is selected cities in Ethiopia. The supported cities will be finalized during project planning.

## 1.3 Purpose of Functional Requirements

The main purposes of these requirements are to:

- Define what the application must do.
- Identify the functions available to each user role.
- Guide frontend and backend implementation.
- Support database and API design.
- Provide a foundation for software testing.
- Reduce misunderstandings during development.

## 1.4 User Roles

The system has three primary user roles:

1. Renter
2. Landlord
3. Administrator

Each role has different permissions and responsibilities.

---

# 2. Registration and Authentication Requirements

Authentication allows users to access the application securely.

## 2.1 User Registration

**FR-AUTH-001 – User Registration**

The system shall allow new users to create an account.

**FR-AUTH-002 – User Role Selection**

During public registration, users shall be able to register as either a renter or a landlord.

**FR-AUTH-003 – Required Registration Information**

The system shall collect the following information:

- Full name
- Email address
- Password
- Confirm password
- Account role
- Phone number (where required)

**FR-AUTH-004 – Email Uniqueness**

The system shall prevent registration using an email address that is already registered.

**FR-AUTH-005 – Input Validation**

The system shall validate registration information before creating an account.

**FR-AUTH-006 – Password Security**

The system shall securely hash passwords before storing them in the database. Plain-text passwords shall never be stored.

**FR-AUTH-007 – Registration Confirmation**

The system shall inform users whether their registration was successful or unsuccessful.

## 2.2 User Login

**FR-AUTH-008 – User Login**

The system shall allow registered users to log in using their email address and password.

**FR-AUTH-009 – Invalid Login**

The system shall display an appropriate error message when login credentials are incorrect.

**FR-AUTH-010 – Secure Authentication Session**

The system shall establish a secure authenticated session after successful login.

**FR-AUTH-011 – Role-Based Access**

The system shall provide access to features according to the authenticated user's role.

**FR-AUTH-012 – User Logout**

The system shall allow authenticated users to log out securely.

**FR-AUTH-013 – Current User Information**

The system shall allow the frontend to retrieve the authenticated user's basic account information.

**FR-AUTH-014 – Password Recovery**

The system should provide a password recovery process for users who forget their passwords.

**FR-AUTH-015 – Administrator Account Protection**

The public registration process shall not allow users to create administrator accounts.

Administrator accounts shall be created or authorized through a controlled administrative process.

---

# 3. User Profile Requirements

Users shall be able to view and manage their own profile information.

## 3.1 Profile Management

**FR-USER-001 – View Profile**

The system shall allow authenticated users to view their own profile information.

**FR-USER-002 – Update Profile**

The system shall allow users to update their personal information.

**FR-USER-003 – Update Full Name**

The system shall allow users to update their full name.

**FR-USER-004 – Update Phone Number**

The system shall allow users to update their phone number.

**FR-USER-005 – Profile Picture**

The system should allow users to upload or update a profile picture.

**FR-USER-006 – Account Role Display**

The system shall display the user's account role.

**FR-USER-007 – Password Change**

The system shall allow authenticated users to change their password after verifying their current password.

**FR-USER-008 – Profile Access Protection**

The system shall prevent users from viewing or modifying another user's private profile information without authorization.

---

# 4. Property Publishing Requirements

This section defines how landlords publish rental properties.

## 4.1 Create Property Listing

**FR-PROP-001 – Create Property**

The system shall allow authenticated landlords to create rental property listings.

**FR-PROP-002 – Property Title**

The system shall allow landlords to enter a property title.

**FR-PROP-003 – Property Description**

The system shall allow landlords to provide a detailed property description.

**FR-PROP-004 – Property Price**

The system shall allow landlords to enter the rental price.

**FR-PROP-005 – Property Type**

The system shall allow landlords to select a property type, such as:

- Apartment
- House
- Villa
- Studio
- Room
- Other supported types

**FR-PROP-006 – Property Details**

The system shall allow landlords to provide property details, including:

- Number of bedrooms
- Number of bathrooms
- Other available facilities
- Property size, where known

**FR-PROP-007 – Property Location**

The system shall allow landlords to select a supported city in Ethiopia and provide additional location information.

**FR-PROP-008 – Property Address**

The system shall allow landlords to enter an address or location description for their property.

**FR-PROP-009 – Geographic Coordinates**

The system may allow landlords to provide or select geographic coordinates for map display.

**FR-PROP-010 – Property Images**

The system shall allow landlords to upload images of their rental properties.

**FR-PROP-011 – Property Availability**

The system shall allow landlords to indicate whether a property is available for rent.

**FR-PROP-012 – Property Ownership Association**

The system shall associate each property listing with the landlord who created it.

**FR-PROP-013 – Property Information Validation**

The system shall validate required property information before saving a listing.

**FR-PROP-014 – Listing Status**

The system shall maintain a status for each property listing, such as:

- Draft
- Pending approval
- Published
- Unavailable
- Rejected
- Archived

The exact statuses and approval workflow shall be finalized during implementation.

---

# 5. Property Editing and Deletion Requirements

Landlords shall be able to manage their own property listings.

## 5.1 Edit Property

**FR-PROP-015 – View Own Listings**

The system shall allow landlords to view all property listings associated with their accounts.

**FR-PROP-016 – Edit Property Information**

The system shall allow landlords to edit information about their own property listings.

**FR-PROP-017 – Update Property Price**

The system shall allow landlords to update the rental price.

**FR-PROP-018 – Update Property Images**

The system shall allow landlords to add, replace, or remove images associated with their own listings.

**FR-PROP-019 – Update Availability**

The system shall allow landlords to change the availability status of their properties.

## 5.2 Delete or Archive Property

**FR-PROP-020 – Archive Property**

The system shall allow landlords to archive their own property listings.

**FR-PROP-021 – Property Removal**

The system shall provide an authorized process for removing listings that should no longer appear publicly.

**FR-PROP-022 – Ownership Verification**

The system shall verify property ownership before allowing a landlord to edit, archive, or remove a listing.

**FR-PROP-023 – Administrator Property Removal**

The system shall allow authorized administrators to remove or archive listings that violate platform rules.

**Important design decision:** The application should generally use archiving or soft deletion rather than immediately deleting property records. This helps preserve related inquiries and viewing-request history.

---

# 6. Property Search Requirements

Property search allows renters to find available rental properties.

## 6.1 Search Properties

**FR-SEARCH-001 – View Available Properties**

The system shall allow visitors and renters to view published and available rental properties.

**FR-SEARCH-002 – Search by Location**

The system shall allow users to search for properties using a supported city or location keyword.

**FR-SEARCH-003 – Search Results**

The system shall display properties matching the user's search query.

**FR-SEARCH-004 – Property Summary**

The system shall display important information in each search result, including:

- Property title
- Main image
- Rental price
- Property type
- City or location
- Number of bedrooms
- Number of bathrooms

**FR-SEARCH-005 – Property Details**

The system shall allow users to open a property listing to view its complete details.

**FR-SEARCH-006 – Property Description**

The system shall display the property description and available facilities.

**FR-SEARCH-007 – Property Images Gallery**

The system shall display available images for each property.

**FR-SEARCH-008 – Contact Information**

The system shall provide an appropriate way for authenticated renters to contact landlords through the inquiry feature.

**FR-SEARCH-009 – Sorting Search Results**

The system shall allow users to sort property search results.

Supported sorting options should include:

- Price: low to high
- Price: high to low
- Newest listings

**FR-SEARCH-010 – Pagination**

The system shall display search results using pagination or another controlled loading mechanism.

**FR-SEARCH-011 – No Search Results**

The system shall display an informative message when no properties match the search criteria.

---

# 7. Property Filtering Requirements

Property filtering helps renters narrow search results.

## 7.1 Price Filtering

**FR-SEARCH-012 – Minimum Price**

The system shall allow users to specify a minimum rental price.

**FR-SEARCH-013 – Maximum Price**

The system shall allow users to specify a maximum rental price.

## 7.2 Property Type Filtering

**FR-SEARCH-014 – Filter by Property Type**

The system shall allow users to filter properties by property type.

## 7.3 Property Feature Filtering

**FR-SEARCH-015 – Filter by Bedrooms**

The system shall allow users to filter properties according to the number of bedrooms.

**FR-SEARCH-016 – Filter by Bathrooms**

The system shall allow users to filter properties according to the number of bathrooms.

## 7.4 Combined Filtering

**FR-SEARCH-017 – Multiple Filters**

The system shall allow users to apply multiple filters at the same time.

For example, users may search for apartments in a selected city within a particular price range.

**FR-SEARCH-018 – Clear Filters**

The system shall allow users to clear all applied filters.

**FR-SEARCH-019 – Filtered Results**

The system shall display only properties matching the selected filter criteria.

**FR-SEARCH-020 – Filter and Sorting Combination**

The system should allow users to combine property filtering and sorting.

---

# 8. Inquiry Requirements

The inquiry feature allows renters to communicate their interest in a property.

## 8.1 Submit Inquiry

**FR-INQ-001 – Create Inquiry**

The system shall allow authenticated renters to submit an inquiry about a published property.

**FR-INQ-002 – Inquiry Message**

The system shall allow renters to enter a message describing their interest or questions about the property.

**FR-INQ-003 – Inquiry Association**

The system shall associate each inquiry with:

- The renter who submitted it
- The property being requested
- The relevant landlord

**FR-INQ-004 – Inquiry Confirmation**

The system shall inform renters when their inquiry has been submitted successfully.

## 8.2 Manage Inquiry

**FR-INQ-005 – Renter Inquiry History**

The system shall allow renters to view inquiries they have submitted.

**FR-INQ-006 – Landlord Inquiry Management**

The system shall allow landlords to view inquiries related to their own property listings.

**FR-INQ-007 – Inquiry Status**

The system shall maintain an inquiry status, such as:

- Pending
- Responded
- Closed

**FR-INQ-008 – Update Inquiry Status**

The system shall allow authorized landlords to update the status of inquiries related to their own properties.

**FR-INQ-009 – Inquiry Status Visibility**

The system shall allow renters to view the status of their submitted inquiries.

**FR-INQ-010 – Inquiry Access Protection**

The system shall prevent unauthorized users from viewing or modifying private inquiry information.

---

# 9. Viewing Request Requirements

The viewing request feature allows renters to request an appointment to visit a property.

## 9.1 Submit Viewing Request

**FR-VIEW-001 – Create Viewing Request**

The system shall allow authenticated renters to request a viewing for an available property.

**FR-VIEW-002 – Select Viewing Date**

The system shall allow renters to select a preferred viewing date.

**FR-VIEW-003 – Select Viewing Time**

The system shall allow renters to select a preferred viewing time.

**FR-VIEW-004 – Viewing Request Message**

The system should allow renters to include an optional message with their viewing request.

**FR-VIEW-005 – Viewing Request Association**

The system shall associate each viewing request with:

- The renter
- The selected property
- The responsible landlord
- The requested date and time

**FR-VIEW-006 – Request Confirmation**

The system shall inform renters when a viewing request has been submitted.

## 9.2 Manage Viewing Requests

**FR-VIEW-007 – Renter Viewing History**

The system shall allow renters to view their submitted viewing requests.

**FR-VIEW-008 – Landlord Viewing Management**

The system shall allow landlords to view viewing requests for their own properties.

**FR-VIEW-009 – Accept Viewing Request**

The system shall allow landlords to accept a viewing request.

**FR-VIEW-010 – Decline Viewing Request**

The system shall allow landlords to decline a viewing request.

**FR-VIEW-011 – Propose New Viewing Time**

The system should allow landlords to propose a different viewing date or time.

**FR-VIEW-012 – Viewing Request Status**

The system shall maintain a viewing request status, such as:

- Pending
- Accepted
- Declined
- Rescheduled
- Cancelled
- Completed

**FR-VIEW-013 – Viewing Status Visibility**

The system shall allow renters to view the current status of their viewing requests.

**FR-VIEW-014 – Viewing Request Access Protection**

The system shall prevent unauthorized users from accessing or modifying viewing requests.

---

# 10. Administrator Management Requirements

Administrators are responsible for managing and monitoring the platform.

## 10.1 Administrator Dashboard

**FR-ADMIN-001 – Administrator Dashboard**

The system shall provide an administrator dashboard accessible only to authorized administrators.

**FR-ADMIN-002 – Platform Statistics**

The dashboard shall display important platform statistics, including:

- Total registered users
- Total renters
- Total landlords
- Total property listings
- Published properties
- Pending property listings
- Reported properties

## 10.2 User Management

**FR-ADMIN-003 – View Users**

The system shall allow administrators to view registered user accounts.

**FR-ADMIN-004 – Manage Users**

The system shall allow authorized administrators to manage user accounts.

**FR-ADMIN-005 – Suspend User**

The system shall allow administrators to suspend accounts that violate platform rules.

**FR-ADMIN-006 – Restore User**

The system shall allow administrators to restore eligible suspended accounts.

## 10.3 Property Management

**FR-ADMIN-007 – View All Listings**

The system shall allow administrators to view property listings across the platform.

**FR-ADMIN-008 – Review Property Listings**

The system should allow administrators to review property listings before publication when listing moderation is enabled.

**FR-ADMIN-009 – Approve Property**

The system should allow administrators to approve eligible property listings.

**FR-ADMIN-010 – Reject Property**

The system should allow administrators to reject property listings that do not meet platform requirements.

**FR-ADMIN-011 – Remove Violating Listings**

The system shall allow administrators to remove or archive listings that violate platform rules.

## 10.4 Reports and Monitoring

**FR-ADMIN-012 – View Reports**

The system should allow administrators to view user-submitted reports about suspicious or inappropriate listings.

**FR-ADMIN-013 – Manage Reports**

The system should allow administrators to review and update the status of reports.

**FR-ADMIN-014 – Record Administrative Actions**

The system should record important administrative actions for accountability.

**FR-ADMIN-015 – Administrator Access Protection**

The system shall prevent renters and landlords from accessing administrator-only functions.

---

# 11. General Business Rules

The following business rules apply throughout the application.

| ID | Business Rule |
|---|---|
| BR-001 | Public registration supports renter and landlord roles only. |
| BR-002 | Administrator accounts must be created through a controlled process. |
| BR-003 | Only authenticated landlords can publish properties. |
| BR-004 | Landlords can manage only their own property listings. |
| BR-005 | Only authenticated renters can submit inquiries and viewing requests. |
| BR-006 | Landlords can manage requests related to their own properties. |
| BR-007 | Only published and available properties appear in public search results. |
| BR-008 | Property locations must belong to supported target-market areas. |
| BR-009 | Required user and property information must be validated before storage. |
| BR-010 | User passwords must be securely hashed. |
| BR-011 | Users must not access private information without authorization. |
| BR-012 | Important administrator actions should be recorded. |
| BR-013 | Property history should be preserved where related inquiries or viewing requests exist. |
| BR-014 | The backend must verify permissions instead of trusting frontend role information. |

---

# 12. Requirements Priority

Requirements will be prioritized according to their importance to the Minimum Viable Product (MVP).

| Priority | Meaning |
|---|---|
| High | Essential for the first working release. |
| Medium | Important but can be implemented after core functionality. |
| Low | Optional or suitable for a later release. |

## 12.1 High-Priority Features

- User registration and login
- Role-based access control
- User profile management
- Landlord property publishing
- Property editing and archiving
- Property search
- Property filtering
- Property details
- Property image upload
- Inquiry submission and management
- Viewing request submission and management
- Basic administrator management

## 12.2 Medium-Priority Features

- Password recovery
- Profile pictures
- Advanced property sorting
- Property moderation workflow
- User-submitted reports
- More detailed dashboard statistics
- Map-based property browsing

## 12.3 Low-Priority or Future Features

The following features are outside the initial MVP unless the project scope is formally updated:

- Real-time chat
- Automated email and SMS notifications
- Online rental payments
- Digital rental agreements
- Advanced geographic search
- Property reviews and ratings
- Saved property collections
- Availability calendars
- Automated identity verification
- AI-based property recommendations
- Full multilingual support, including Amharic

---

# 13. Functional Requirements Summary

| Module | Requirement Area | Main User |
|---|---|---|
| Authentication | Registration, login, logout | All users |
| User Profile | View and update profile | Renter, Landlord |
| Property Management | Create, edit, archive listings | Landlord |
| Property Search | Search and view listings | Visitor, Renter |
| Property Filtering | Filter and sort results | Visitor, Renter |
| Inquiry Management | Submit and manage inquiries | Renter, Landlord |
| Viewing Requests | Request and manage property viewings | Renter, Landlord |
| Administration | Manage users and properties | Administrator |

---

# 14. Assumptions and Decisions to Finalize

The following decisions should be confirmed before or during detailed design:

1. The exact Ethiopian cities supported in the first release.
2. Whether landlords' property listings require administrator approval.
3. The accepted property types and facilities.
4. The currency and rental price display format.
5. Whether phone numbers are mandatory during registration.
6. Whether visitors can browse properties without creating accounts.
7. The maximum number and allowed formats of property images.
8. The viewing request cancellation and rescheduling rules.
9. Whether landlords can temporarily mark properties unavailable.
10. Whether inquiry responses will be handled through a basic response feature or a later messaging module.

Until these decisions are finalized, implementation should use configurable choices where practical.

---

# 15. Conclusion

This document defines the functional requirements of the Home Rental and House Finder Web Application.

It establishes the major features and responsibilities of renters, landlords, and administrators.

These requirements will guide database design, API development, frontend implementation, integration, and software testing.

All requirements should be reviewed during development to ensure that the completed application meets the project's objectives.


