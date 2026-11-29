# Day 5 – Use Case Analysis and Descriptions

## Home Rental and House Finder Web Application

**Project Name:** Home Rental and House Finder Web Application  
**Document Name:** Use Case Descriptions  
**Document Version:** 1.0  
**Target Market:** Selected Cities in Ethiopia  
**Architecture:** React + Node.js + Express.js + PostgreSQL  

---

# 1. Introduction

## 1.1 Purpose

This document describes how users interact with the Home Rental and House Finder Web Application.

It identifies the system actors, major use cases, and the steps required to complete important operations.

The document supports system analysis, design, implementation, and testing.

## 1.2 System Overview

The Home Rental and House Finder Web Application connects renters with landlords through an online platform.

Renters can browse and search for rental properties, view property details, submit inquiries, and request property viewings.

Landlords can create and manage rental property listings, upload property images, and manage renter requests.

Administrators can manage user accounts, review property listings, and monitor platform activities.

## 1.3 Use Case Diagram

The UML use case diagram is stored in:

`docs/use-case-diagram.png`

The diagram illustrates the interactions between the main system actors and the application's major functions.

---

# 2. System Actors

An actor is a person or external system that interacts with the application to achieve a particular goal.

The application has four primary human actors and two supporting external system actors.

## 2.1 Primary Actors

### Actor 1: Visitor

**Description:**

A visitor is an individual who accesses the platform without creating an account or logging in.

**Responsibilities:**

- Browse available rental properties.
- Search properties by location.
- View property details.
- Register as a renter or landlord.
- Access public information.

**Restrictions:**

- Cannot publish property listings.
- Cannot submit authenticated inquiries.
- Cannot submit viewing requests.
- Cannot access private dashboards.

### Actor 2: Renter

**Description:**

A renter is a registered user who uses the platform to find rental properties.

**Responsibilities:**

- Register and log in.
- Manage personal profile information.
- Search for rental properties.
- Apply property filters.
- View property details and images.
- Submit property inquiries.
- Request property viewings.
- Track inquiry and viewing request statuses.

**Restrictions:**

- Cannot publish property listings.
- Cannot edit or delete landlord properties.
- Cannot manage other users.
- Cannot access administrator functions.

### Actor 3: Landlord

**Description:**

A landlord is a registered user who wants to publish and manage rental properties.

**Responsibilities:**

- Register and log in.
- Manage personal profile information.
- Create rental property listings.
- Upload property images.
- Edit property information.
- Update property availability.
- Archive their own listings.
- View renter inquiries.
- Manage viewing requests.

**Restrictions:**

- Cannot edit another landlord's properties.
- Cannot manage administrator accounts.
- Cannot access administrator-only functions.

### Actor 4: Administrator

**Description:**

An administrator is an authorized user responsible for managing and monitoring the platform.

**Responsibilities:**

- Log in to the administrator dashboard.
- View platform statistics.
- View and manage user accounts.
- Suspend and restore accounts.
- Review property listings.
- Approve or reject listings when moderation is enabled.
- Remove or archive violating listings.
- Review user-submitted reports.
- Monitor important platform activities.

**Restrictions:**

- Must use an authorized administrator account.
- Administrator operations must be protected and recorded where appropriate.

## 2.2 Supporting External Actors

### Actor 5: Cloudinary

**Description:**

Cloudinary is an external image storage service used to store and deliver uploaded property and profile images.

**Responsibilities:**

- Receive authorized image uploads.
- Store image files.
- Provide image references for the application.
- Deliver stored images when requested.

### Actor 6: OpenStreetMap

**Description:**

OpenStreetMap provides map data used to display geographic information about property locations.

**Responsibilities:**

- Provide map data through supported map services.
- Support the display of property locations on maps.

---

# 3. Major Use Cases

The following table identifies the main use cases of the application.

