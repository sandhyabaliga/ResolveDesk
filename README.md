
# ResolveDesk

### From reported to resolved.

ResolveDesk is a MERN-based workspace that helps teams turn reported problems into actionable tasks. It brings issue ownership, team discussions and resolution tracking together in one application.

Rather than relying on scattered messages or manual records, team members can see what needs attention, who is responsible and how much work has been resolved.

## Live Application

## Live Application

- [Live Website](https://resolve-desk-seven.vercel.app)
- [Backend API](https://resolvedesk-api-acuz.onrender.com)
- [API Health Check](https://resolvedesk-api-acuz.onrender.com/api/health)
- [GitHub Repository](https://github.com/sandhyabaliga/ResolveDesk)

The backend is hosted on Render's free tier.
The first request after inactivity may take a minute.

## Application Capabilities

### Issue Workspace

- Report, modify and delete issues.
- Categorize urgency using Low, Medium, High and Urgent priorities.
- Track issues through Open, In Progress and Closed states.
- Search by title or description.
- Filter issues by status.
- View personally created or assigned issues.

### Team Collaboration

- Register and authenticate team members.
- Provide a dedicated administrator login.
- Assign or unassign work to registered users.
- Maintain issue-specific discussions through comments.

### Progress Monitoring

- Display total issues and individual status counts.
- Show recently updated issues.
- Calculate the percentage of resolved issues.

## System Design

ResolveDesk follows a modular client-server architecture.

```text
             React Client
                  |
              REST API
                  |
          Express Application
                  |
        Routes and Middleware
                  |
             Controllers
                  |
           Mongoose Models
                  |
              MongoDB
```

React handles the interface and application state. Express handles requests, authentication, permissions and business operations. Mongoose provides structured access to persistent MongoDB collections.

## Tools and Frameworks

| Area | Technology |
|---|---|
| Interface | React, CSS3, Vite |
| Navigation | React Router |
| HTTP communication | Axios |
| Server | Node.js, Express |
| Database access | Mongoose |
| Storage | MongoDB |
| Authentication | JWT, bcryptjs |
| Configuration | dotenv |
| Hosting | Vercel, Render, MongoDB Atlas |
| Version control | Git, GitHub |

## Source Organization

```text
ResolveDesk/
├── backend/
│   ├── config/          Database and administrator initialization
│   ├── controllers/     Authentication and issue operations
│   ├── middleware/      Permission checks
│   ├── models/          MongoDB schemas
│   ├── routes/          REST endpoints
│   └── server.js        Express entry point
├── frontend/
│   ├── src/
│   │   ├── components/  Reusable UI elements
│   │   ├── context/     Authentication state
│   │   ├── pages/       Application screens
│   │   ├── services/    API configuration
│   │   ├── App.jsx      Application routing
│   │   └── App.css      Interface styling
│   └── vercel.json     Client-side route rewrites
├── README.md
└── BRD.md
```

## Access Control

Regular members can report issues, edit or delete their own reports, update issues they own or have been assigned, and participate in discussions.

Administrators can manage all reported issues and assign responsibility to registered members. Permission checks take place on the server rather than relying solely on the interface.

## Running Locally

### Requirements

- Node.js 22.12+ or a newer compatible version
- npm
- MongoDB Community Server or Atlas
- Git

### 1. Start the API

```bash
cd backend
npm install
node server.js
```

Create and configure the backend `.env` file before starting the server.

### 2. Start the React application

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL displayed by Vite.

## Application Configuration

The production API URL is configured in
`frontend/src/services/api.js`.
The VITE_API_URL variable is used for local development.

### Backend environment variables

| Variable | Purpose |
|---|---|
| PORT | Express listening port |
| MONGO_URI | Database connection |
| JWT_SECRET | Token signing secret |
| ADMIN_NAME | Administrator display name |
| ADMIN_EMAIL | Administrator account email |
| ADMIN_PASSWORD | Initial administrator password |
| CLIENT_ORIGIN | Permitted frontend URL |

Example local configuration:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/resolvedesk_app
JWT_SECRET=replace_with_secure_random_value
ADMIN_NAME=Administrator
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace_with_secure_password
CLIENT_ORIGIN=http://localhost:5174
```

### Frontend environment variables

```env
VITE_API_URL=http://localhost:5001/api
```

The frontend origin must match the actual Vite URL. Keep real credentials in private environment files.

## Data Structure

The system uses three MongoDB collections:

- Users: identity, hashed password, account role and timestamps.
- Issues: title, description, priority, status, creator, assignee and timestamps.
- Comments: message, issue reference, author reference and timestamps.

Separate references allow issues, user identities and discussions to remain logically organized.

## API Reference

### Account Operations

| Method | Route | Purpose |
|---|---|---|
| POST | /api/auth/register | Create member account |
| POST | /api/auth/login | Member authentication |
| POST | /api/auth/admin/login | Administrator authentication |

Registration accepts name, email and password. Login accepts email and password.

### Issue Operations

| Method | Route | Purpose |
|---|---|---|
| GET | /api/issues | List workspace issues |
| POST | /api/issues | Report issue |
| PUT | /api/issues/:id | Modify issue |
| DELETE | /api/issues/:id | Remove issue |
| PATCH | /api/issues/:id/status | Change workflow state |
| PATCH | /api/issues/:id/assign | Assign ownership |
| GET | /api/issues/dashboard | Retrieve statistics |

Create and update operations accept title, description and priority. Status updates accept status. Assignment accepts userId.

### Discussion and User Operations

| Method | Route | Purpose |
|---|---|---|
| GET | /api/issues/:id/comments | Read discussion |
| POST | /api/issues/:id/comments | Post message |
| GET | /api/users | List assignable members |
| GET | /api/health | Check API availability |

Comment creation accepts message.

Authenticated requests use:

```http
Authorization: Bearer <JWT_TOKEN>
```

## Security Measures

Passwords are hashed before storage. Eight-hour JWT tokens identify authenticated users. Middleware verifies credentials and role permissions before protected operations are executed.

Public registration cannot grant administrator privileges. Deployment secrets are stored outside the source repository.

## Deployment Strategy

The frontend is hosted separately from the API so each application can be built and updated independently.

- Vercel serves the React production build.
- Render runs the Express API.
- MongoDB Atlas maintains persistent application data.

See BRD.md for deployment configuration and update instructions.

## Verification

Local manual testing covered:

- Account registration and both login types
- Issue creation, editing and deletion
- Administrator assignment
- Assigned-user status updates
- Comment creation
- Dashboard count changes

## Author

Sandhyalaxmi Baliga
