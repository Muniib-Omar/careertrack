
<p align="center">
  <img src="frontend/public/careertrack-logo.svg" alt="CareerTrack Pathway Logo" width="110" />
</p>

# CareerTrack

**Your career. Your progress. One place.**

CareerTrack is a full-stack job application management platform designed to help job seekers organize applications, manage interviews, analyze their progress, and take control of their job search.

This independent software engineering project emphasizes scalable architecture, database integrity, application security, system reliability, and maintainable development practices.

## Project Status

CareerTrack is currently in active development.

The project has implemented its full-stack foundation, relational database infrastructure, and user authentication system. Job application management is the next major development milestone.

### Implemented Features

#### Application Foundation

- Full-stack React and Express application
- TypeScript across the frontend and backend
- PostgreSQL database infrastructure using Docker
- Prisma ORM and database migrations
- Relational database models
- REST API foundation
- Environment-based configuration
- Backend and database health endpoint

#### Authentication and Security

- User registration and login
- Secure password hashing using Argon2id
- JWT-based authentication
- HTTP-only authentication cookies
- One-hour authentication sessions
- Session restoration after browser refresh
- Protected and public route management
- Secure logout
- Authentication request rate limiting
- Server-side input validation using Zod
- HTTP security headers using Helmet
- Configurable CORS policies
- Request origin validation
- Centralized API error handling

#### System Reliability

- Authentication session verification
- Dedicated session recovery screen
- Graceful handling of temporary connection failures
- Retry-based session recovery without refreshing the browser
- Distinction between unauthorized sessions and server failures
- Restoration of valid authenticated sessions after backend recovery

#### User Interface

- Responsive login and registration pages
- Protected dashboard
- Account information display
- Password visibility controls
- Form validation and error feedback
- Loading and session recovery screens
- Custom Pathway logo and favicon
- Midnight Indigo visual theme
- Centralized CSS design variables

#### Quality Assurance

- Automated backend testing with Vitest
- API endpoint testing with Supertest
- Password hashing and verification tests
- JWT creation and validation tests
- Authentication input validation tests
- Security middleware tests
- Manual full-stack and reliability testing
- Frontend and backend dependency auditing

### Planned Features

- User-specific resource authorization
- Job application creation, editing, and deletion
- Application status management
- Application search, filtering, and sorting
- Interview scheduling and tracking
- Application status history
- Interactive analytics dashboard
- Additional interface customization
- Automated frontend and database integration testing
- Continuous integration and deployment
- Cloud deployment

## Branding and Design

CareerTrack uses a custom visual identity called Pathway.

The logo represents progress, career development, and the different paths individuals take toward professional opportunities.

The Midnight Indigo theme provides a consistent visual experience across authentication pages, the dashboard, and recovery screens.

| Color | Hex Code |
|---|---|
| Midnight | `#0F172A` |
| Indigo | `#4F46E5` |
| Periwinkle | `#818CF8` |
| Horizon | `#E0E7FF` |
| Snow | `#F8FAFC` |

Theme variables are centralized in `frontend/src/index.css` to support maintainability and future customization.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, CSS |
| Routing | React Router |
| State Management | React Context, React Hooks |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL 17 |
| ORM | Prisma 6.12.0 |
| Authentication | JSON Web Tokens, HTTP-only cookies |
| Password Security | Argon2id |
| Validation | Zod |
| API Security | Helmet, CORS, Express Rate Limit |
| Testing | Vitest, Supertest |
| Infrastructure | Docker, Docker Compose |
| Development | ESLint, Git, GitHub, VS Code |

## System Architecture

CareerTrack follows a layered full-stack architecture that separates presentation, application logic, authentication, and data persistence.

```mermaid
flowchart TD
    A[React Frontend] --> B[Authentication Context]
    B --> C[API Service]
    C -->|HTTP REST API| D[Express Backend]
    D --> E[Security Middleware]
    E --> F[API Routes]
    F --> G[Controllers]
    G --> H[Services]
    H --> I[Prisma ORM]
    I --> J[(PostgreSQL)]
```

### Frontend Architecture

The frontend is organized into reusable components, pages, hooks, context providers, service modules, and TypeScript interfaces.

The authentication context manages user identity, session verification, authentication state, and session recovery.

React Router controls access to public and protected pages.

The API service centralizes HTTP communication and error handling.