| Use Case ID | Use Case Name | Primary Actor |
|---|---|---|
| UC-001 | Browse Properties | Visitor |
| UC-002 | Search Properties | Visitor, Renter |
| UC-003 | View Property Details | Visitor, Renter |
| UC-004 | Register Account | Visitor |
| UC-005 | Log In | Renter, Landlord, Administrator |
| UC-006 | Manage Profile | Renter, Landlord |
| UC-007 | Submit Property Inquiry | Renter |
| UC-008 | Request Property Viewing | Renter |
| UC-009 | View Inquiry and Viewing Status | Renter |
| UC-010 | Publish Property Listing | Landlord |
| UC-011 | Edit Property Listing | Landlord |
| UC-012 | Archive Property Listing | Landlord |
| UC-013 | Manage Inquiries | Landlord |
| UC-014 | Manage Viewing Requests | Landlord |
| UC-015 | Manage User Accounts | Administrator |
| UC-016 | Review Property Listings | Administrator |
| UC-017 | Manage Reports | Administrator |
| UC-018 | View Administrator Dashboard | Administrator |
| UC-019 | Upload Property Images | Landlord |
| UC-020 | Display Property Location on Map | Visitor, Renter |

---

# 4. Renter Use Cases

## UC-001: Browse Properties

**Primary Actor:** Visitor, Renter

**Description:**

Allows visitors and renters to view available rental property listings.

**Preconditions:**

- The application is accessible.
- Published properties are available in the system.

**Trigger:**

The user opens the property browsing page.

**Main Success Flow:**

1. The user opens the application.
2. The system displays available rental properties.
3. The system retrieves published and available listings.
4. The system displays property summaries.
5. The user browses the available properties.
6. The user selects a property to view more details.

**Alternative Flow:**

- If no properties are available, the system displays an informative empty-state message.
- If property retrieval fails, the system displays an appropriate error message.

**Postconditions:**

- The user can view available property listings.
- No property information is modified.

## UC-002: Search Properties

**Primary Actor:** Visitor, Renter

**Description:**

Allows users to search for properties using location keywords and other search criteria.

**Preconditions:**

- The user has opened the property search page.
- The system is operational.

**Trigger:**

The user enters a search keyword or selects search criteria.

**Main Success Flow:**

1. The user opens the search page.
2. The user enters a city or location keyword.
3. The user optionally selects filters.
4. The user submits the search.
5. The system validates the search criteria.
6. The system retrieves matching properties.
7. The system displays the search results.
8. The user selects a property.

**Alternative Flow:**

- If no properties match, the system displays a no-results message.
- If the search input is invalid, the system asks the user to correct it.
- If the search service fails, the system displays an appropriate error message.

**Postconditions:**

- Matching properties are displayed.
- No property records are changed.

## UC-003: View Property Details

**Primary Actor:** Visitor, Renter

**Description:**

Allows a user to view detailed information about a selected rental property.

**Preconditions:**

- The property exists.
- The property is publicly visible.

**Trigger:**

The user selects a property listing.

**Main Success Flow:**

1. The user selects a property.
2. The system retrieves the property information.
3. The system displays the property title and description.
4. The system displays rental price and property type.
5. The system displays bedrooms, bathrooms, and facilities.
6. The system displays available property images.
7. The system displays location information.
8. The system provides appropriate inquiry and viewing options.

**Alternative Flow:**

- If the property no longer exists, the system displays a not-found message.
- If the property is no longer available, the system displays its current availability status.
- If images are unavailable, the system displays an appropriate placeholder.

**Postconditions:**

- The user has viewed the selected property's information.

## UC-004: Register Account

**Primary Actor:** Visitor

**Description:**

Allows a visitor to create a renter or landlord account.

**Preconditions:**

- The visitor can access the registration page.
- The visitor does not already have an account using the same email address.

**Trigger:**

The visitor selects the registration option.

**Main Success Flow:**

1. The visitor opens the registration page.
2. The system displays the registration form.
3. The visitor enters their full name.
4. The visitor enters an email address.
5. The visitor enters and confirms a password.
6. The visitor selects RENTER or LANDLORD.
7. The visitor submits the form.
8. The system validates the information.
9. The system checks whether the email address is already registered.
10. The system securely hashes the password.
11. The system creates the account.
12. The system confirms successful registration.

**Alternative Flow:**

- If required information is missing, the system displays validation messages.
- If the email address already exists, the system rejects the registration.
- If the passwords do not match, the system asks the visitor to correct them.
- If account creation fails, the system displays an appropriate error message.

**Postconditions:**

- A new user account is created.
- The password is stored as a secure hash.
- The new account receives the selected permitted role.

## UC-005: Log In

**Primary Actor:** Renter, Landlord, Administrator

**Description:**

Allows registered users to authenticate and access authorized application functions.

