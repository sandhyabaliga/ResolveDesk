
# ResolveDesk — Business Requirements Document

## 1. Project Information

- Application: ResolveDesk
- Project type: Full-stack Issue Tracker System
- Purpose: Full Stack Developer Internship Technical Assessment
- Prepared by: Sandhyalaxmi Baliga

## 2. Business Need

When issues are communicated through informal channels, teams may lose track of responsibilities, overlook unresolved problems or have difficulty measuring progress.

ResolveDesk addresses this challenge by providing a shared workspace for reporting problems, assigning ownership, maintaining discussions and monitoring resolution.

## 3. Expected Outcomes

- Clear accountability for reported issues.
- Improved communication between team members.
- Centralized visibility into ongoing and completed work.
- Reduced effort required to monitor issue status.
- Consistent recording of issue details and discussions.

## 4. System Actors

### Team Member

Reports issues, manages their own reports, updates assigned work and contributes to discussions.

### Workspace Administrator

Oversees all issues, assigns responsibility, manages issue records and monitors overall workspace progress.

## 5. Requirements and Acceptance Criteria

| ID | Capability | Acceptance Criteria |
|---|---|---|
| R01 | User registration | A valid account can be created with a unique email. |
| R02 | User authentication | Registered users can sign in using valid credentials. |
| R03 | Administrator authentication | Administrator credentials are accepted through a separate login. |
| R04 | Issue creation | A user can submit a title, description and priority. |
| R05 | Issue modification | Authorized users can update existing issue details. |
| R06 | Issue deletion | Authorized users can remove issues and their associated comments. |
| R07 | User assignment | Administrators can assign or unassign a registered member. |
| R08 | Status tracking | Authorized users can update Open, In Progress and Closed states. |
| R09 | Discussions | Authenticated members can add and retrieve issue comments. |
| R10 | Dashboard | Counts accurately reflect stored issue states. |
| R11 | Issue discovery | Members can search issues and filter them by status. |
| R12 | Personal workspace | Members can access their created and assigned issues. |

## 6. Operational Process

An issue passes through the following workflow:

```text
Report Issue
     |
     v
Open
     |
     v
Administrator assigns responsibility
     |
     v
In Progress
     |
     v
Discussion and resolution
     |
     v
Closed
```

Issue status changes are persisted in the database and reflected in dashboard statistics. Issues can also be reopened if further work is required.

## 7. Business Rules

- Every issue must have a title and description.
- Each newly reported issue begins in the Open state.
- Priority must be Low, Medium, High or Urgent.
- Only administrators can assign issues.
- Administrators can edit or delete any issue.
- Regular members can edit or delete issues they created.
- Creators, assigned members and administrators can update issue status.
- Public registration must not create administrative accounts.
- Authentication is required for issue and comment operations.
- Comments are linked to their respective issues.

## 8. Quality Requirements

### Information Protection

Account passwords must be hashed, protected requests authenticated and administrative permissions enforced by the backend.

### User Experience

The interface should provide understandable navigation, accessible controls, clear status indicators and meaningful feedback.

### Data Persistence

Issue records, accounts and comments must be maintained in MongoDB and remain available across sessions.

### Maintainability

Application logic must be separated into routes, controllers, models and middleware. Frontend functionality should be organized into reusable components and pages.

## 9. Deployment

### 9.1 Hosting Approach

ResolveDesk uses independently hosted frontend, backend and database services.

```text
GitHub Repository
       |
       +---- Vercel (React Interface)
       |
       +---- Render (Express API)
                      |
                 MongoDB Atlas
```

Vercel delivers the browser application. Render processes API requests and communicates with MongoDB Atlas. GitHub provides source control and deployment integration.

### 9.2 Required Infrastructure

| Service | Responsibility |
|---|---|
| GitHub | Source code management |
| Vercel | Frontend hosting |
| Render | API hosting |
| MongoDB Atlas | Persistent cloud database |

### 9.3 Database Configuration

1. Create or select a MongoDB Atlas cluster.
2. Configure a database user with appropriate permissions.
3. Configure network access for the backend hosting service.
4. Obtain the database connection URI.
5. Store the URI in the backend MONGO_URI environment variable.

### 9.4 API Release Procedure

1. Create a Render Web Service.
2. Connect the ResolveDesk GitHub repository.
3. Select the main branch.
4. Configure backend as the root directory.
5. Set npm ci as the build command.
6. Set node server.js as the start command.
7. Configure database credentials, JWT secret, administrator credentials and CLIENT_ORIGIN.
8. Deploy the service.
9. Verify the /api/health endpoint.

### 9.5 Frontend Release Procedure

1. Import the repository into Vercel.
2. Select the Vite framework preset.
3. Set frontend as the root directory.
4. Set npm run build as the build command.
5. Set dist as the output directory.
6. Configure the production API URL in frontend/src/services/api.js.
7. Deploy the application.
8. Configure the backend CLIENT_ORIGIN using the final frontend URL.

The frontend vercel.json configuration supports direct navigation and page refreshes for React Router routes.

### 9.6 Release Updates

Changes are committed locally and pushed to the GitHub deployment branch. Connected hosting services rebuild and release the application when automatic deployment is enabled.

After an update, verify build logs, API availability, authentication, database operations and frontend navigation.

If a release fails, restore the previous working deployment or revert the problematic Git commit.


### 9.7 Hosted Application Addresses

- Frontend URL: https://resolve-desk-seven.vercel.app
- API URL: https://resolvedesk-api-acuz.onrender.com
- Repository URL: https://github.com/sandhyabaliga/ResolveDesk
- Health Check: https://resolvedesk-api-acuz.onrender.com/api/health

## 10. Verification Plan

The application is verified through the following scenarios:

- Register and authenticate a team member.
- Authenticate an administrator.
- Report and modify an issue.
- Assign an issue to a registered member.
- Update issue status using an authorized account.
- Add and retrieve comments.
- Delete an issue and confirm updated dashboard counts.
- Verify the hosted application after deployment.

## 11. Constraints

The current release focuses on issue management for a shared team workspace. Hosting performance may depend on the selected service plans.

Email notification, password recovery, file attachments and detailed audit history are outside the scope of this release.

## 12. Completion Criteria

The project is ready for submission when all required features operate correctly, the application is accessible through its hosted URL, and the GitHub repository contains sufficient documentation for another developer to run and deploy it.


Sandhyalaxmi Baliga
