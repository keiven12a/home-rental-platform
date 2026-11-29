# USER ROLES AND USER REQUIREMENTS
## Home Rental and House Finder Web Application

**Document:** User Requirements Specification  
**Project:** Home Rental and House Finder Web Application  
**Version:** 1.0  
**Development Phase:** Requirements and Planning  
**Initial Target Market:** Selected cities in Ethiopia

---

# 1. Introduction

## 1.1 Purpose

This document identifies the main user roles, user needs, activities, permissions, restrictions, and user journeys of the Home Rental and House Finder Web Application.

It will guide the design and development of the application and help ensure that the system meets the needs of its intended users.

## 1.2 System Overview

The Home Rental and House Finder Web Application is a web-based platform that connects people searching for rental properties with landlords who want to advertise their properties.

The platform will initially support selected cities in Ethiopia and will be designed to allow expansion into additional cities in the future.

The system has three primary user roles:

1. Renter
2. Landlord
3. Administrator

---

# 2. User Roles

## 2.1 Renter

### Description

A renter is an individual who uses the application to search for available rental properties.

### User Needs

The renter needs to:

- Create an account and log in securely.
- Search for properties by city and location.
- Filter properties by price and property type.
- Filter properties by bedrooms and bathrooms.
- View property descriptions and images.
- View property locations on a map.
- Save interesting properties.
- Contact landlords through inquiries.
- Request property viewing appointments.
- Track inquiry and viewing request statuses.
- Manage personal profile information.

### Activities

| ID | Activity | Description |
|---|---|---|
| R01 | Register | Create a renter account |
| R02 | Login | Access the application |
| R03 | Search | Search for rental properties |
| R04 | Filter | Filter properties using selected criteria |
| R05 | View | View property details |
| R06 | Save | Save interesting properties |
| R07 | Inquire | Send inquiries to landlords |
| R08 | Request Viewing | Request a property viewing |
| R09 | Track Requests | View inquiry and viewing statuses |
| R10 | Manage Profile | Update personal information |

### Restrictions

- A renter cannot publish rental property listings.
- A renter cannot edit or delete another user's property.
- A renter cannot access the landlord dashboard.
- A renter cannot access the administrator dashboard.
- A renter cannot approve or reject property listings.
- A renter cannot view private information belonging to unrelated users.

---

## 2.2 Landlord

### Description

A landlord is a property owner or authorized property manager who uses the application to advertise and manage rental properties.

### User Needs

The landlord needs to:

- Create a landlord account and log in securely.
- Access a landlord dashboard.
- Publish rental property listings.
- Upload property images.
- Enter property descriptions and prices.
- Specify property type and features.
- Specify property city and location.
- Edit and manage their own listings.
- Update property availability.
- View inquiries from potential renters.
- Manage property viewing requests.
- Update personal profile information.

### Activities

| ID | Activity | Description |
|---|---|---|
| L01 | Register | Create a landlord account |
| L02 | Login | Access the application |
| L03 | Add Property | Publish a rental property |
| L04 | Upload Images | Upload property photos |
| L05 | Edit Property | Update an existing listing |
| L06 | Manage Listing | Update availability or archive a listing |
| L07 | View Inquiries | View inquiries about their properties |
| L08 | Manage Inquiries | Respond to or update inquiry statuses |
| L09 | Manage Viewings | Accept, decline, or propose another viewing time |
| L10 | Manage Profile | Update personal information |

### Restrictions

- A landlord cannot edit or delete another landlord's property.
- A landlord cannot access administrator functions.
- A landlord cannot access unrelated renters' private information.
- A landlord cannot change their role to administrator.
- A landlord cannot bypass administrator moderation when moderation is enabled.
- A landlord must follow the platform's listing rules and policies.

---

## 2.3 Administrator

### Description

An administrator is an authorized person responsible for managing and monitoring the application.

### User Needs

The administrator needs to:

- Log in through a protected administrator account.
- Access the administrator dashboard.
- View registered users.
- Manage user accounts.
- Review property listings.
- Approve or reject listings when moderation is enabled.
- Handle reported properties and user activity.
- Monitor application statistics.
- Manage inappropriate or misleading content.
- Monitor platform operations and security.

### Activities

| ID | Activity | Description |
|---|---|---|
| A01 | Login | Access the administrator dashboard |
| A02 | Manage Users | View and manage registered accounts |
| A03 | Review Listings | Inspect submitted property listings |
| A04 | Moderate Listings | Approve, reject, or remove listings |
| A05 | Handle Reports | Review user-submitted reports |
| A06 | Monitor Platform | View application statistics |
| A07 | Manage Accounts | Suspend or restore accounts when justified |
| A08 | Review Activity | Inspect administrative activity records |

### Restrictions

- Administrator access must be protected.
- Administrator accounts must not be created through ordinary public registration.
- Administrators must not access user passwords in readable form.
- Administrators should access private user information only when necessary for legitimate administrative purposes.
- Administrative actions should be recorded in an audit log.
- Administrators must follow platform policies and applicable privacy requirements.

---

# 3. User Permission Matrix