**Preconditions:**

- The user has an existing account.
- The account is eligible to log in.

**Trigger:**

The user selects the login option.

**Main Success Flow:**

1. The user opens the login page.
2. The system displays the login form.
3. The user enters their email address.
4. The user enters their password.
5. The user submits the form.
6. The system validates the submitted information.
7. The system verifies the credentials.
8. The system establishes a secure authentication session.
9. The system identifies the user's role.
10. The system directs the user to the appropriate page or dashboard.

**Alternative Flow:**

- If the email or password is incorrect, the system displays an error.
- If the account is suspended, the system prevents login.
- If the server is unavailable, the system displays an appropriate error message.

**Postconditions:**

- The user is authenticated.
- The user can access functions permitted by their role.

## UC-006: Manage Profile

**Primary Actor:** Renter, Landlord

**Description:**

Allows authenticated users to view and update their personal profile information.

**Preconditions:**

- The user is logged in.

**Trigger:**

The user opens the profile section.

**Main Success Flow:**

1. The user opens their profile.
2. The system retrieves the user's profile information.
3. The system displays the current information.
4. The user selects the edit option.
5. The user updates the required fields.
6. The user submits the changes.
7. The system validates the updated information.
8. The system saves the changes.
9. The system displays a success message.

**Alternative Flow:**

- If information is invalid, the system displays validation errors.
- If saving fails, the system informs the user.
- If the user is not authenticated, the system requires login.

**Postconditions:**

- The user's profile is updated when the operation succeeds.

## UC-007: Submit Property Inquiry

**Primary Actor:** Renter

**Description:**

Allows a renter to send an inquiry to the landlord of a selected property.

**Preconditions:**

- The renter is authenticated.
- The property is published and available.

**Trigger:**

The renter selects the inquiry option on a property page.

**Main Success Flow:**

1. The renter opens a property details page.
2. The renter selects the inquiry option.
3. The system displays the inquiry form.
4. The renter enters a message.
5. The renter submits the inquiry.
6. The system validates the message.
7. The system identifies the property and responsible landlord.
8. The system creates the inquiry record.
9. The system assigns an initial inquiry status.
10. The system confirms successful submission.

**Alternative Flow:**

- If the renter is not authenticated, the system requests login.
- If the property is unavailable, the system prevents a new inquiry.
- If the message is invalid, the system displays an error.
- If submission fails, the system informs the renter.

**Postconditions:**

- An inquiry is associated with the renter, property, and landlord.
- The landlord can access the inquiry through the landlord dashboard.

## UC-008: Request Property Viewing

**Primary Actor:** Renter

**Description:**

Allows a renter to request a preferred date and time to visit a rental property.

**Preconditions:**

- The renter is authenticated.
- The property is available for viewing requests.

**Trigger:**

The renter selects the request viewing option.

**Main Success Flow:**

1. The renter opens the property details page.
2. The renter selects the viewing request option.
3. The system displays the viewing request form.
4. The renter selects a preferred date.
5. The renter selects a preferred time.
6. The renter optionally enters a message.
7. The renter submits the request.
8. The system validates the date and time.
9. The system creates the viewing request.
10. The system assigns the initial Pending status.
11. The system confirms successful submission.

**Alternative Flow:**

- If the renter is not authenticated, the system requests login.
- If the selected date is invalid or in the past, the system requests another date.
- If the property is unavailable, the system prevents the request.
- If submission fails, the system displays an error.

**Postconditions:**

- A viewing request is created.
- The landlord can review the request.

## UC-009: View Inquiry and Viewing Status

**Primary Actor:** Renter

**Description:**

Allows renters to monitor their submitted inquiries and viewing requests.

**Preconditions:**

- The renter is authenticated.
- The renter has submitted at least one inquiry or viewing request.

**Trigger:**

The renter opens the inquiry or viewing history page.

**Main Success Flow:**

1. The renter opens their dashboard.
2. The renter selects inquiry or viewing history.
3. The system retrieves the renter's own records.
4. The system displays the related property information.
5. The system displays each request's current status.
6. The renter reviews the information.

**Alternative Flow:**

- If no records exist, the system displays an empty-state message.
- If data retrieval fails, the system displays an error.

**Postconditions:**

- The renter can view the status of their own requests.

---

# 5. Landlord Use Cases

## UC-010: Publish Property Listing