### Backend Architecture

The backend separates responsibilities into dedicated layers:

| Layer | Responsibility |
|---|---|
| Configuration | Environment validation and database initialization |
| Routes | API endpoint definitions |
| Controllers | HTTP request and response handling |
| Services | Business logic and database operations |
| Middleware | Authentication and request protection |
| Schemas | Request validation |
| Utilities | Password hashing, JWTs, and cookie configuration |
| Tests | Automated functional and security verification |

The Express application is separated from the server entry point to support automated API testing without starting a dedicated development server.

### Database Infrastructure

PostgreSQL runs inside a Docker container with persistent volume storage.

Prisma provides database access, relational models, and migration management.

## Authentication Architecture

### Registration

1. The user submits registration information.
2. The backend validates the request using Zod.
3. The password is hashed using Argon2id.
4. The user account is created in PostgreSQL.
5. A signed JWT is generated.
6. The JWT is returned in an HTTP-only cookie.
7. The frontend updates its authentication state.
8. The user is redirected to the protected dashboard.

### Login

1. The user submits an email address and password.
2. The backend validates the request.
3. The account is retrieved from PostgreSQL.
4. The submitted password is verified against its stored hash.
5. A signed authentication token is generated.
6. The session cookie is issued.
7. The frontend grants access to protected pages.

### Session Verification

When CareerTrack loads, the frontend requests the current authenticated user.

```mermaid
flowchart TD
    A[Application Starts] --> B[Verify Session]
    B --> C{API Response}
    C -->|200 OK| D[Authenticated User]
    C -->|401 Unauthorized| E[Unauthenticated User]
    C -->|Connection or Server Error| F[Recovery Screen]
    D --> G[Dashboard]
    E --> H[Login or Registration]
    F --> I[Try Again]
    I --> B
```

A temporary connection failure does not automatically invalidate an existing session.

The recovery screen allows the user to retry session verification without refreshing the application.

If the existing session remains valid, the authenticated dashboard can be restored without requiring another login.

### Logout

Logging out clears the authentication cookie and resets the frontend authentication state.

Protected routes then redirect unauthenticated users to the login page.

## Database Design

The database consists of four primary application models.

| Model | Purpose |
|---|---|
| User | User identity, account information, and password hash |
| Application | Job application details and current status |
| Interview | Interview scheduling and outcomes |
| StatusHistory | Historical application status changes |

### Entity Relationships

```mermaid
erDiagram
    User ||--o{ Application : owns
    Application ||--o{ Interview : contains
    Application ||--o{ StatusHistory : records
```

The database schema includes:

- UUID primary keys
- Foreign key relationships
- Unique email constraints
- Indexed database fields
- Enumerated application and interview statuses
- Automatic creation and modification timestamps
- Cascading deletion of dependent records
- Decimal fields for salary information

### Application Statuses

The database supports the following application statuses:

| Status | Description |
|---|---|
| SAVED | Opportunity saved for future consideration |
| APPLIED | Application submitted |
| SCREENING | Initial screening process |
| INTERVIEWING | Interview process underway |
| OFFER | Employment offer received |
| ACCEPTED | Employment offer accepted |
| REJECTED | Application rejected |
| WITHDRAWN | Application withdrawn |

The application, interview, and status history models are established in the database. Their user-facing management features will be implemented in subsequent milestones.

## Project Structure

