
# CareerTrack

**Your Career. Your Future.**

CareerTrack is a full-stack job application management platform designed to help job seekers organize applications, manage interviews, analyze their progress, and take control of their job search.

This independent software engineering project emphasizes scalable architecture, database integrity, security, reliability, and maintainable development practices.

## Project Status

Currently in active development.

### Implemented Features

- Full-stack React and Express application
- TypeScript across the frontend and backend
- PostgreSQL database infrastructure using Docker
- Prisma ORM and database migrations
- Relational database models for users, applications, interviews, and status history
- REST API foundation
- Live system health monitoring
- Automatic service recovery detection
- Graceful handling of backend and database outages
- Environment-based configuration
- HTTP security headers using Helmet
- Configurable CORS policies

### Planned Features

- Secure user registration and authentication
- User-specific authorization
- Job application management
- Interview scheduling and tracking
- Application status history
- Interactive analytics dashboard
- Search, filtering, and sorting
- Responsive user interface
- Automated testing and CI/CD
- Cloud deployment

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, CSS |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL 17 |
| ORM | Prisma 6.12.0 |
| Infrastructure | Docker, Docker Compose |
| Security | Helmet, CORS, environment variables |
| Development | ESLint, Git, GitHub, VS Code |

## System Architecture

CareerTrack follows a layered full-stack architecture.

```text
React + TypeScript Frontend
             |
             | HTTP / REST API
             v
Express + TypeScript Backend
             |
             | Prisma ORM
             v
PostgreSQL Database
       Docker Container
```

The frontend communicates with the backend through HTTP requests. The backend handles application logic and database communication through Prisma ORM.

PostgreSQL runs inside a Docker container with persistent volume storage.

## Database Design

The database consists of four primary application models.

| Model | Purpose |
|---|---|
| User | User identity and account information |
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

## Project Structure

```text
careertrack/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   ├── .env.example
│   └── package.json
├── .env.example
├── .gitignore
├── docker-compose.yml
├── LICENSE
└── README.md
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

Root configuration:

```env
POSTGRES_USER=careertrack_user
POSTGRES_PASSWORD=your_database_password
POSTGRES_DB=careertrack
```

Backend configuration:

```env
DATABASE_URL="postgresql://careertrack_user:your_database_password@127.0.0.1:5432/careertrack?schema=public"
PORT=5000
CLIENT_URL=http://localhost:5173
```

Frontend configuration:

```env
VITE_API_URL=http://localhost:5000
```

Replace the placeholder password with your own local development password. Ensure that the root and backend database credentials match. URL-encode special characters in the database connection URL when necessary.

Never commit actual `.env` files or credentials to version control.

### 3. Start PostgreSQL

From the project root:

```bash
docker compose up -d
```

Verify the database container:

```bash
docker compose ps
```

Wait until the PostgreSQL container reports a healthy status.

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

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message and version |
| GET | `/api/health` | API and database health status |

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

The frontend periodically checks the backend health endpoint and displays the current connection status.

The following scenarios have been manually verified:

| Scenario | Result |
|---|---|
| Normal system operation | Passed |
| Database outage detection | Passed |
| Graceful database error handling | Passed |
| Automatic database recovery detection | Passed |
| Backend outage detection | Passed |
| Automatic backend recovery detection | Passed |

The frontend detects service recovery without requiring a manual page refresh.

## Development Commands

### Backend

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate Prisma Client and compile TypeScript |
| `npm start` | Start the compiled backend |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Create and apply development migrations |
| `npm run db:studio` | Open Prisma Studio |
| `npm audit` | Check dependencies for known vulnerabilities |

On Windows, stop the running backend before regenerating Prisma Client or running the backend build to avoid query engine file locks.

### Frontend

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

## Security Practices

- Environment variables excluded from version control
- Public environment templates containing placeholder credentials
- HTTP security headers through Helmet
- Configurable CORS policies
- PostgreSQL port restricted to localhost
- Database constraints and relational integrity
- Dependency vulnerability auditing
- Password hash storage field prepared for future authentication

Both frontend and backend dependency audits reported zero known vulnerabilities during the Milestone 2 verification.

Authentication, authorization, password hashing, and additional production security controls are planned for subsequent milestones.

## Quality Assurance

Current verification includes:

- Successful backend TypeScript compilation
- Successful frontend production build
- Successful frontend ESLint verification
- Prisma schema validation
- Database migration verification
- Frontend and backend dependency audits
- Manual system reliability testing

Automated unit tests, integration tests, and continuous integration are planned for future development.

## Development Roadmap

- [x] Milestone 1: Full-stack project foundation
- [x] Milestone 2: Database and persistence
- [ ] Milestone 3: User authentication and authorization
- [ ] Milestone 4: Job application management
- [ ] Milestone 5: Interview scheduling
- [ ] Milestone 6: Dashboard and analytics
- [ ] Milestone 7: UI/UX design and refinement
- [ ] Milestone 8: Automated testing and CI/CD
- [ ] Milestone 9: Deployment and portfolio presentation

## Development Workflow

CareerTrack is developed using a milestone-based workflow that incorporates:

- Feature branches
- Descriptive Git commits
- Pull requests
- Incremental feature development
- Security and build verification
- Technical documentation

## Author

**Muniib Omar**

Computer Science Graduate | CompTIA Security+ Certified

- GitHub: https://github.com/Muniib-Omar
- LinkedIn: https://www.linkedin.com/in/muniib-omar

## License

This project is licensed under the MIT License. See the LICENSE file for details.