The following table summarizes the main permissions of each user role.

| System Function | Renter | Landlord | Administrator |
|---|---|---|---|
| Register account | Yes | Yes | Controlled |
| Login | Yes | Yes | Yes |
| Search properties | Yes | Yes | Yes |
| View property details | Yes | Yes | Yes |
| Save properties | Yes | Optional | Optional |
| Publish properties | No | Yes | Administrative |
| Edit own properties | No | Yes | Yes |
| Edit another user's properties | No | No | Yes |
| Send property inquiry | Yes | No | Administrative |
| View own inquiries | Yes | No | Administrative |
| View inquiries for own properties | No | Yes | Administrative |
| Request property viewing | Yes | No | Administrative |
| Manage viewing requests | No | Yes | Administrative |
| Manage users | No | No | Yes |
| Moderate listings | No | No | Yes |
| Access admin dashboard | No | No | Yes |

**Security note:** Permissions must be enforced by the backend. Hiding a button in the frontend is not sufficient to prevent unauthorized access.

---

# 4. Main User Journeys

A user journey describes the sequence of actions a user performs to achieve a particular goal using the application.

## 4.1 Renter Searches for a Property

**Goal:** Find a suitable rental property.

Steps:

1. Renter opens the application.
2. Renter registers or logs in.
3. Renter selects a supported city in Ethiopia.
4. Renter enters search criteria.
5. The system displays matching properties.
6. Renter applies additional filters.
7. Renter opens a property details page.
8. Renter reviews property photos, description, price, and location.
9. Renter saves the property or contacts the landlord.

**Expected Result:** The renter finds properties that match their requirements.

## 4.2 Landlord Publishes a Property

**Goal:** Advertise a rental property.

Steps:

1. Landlord opens the application.
2. Landlord registers or logs in.
3. The system opens the landlord dashboard.
4. Landlord selects the Add Property option.
5. Landlord enters property information.
6. Landlord uploads property photos.
7. Landlord enters city and location information.
8. Landlord submits the property listing.
9. The system validates the submitted information.
10. The listing is published or marked pending moderation, depending on platform settings.

**Expected Result:** The landlord successfully submits a rental property listing.

## 4.3 Renter Requests a Property Viewing

**Goal:** Arrange a visit to inspect a property.

Steps:

1. Renter searches for a property.
2. Renter opens the property details page.
3. Renter selects Request Viewing.
4. Renter chooses a preferred date and time.
5. The system saves the viewing request.
6. Landlord receives the request.
7. Landlord accepts, declines, or proposes another time.
8. Renter checks the updated request status.

**Expected Result:** The renter and landlord can coordinate a property viewing through the application.

## 4.4 Administrator Manages a Property Listing

**Goal:** Maintain the quality of property listings.

Steps:

1. Administrator opens the application.
2. Administrator logs in securely.
3. The system verifies administrator permissions.
4. Administrator opens the admin dashboard.
5. Administrator views submitted property listings.
6. Administrator reviews listing information.
7. Administrator approves, rejects, or flags the listing.
8. The system updates the listing status.
9. The administrative action is recorded.

**Expected Result:** Property listings are managed according to platform rules.

---

# 5. Main System Requirements Derived from User Needs

The system should provide the following capabilities:

| ID | Requirement |
|---|---|
| UR01 | The system shall allow renters to create accounts and log in. |
| UR02 | The system shall allow landlords to create accounts and log in. |
| UR03 | The system shall provide protected administrator access. |
| UR04 | The system shall support role-based access control. |
| UR05 | The system shall allow renters to search properties. |
| UR06 | The system shall provide property filtering and sorting. |
| UR07 | The system shall display property details and images. |
| UR08 | The system shall allow landlords to publish properties. |
| UR09 | The system shall allow landlords to manage their own properties. |
| UR10 | The system shall allow renters to submit property inquiries. |
| UR11 | The system shall allow renters to request property viewings. |
| UR12 | The system shall allow landlords to manage inquiries and viewing requests. |
| UR13 | The system shall provide renter and landlord dashboards. |
| UR14 | The system shall provide an administrator dashboard. |
| UR15 | The system shall allow administrators to manage users and moderate listings. |
| UR16 | The system shall support property locations in selected Ethiopian cities. |

---

# 6. Assumptions and Business Rules

1. A person must have an account to use personalized features such as sending inquiries and requesting viewings.
2. Public property browsing may be available without registration.
3. A landlord can manage only properties associated with their account.
4. A renter can view only their own private inquiries and viewing requests.
5. An administrator has additional permissions for platform management.
6. Administrator accounts will be created or authorized through a controlled process.
7. Property listings must contain required information before submission.
8. Property listings must belong to supported locations during the initial release.
9. Property availability must be kept up to date by the responsible landlord.
10. The application will initially focus on selected cities in Ethiopia.

---

# 7. Conclusion

This document defines the three main user roles and their requirements for the Home Rental and House Finder Web Application.

It provides the foundation for developing functional requirements, use case diagrams, database relationships, backend authorization, and frontend dashboards.

The next development activity is to convert these user needs into detailed functional requirements.