**Primary Actor:** Landlord

**Supporting Actor:** Cloudinary

**Description:**

Allows a landlord to create and publish a rental property listing.

**Preconditions:**

- The landlord is authenticated.
- The landlord account is permitted to publish properties.

**Trigger:**

The landlord selects the add property option.

**Main Success Flow:**

1. The landlord opens the dashboard.
2. The landlord selects Add Property.
3. The system displays the property form.
4. The landlord enters the property title.
5. The landlord enters the description.
6. The landlord enters the rental price.
7. The landlord selects the property type.
8. The landlord enters property details.
9. The landlord selects a supported city.
10. The landlord provides additional location information.
11. The landlord uploads property images.
12. The system validates the submitted information.
13. The system uploads images through the configured image storage service.
14. The system creates the property record.
15. The system associates the property with the authenticated landlord.
16. The system assigns the appropriate initial listing status.
17. The system confirms successful creation.

**Alternative Flow:**

- If required fields are missing, the system displays validation messages.
- If image upload fails, the system informs the landlord.
- If the submitted price is invalid, the system rejects the form.
- If the landlord is unauthorized, the system prevents property creation.
- If administrator moderation is enabled, the listing remains pending until reviewed.

**Postconditions:**

- The property record is created.
- The property is associated with the correct landlord.
- The listing becomes publicly visible only when its status permits publication.

## UC-011: Edit Property Listing

**Primary Actor:** Landlord

**Description:**

Allows a landlord to update information about their own property listings.

**Preconditions:**

- The landlord is authenticated.
- The property belongs to the landlord.

**Trigger:**

The landlord selects Edit Property.

**Main Success Flow:**

1. The landlord opens the property management page.
2. The landlord selects one of their properties.
3. The landlord selects Edit.
4. The system retrieves the existing property information.
5. The system displays the edit form.
6. The landlord changes the required information.
7. The landlord submits the changes.
8. The system validates the updated information.
9. The system verifies property ownership.
10. The system saves the changes.
11. The system confirms successful updating.

**Alternative Flow:**

- If the property does not exist, the system displays an error.
- If the property belongs to another landlord, the system rejects the operation.
- If the submitted information is invalid, the system displays validation errors.

**Postconditions:**

- The property information is updated if authorization and validation succeed.

## UC-012: Archive Property Listing

**Primary Actor:** Landlord

**Description:**

Allows a landlord to remove their property from public search results without necessarily permanently deleting its record.

**Preconditions:**

- The landlord is authenticated.
- The property belongs to the landlord.

**Trigger:**

The landlord selects Archive Property.

**Main Success Flow:**

1. The landlord opens the property management page.
2. The landlord selects a property.
3. The landlord selects the archive option.
4. The system requests confirmation.
5. The landlord confirms the action.
6. The system verifies property ownership.
7. The system updates the listing status.
8. The system removes the listing from public search results.
9. The system confirms successful archiving.

**Alternative Flow:**

- If the landlord cancels, the property remains unchanged.
- If ownership verification fails, the system rejects the operation.
- If the property cannot be updated, the system displays an error.

**Postconditions:**

- The listing is archived.
- Related historical records are preserved according to retention rules.

## UC-013: Manage Inquiries

**Primary Actor:** Landlord

**Description:**

Allows landlords to view and manage inquiries submitted by renters about their properties.

**Preconditions:**

- The landlord is authenticated.
- The landlord has received at least one inquiry.

**Trigger:**

The landlord opens the inquiry management section.

**Main Success Flow:**

1. The landlord opens the dashboard.
2. The landlord selects Inquiries.
3. The system retrieves inquiries associated with the landlord's properties.
4. The system displays inquiry details.
5. The landlord selects an inquiry.
6. The landlord reviews the renter's message.
7. The landlord updates the inquiry status where appropriate.
8. The system saves the status.
9. The system confirms the update.

**Alternative Flow:**

- If no inquiries exist, the system displays an empty-state message.
- If the inquiry belongs to another landlord, the system denies access.
- If updating fails, the system displays an error.

**Postconditions:**

- The landlord can review and manage authorized inquiries.

## UC-014: Manage Viewing Requests

**Primary Actor:** Landlord

**Description:**

Allows landlords to review viewing requests and respond to renters.

**Preconditions:**