```text
careertrack/
|-- backend/
|   |-- prisma/
|   |   |-- migrations/
|   |   `-- schema.prisma
|   |-- src/
|   |   |-- config/
|   |   |   |-- database.ts
|   |   |   `-- env.ts
|   |   |-- controllers/
|   |   |   `-- auth.controller.ts
|   |   |-- middleware/
|   |   |   `-- auth.middleware.ts
|   |   |-- routes/
|   |   |   `-- auth.routes.ts
|   |   |-- schemas/
|   |   |   `-- auth.schema.ts
|   |   |-- services/
|   |   |   `-- auth.service.ts
|   |   |-- tests/
|   |   |-- utils/
|   |   |   |-- cookie.ts
|   |   |   |-- password.ts
|   |   |   `-- token.ts
|   |   |-- app.ts
|   |   `-- server.ts
|   |-- .env.example
|   |-- package.json
|   |-- tsconfig.json
|   `-- vitest.config.ts
|-- frontend/
|   |-- public/
|   |   |-- careertrack-logo.svg
|   |   `-- favicon.svg
|   |-- src/
|   |   |-- components/
|   |   |   |-- LoadingScreen.tsx
|   |   |   |-- Logo.tsx
|   |   |   |-- ProtectedRoute.tsx
|   |   |   |-- PublicRoute.tsx
|   |   |   `-- SessionErrorScreen.tsx
|   |   |-- context/
|   |   |   |-- AuthContext.ts
|   |   |   `-- AuthProvider.tsx
|   |   |-- hooks/
|   |   |   `-- useAuth.ts
|   |   |-- pages/
|   |   |   |-- DashboardPage.tsx
|   |   |   |-- LoginPage.tsx
|   |   |   `-- RegisterPage.tsx
|   |   |-- services/
|   |   |   `-- auth.service.ts
|   |   |-- types/
|   |   |   `-- auth.ts
|   |   |-- App.tsx
|   |   |-- App.css
|   |   |-- index.css
|   |   `-- main.tsx
|   |-- .env.example
|   `-- package.json
|-- .env.example
|-- .gitignore
|-- docker-compose.yml
|-- LICENSE
`-- README.md
```

## Getting Started

### Prerequisites

- Node.js 24 LTS
- npm
- Git
- Docker Desktop or Docker Engine with Docker Compose

### 1. Clone the Repository

```bash
git clone https://github.com/Muniib-Omar/careertrack.git
cd careertrack
```

### 2. Configure Environment Variables

Create a `.env` file in each of the following locations using its corresponding `.env.example` template:

- Project root
- Backend directory
- Frontend directory

#### Root Configuration

```env
POSTGRES_USER=careertrack_user
POSTGRES_PASSWORD=your_database_password
POSTGRES_DB=careertrack
```

#### Backend Configuration

```env
DATABASE_URL="postgresql://careertrack_user:your_database_password@127.0.0.1:5432/careertrack?schema=public"
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
JWT_SECRET=replace_with_a_secure_random_secret
```

#### Frontend Configuration

```env
VITE_API_URL=http://localhost:5000
```

Replace the database password placeholder with a unique local development password.

Ensure that the root and backend database credentials match. URL-encode special characters in the database connection URL when necessary.

#### Generate a JWT Secret

Run the following command using Node.js:

```bash
node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
```

Copy the generated value into the `JWT_SECRET` variable in `backend/.env`.

The backend requires a JWT secret of at least 64 characters. The command above generates 64 random bytes represented as 128 hexadecimal characters.

Keep the generated secret private.

Never commit actual `.env` files, passwords, or authentication secrets to version control.

### 3. Start PostgreSQL

From the project root:

```bash
docker compose up -d
```

Verify the database container:

```bash
docker compose ps
```

Wait until PostgreSQL reports a healthy status.

### 4. Configure the Backend

```bash
cd backend
npm ci
npm run db:generate
npx prisma migrate deploy
npm run dev
```

The backend will be available at:

http://localhost:5000

### 5. Configure the Frontend

Open a separate terminal from the project root:

```bash
cd frontend
npm ci
npm run dev
```

The frontend will be available at:

http://localhost:5173

### 6. Create an Account

Open CareerTrack in your browser and navigate to the registration page.

Create an account using your first name, last name, email address, and a password containing at least 15 characters.

Successful registration automatically creates an authenticated session and redirects the user to the dashboard.

Use `localhost` consistently for the frontend and backend to match the local authentication and origin configuration.

## API Endpoints

### General Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message and version |
| GET | `/api/health` | API and database health status |

### Authentication Endpoints

| Method | Endpoint | Authentication Required | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Create an account and session |
| POST | `/api/auth/login` | No | Authenticate an existing user |
| POST | `/api/auth/logout` | No | Clear the authentication cookie |
| GET | `/api/auth/me` | Yes | Retrieve the authenticated user |

Authentication requests use JSON request bodies where applicable.

Browser requests include credentials so the authentication cookie can be transmitted.

State-changing API requests must include the configured trusted origin.

### Registration Request

```json
{
  "firstName": "Example",
  "lastName": "User",
  "email": "user@example.com",
  "password": "ExamplePassword123!"
}
```

Successful registration returns HTTP 201, public account information, and an authentication cookie.

### Login Request

```json
{
  "email": "user@example.com",
  "password": "ExamplePassword123!"
}
```