- The landlord is authenticated.
- The landlord has received a viewing request.

**Trigger:**

The landlord opens the viewing request management section.

**Main Success Flow:**

1. The landlord opens the dashboard.
2. The landlord selects Viewing Requests.
3. The system retrieves requests associated with the landlord's properties.
4. The system displays renter and property information.
5. The landlord selects a request.
6. The landlord reviews the requested date and time.
7. The landlord accepts, declines, or proposes a new time.
8. The system validates the response.
9. The system updates the request status.
10. The system confirms the update.

**Alternative Flow:**

- If the request belongs to another landlord, the system denies access.
- If the proposed date or time is invalid, the system requests correction.
- If the update fails, the system displays an error.

**Postconditions:**

- The viewing request status is updated.
- The renter can see the updated status.

---

# 6. Administrator Use Cases

## UC-015: Manage User Accounts

**Primary Actor:** Administrator

**Description:**

Allows administrators to view and manage registered user accounts.

**Preconditions:**

- The administrator is authenticated.
- The administrator has the required permissions.

**Trigger:**

The administrator opens the user management section.

**Main Success Flow:**

1. The administrator opens the dashboard.
2. The administrator selects User Management.
3. The system retrieves user account information.
4. The system displays a list of users.
5. The administrator selects a user.
6. The system displays permitted account details.
7. The administrator selects an authorized action.
8. The system validates the action.
9. The system updates the account.
10. The system records the administrative action where appropriate.
11. The system confirms the result.

**Alternative Flow:**

- If the administrator lacks permission, the system denies access.
- If the selected account does not exist, the system displays an error.
- If an update fails, the system displays an appropriate message.

**Postconditions:**

- The account is managed according to the administrator's authorized action.

## UC-016: Review Property Listings

**Primary Actor:** Administrator

**Description:**

Allows administrators to review property listings and moderate listings when moderation is enabled.

**Preconditions:**

- The administrator is authenticated.
- Property listings exist.

**Trigger:**

The administrator opens the property management section.

**Main Success Flow:**

1. The administrator opens the dashboard.
2. The administrator selects Property Management.
3. The system retrieves property listings.
4. The system displays listing information.
5. The administrator selects a property.
6. The system displays the property details.
7. The administrator reviews the listing.
8. The administrator approves, rejects, or takes another authorized moderation action.
9. The system updates the listing status.
10. The system records the action.
11. The system confirms the result.

**Alternative Flow:**

- If the listing is not found, the system displays an error.
- If the administrator lacks permission, the system denies access.
- If moderation is disabled, normal publication rules apply.

**Postconditions:**

- The listing status reflects the administrator's authorized decision.

## UC-017: Manage Reports

**Primary Actor:** Administrator

**Description:**

Allows administrators to review and manage reports submitted about inappropriate or suspicious listings.

**Preconditions:**

- The administrator is authenticated.
- Reports are available in the system.

**Trigger:**

The administrator opens the report management section.

**Main Success Flow:**

1. The administrator opens the dashboard.
2. The administrator selects Reports.
3. The system retrieves available reports.
4. The system displays report information.
5. The administrator selects a report.
6. The administrator reviews its details.
7. The administrator takes an appropriate action.
8. The system updates the report status.
9. The system records the action where appropriate.
10. The system confirms the result.

**Alternative Flow:**

- If no reports exist, the system displays an empty-state message.
- If the report cannot be retrieved, the system displays an error.

**Postconditions:**

- The report status is updated according to the administrator's decision.

## UC-018: View Administrator Dashboard

**Primary Actor:** Administrator

**Description:**

Allows administrators to monitor important platform statistics.

**Preconditions:**

- The administrator is authenticated.

**Trigger:**

The administrator opens the dashboard.

**Main Success Flow:**

1. The administrator logs in.
2. The system verifies the administrator role.
3. The system retrieves platform statistics.
4. The system displays total users.
5. The system displays renter and landlord counts.
6. The system displays property listing statistics.
7. The system displays relevant pending reports and moderation information.
8. The administrator reviews the information.

**Alternative Flow:**

- If statistics cannot be retrieved, the system displays an appropriate error.
- If the user is not an administrator, the system denies access.

**Postconditions:**

- The administrator can view permitted platform statistics.

---

# 7. Supporting Use Cases

## UC-019: Upload Property Images

**Primary Actor:** Landlord