Successful login returns HTTP 200, public account information, and an authentication cookie.

Passwords and password hashes are excluded from public user responses.

### Authentication Response Codes

| Status | Description |
|---|---|
| 200 | Successful request |
| 201 | Account created |
| 400 | Invalid request data |
| 401 | Invalid credentials or authentication required |
| 403 | Request origin not allowed |
| 404 | Endpoint not found |
| 409 | Registration conflict |
| 413 | Request body exceeds the configured limit |
| 429 | Authentication rate limit exceeded |
| 500 | Unexpected server error |

### Example Health Response

```json
{
  "status": "healthy",
  "service": "CareerTrack API",
  "database": "connected",
  "timestamp": "2026-12-24T00:00:00.000Z",
  "uptime": 120
}
```

The health endpoint returns HTTP 200 when the database is available and HTTP 503 when the database is unavailable.

## System Reliability

CareerTrack distinguishes between authentication failures and temporary service failures.

| Scenario | Application Behavior |
|---|---|
| Valid session | Display authenticated dashboard |
| Missing session | Display login or registration page |
| Invalid or expired session | Require authentication |
| Backend unavailable during session verification | Display recovery screen |
| Backend restored with valid session | Restore authenticated access after retry |
| Backend restored without valid session | Restore public authentication pages after retry |

The frontend uses a request timeout and provides user-friendly connection error messages.

The session recovery screen prevents temporary service outages from being incorrectly interpreted as expired authentication sessions.

The original Milestone 2 health monitoring interface was used to verify backend and database outage detection. It has since been replaced by the authentication interface, while the health API remains available.

## Security Practices

### Password Security

- Argon2id password hashing
- Unique salts generated during password hashing
- Minimum registration password length of 15 characters
- Maximum password length of 128 characters
- No plaintext password storage
- Password hashes excluded from public API responses

### Session Security

- JWT signing using HS256
- Explicit token algorithm verification
- Token issuer and audience validation
- One-hour token expiration
- HTTP-only authentication cookies
- SameSite Strict cookie configuration
- Secure cookies in production mode
- No authentication token storage in browser local storage
- Authentication middleware for protected API endpoints
- Cache-Control no-store on authentication responses

### API Security

- HTTP security headers through Helmet
- Configurable CORS policies
- Trusted-origin validation for state-changing requests
- Authentication rate limiting
- Strict request validation using Zod
- JSON request body size limits
- Centralized API error handling
- Generic invalid-credential messages
- Disabled Express identification header

Authentication endpoints are limited to 20 login or registration requests per IP address within a 15-minute window.

### Infrastructure Security

- Environment variables excluded from version control
- Public environment templates containing placeholders
- PostgreSQL port restricted to localhost
- Database constraints and relational integrity
- Dependency vulnerability auditing
- Generated build files excluded from version control

### Current Security Limitations

CareerTrack is a development-stage application and is not yet production-hardened.

Additional security work includes:

- Resource-level authorization for job applications and interviews
- Distributed rate limiting for multi-instance deployments
- Production reverse proxy and HTTPS configuration
- Session revocation and token lifecycle improvements
- Automatic session expiration detection while pages remain open
- Email verification and password recovery
- Multi-factor authentication
- Authentication enumeration and timing resistance
- Production logging and monitoring
- Additional security testing

The current rate limiter uses in-memory storage and resets when the backend process restarts.

Logging out clears the browser session cookie but does not revoke an already-issued JWT before its expiration.

A successful dependency audit does not guarantee the absence of application security vulnerabilities.

## Quality Assurance

CareerTrack uses automated and manual verification to validate functionality, security, and reliability.

### Automated Backend Testing

The backend currently contains 44 automated test cases across five test files.

| Test Suite | Tests | Result |
|---|---:|---|
| Password hashing and verification | 4 | Passed |
| JWT creation and validation | 7 | Passed |
| Authentication schema validation | 14 | Passed |
| Authentication API endpoints | 13 | Passed |
| API security controls | 6 | Passed |
| Total | 44 | Passed |

Automated tests cover:

- Argon2id password hashing
- Password verification and unique salts
- Valid, malformed, and expired JWTs
- Invalid signing secrets, issuers, and audiences
- Registration and login input validation
- Email normalization
- Registration conflicts
- Authentication cookie behavior
- Protected endpoint access
- Logout behavior
- Request origin validation
- Authentication response cache controls
- Security headers
- Invalid JSON requests
- Request body size limits
- Authentication rate limiting

Vitest is configured to discover original TypeScript tests under `src/tests`.

Compiled production files are excluded from test discovery, and test files are excluded from the backend production build.

### Manual Verification

| Verification Category | Checks | Result |
|---|---:|---|
| Backend authentication and security | 16 | Passed |
| Full-stack browser functionality | 15 | Passed |
| Session reliability and regression | 7 | Passed |
| Total | 38 | Passed |

The manual checks include real database operations, registration, login, logout, session persistence, password validation, protected route behavior, and responsive interface verification.

### Session Reliability Tests

| Scenario | Result |
|---|---|
| Recovery screen during backend outage | Passed |
| Retry while backend remains unavailable | Passed |
| Authenticated session recovery | Passed |
| Unauthenticated session recovery | Passed |
| Public route outage handling | Passed |
| Login and logout regression | Passed |
| Mobile recovery screen responsiveness | Passed |

### Final Verification Results

| Verification | Result |
|---|---|
| Automated backend tests | 44 of 44 passed |
| Backend TypeScript compilation | Passed |
| Prisma Client generation | Passed |
| Frontend production build | Passed |
| Frontend ESLint | Passed |
| Backend dependency audit | 0 known vulnerabilities reported |
| Frontend dependency audit | 0 known vulnerabilities reported |
| Environment file protection | Verified |
| Generated file protection | Verified |

Results reflect local development verification performed during Milestone 3.

The automated API tests use mocked authentication services. Real database behavior has been manually verified.

Automated database integration tests, frontend component tests, browser automation, coverage thresholds, and CI/CD are planned for subsequent development.

## Development Commands

### Backend

Run these commands from the backend directory.

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate Prisma Client and compile TypeScript |
| `npm start` | Start the compiled backend |
| `npm test` | Execute automated backend tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Create and apply development migrations |
| `npm run db:studio` | Open Prisma Studio |
| `npx prisma migrate status` | Check database migration status |
| `npm audit` | Check dependencies for known vulnerabilities |

On Windows, stop the running backend before regenerating Prisma Client or running the backend build to avoid query engine file locks.

### Frontend

Run these commands from the frontend directory.

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |
| `npm audit` | Check dependencies for known vulnerabilities |

### Docker

Run these commands from the project root.

| Command | Description |
|---|---|
| `docker compose up -d` | Start database infrastructure |
| `docker compose ps` | View container status |
| `docker compose stop` | Stop containers while preserving data |
| `docker compose start` | Restart existing containers |
| `docker compose logs postgres` | View PostgreSQL logs |

PostgreSQL data is stored in a persistent Docker volume.

Avoid removing the database volume unless intentionally resetting the local database.

## Development Roadmap

- [x] Milestone 1: Full-stack project foundation
- [x] Milestone 2: Database and persistence
- [x] Milestone 3: User authentication and session security
- [ ] Milestone 4: Job application management
- [ ] Milestone 5: Interview scheduling
- [ ] Milestone 6: Dashboard and analytics
- [ ] Milestone 7: UI/UX design and refinement
- [ ] Milestone 8: Comprehensive automated testing and CI/CD
- [ ] Milestone 9: Deployment and portfolio presentation

### Next Milestone

Milestone 4 will introduce CareerTrack's core job application management functionality.

Planned objectives include:

- Authenticated application management endpoints
- User-specific application ownership enforcement
- Create, read, update, and delete operations
- Application status management
- Application input validation
- Search, filtering, and sorting
- Application status history
- Frontend application management interface
- Automated and manual verification

## Development Workflow

CareerTrack is developed using a milestone-based workflow that incorporates:

- Feature branches
- Descriptive Git commits
- Pull requests
- Incremental feature development
- Separation of application responsibilities
- Security and build verification
- Automated and manual testing
- Technical documentation
- Continuous architectural improvement

Each major milestone is developed and verified before integration into the main branch.

## Author

**Muniib Omar**

Computer Science Graduate | CompTIA Security+ Certified

- GitHub: https://github.com/Muniib-Omar
- LinkedIn: https://www.linkedin.com/in/muniib-omar

## License

This project is licensed under the MIT License. See the LICENSE file for details.