**Supporting Actor:** Cloudinary

**Description:**

Allows landlords to upload images for their property listings.

**Preconditions:**

- The landlord is authenticated.
- The landlord is creating or editing an authorized property listing.
- The image meets the application's upload restrictions.

**Main Success Flow:**

1. The landlord selects an image.
2. The frontend checks basic file restrictions.
3. The backend validates the upload.
4. The backend sends the image to the configured image storage service.
5. The image storage service stores the image.
6. The service returns an image reference.
7. The application stores the image reference with the property record.
8. The application displays the uploaded image.

**Alternative Flow:**

- If the file type is not permitted, the application rejects the upload.
- If the file is too large, the application displays an error.
- If the external storage service is unavailable, the application informs the landlord.

**Postconditions:**

- The image is stored and associated with the property when the upload succeeds.

## UC-020: Display Property Location on Map

**Primary Actor:** Visitor, Renter

**Supporting Actor:** OpenStreetMap

**Description:**

Allows users to view a property's geographic location on a map when location coordinates are available.

**Preconditions:**

- The property has valid location information.
- The map service is accessible.

**Main Success Flow:**

1. The user opens a property details page.
2. The system retrieves the property's location information.
3. The system loads the map.
4. The map displays the property's location marker.
5. The user views the location.

**Alternative Flow:**

- If geographic coordinates are unavailable, the system displays the available address or location description.
- If map data cannot be loaded, the system displays a suitable fallback message.

**Postconditions:**

- The user can view the available property location information.

---

# 8. Use Case Relationships

Use cases may depend on other use cases or share common functionality.

The following relationships are relevant to the application.

## 8.1 Include Relationships

An `include` relationship represents functionality that is always required as part of another use case.

Examples:

- Submit Property Inquiry includes Authenticate User.
- Request Property Viewing includes Authenticate User.
- Publish Property Listing includes Validate Property Information.
- Edit Property Listing includes Verify Property Ownership.
- Archive Property Listing includes Verify Property Ownership.
- Upload Property Images includes Validate Image File.

## 8.2 Extend Relationships

An `extend` relationship represents optional or conditional behavior.

Examples:

- Upload Property Images may extend Publish Property Listing.
- Upload Property Images may extend Edit Property Listing.
- Propose New Viewing Time may extend Manage Viewing Requests.
- Review Property Reports may extend Administrator Dashboard.

## 8.3 Generalization

The renter and landlord are specialized types of registered users.

Both can share common functionality such as:

- Log in
- Log out
- Manage profile

However, each role has its own specialized permissions and operations.

---

# 9. Actor and Use Case Relationship Summary

| Actor | Main Use Cases |
|---|---|
| Visitor | Browse properties, search properties, view property details, register account |
| Renter | Log in, manage profile, search, filter, view details, submit inquiry, request viewing, view request status |
| Landlord | Log in, manage profile, publish property, edit property, archive property, upload images, manage inquiries, manage viewing requests |
| Administrator | Log in, view dashboard, manage users, review properties, manage reports |
| Cloudinary | Store and deliver property images |
| OpenStreetMap | Provide map data for property location display |

---

# 10. Security and Access Control Considerations

The following access rules must be enforced by the backend:

1. Public visitors can access public property information.
2. Renters can access their own inquiries and viewing requests.
3. Landlords can manage only properties associated with their accounts.
4. Landlords can access inquiries and viewing requests associated with their own properties.
5. Administrators can access authorized management functions.
6. A user cannot become an administrator by changing frontend data.
7. Every protected operation must verify the authenticated user and the required permissions.
8. Sensitive information must not be exposed to unauthorized users.

---

# 11. Conclusion

This document identifies the main actors and use cases of the Home Rental and House Finder Web Application.

It explains how visitors, renters, landlords, administrators, and supporting external services interact with the platform.

The use case analysis provides a foundation for the next development stages, including system architecture, database design, API development, and frontend implementation.

## Next Development Task

**Day 6 – System Architecture Design**

Planned tasks:

- Define the overall system architecture.
- Design the frontend architecture.
- Design the backend architecture.
- Define communication between frontend and backend.
- Define database interaction.
- Identify external services.
- Create the system architecture diagram.

**Deliverable:** `docs/system-architecture.png`

**Document Status:** Day 5 Use Case Analysis – Version 1.0