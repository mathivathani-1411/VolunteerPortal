# Volunteer Activity & Participation Portal

A full-stack web application where **administrators** manage volunteer activities and **volunteers (users)** discover activities and register for them.

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Frontend | React 19, React Router DOM, Axios, custom CSS |
| Backend  | Java 17, Spring Boot 3.4.5, Spring Security, JWT (JJWT), BCrypt |
| Database | MySQL 8 |
| Build    | Maven (backend), Vite (frontend) |

## Project Structure

```
volunteerportal/
├── pom.xml                          # Maven dependencies (Spring Boot 3.4.5)
├── database.sql                     # Optional MySQL schema + sample data
├── postman/
│   └── VolunteerPortal.postman_collection.json
├── src/main/java/com/example/volunteerportal/
│   ├── VolunteerportalApplication.java
│   ├── config/
│   │   ├── SecurityConfig.java          # Spring Security + JWT filter chain
│   │   └── AdminInitializer.java        # Creates the first ADMIN on startup
│   ├── controller/
│   │   ├── AuthController.java          # /api/auth/register, /api/auth/login
│   │   ├── ActivityController.java      # /api/activities (CRUD)
│   │   ├── RegistrationController.java  # /api/registrations (user)
│   │   └── AdminController.java         # /api/admin (admin only)
│   ├── dto/                             # Request/response DTOs + ErrorResponse
│   ├── entity/                          # User, Activity, Registration + enums
│   ├── exception/                       # GlobalExceptionHandler + custom exceptions
│   ├── repository/                      # Spring Data JPA repositories
│   ├── security/
│   │   ├── JwtService.java              # Token generation/validation
│   │   ├── JwtAuthenticationFilter.java # Reads Bearer token on each request
│   │   └── CustomUserDetailsService.java
│   └── service/                         # AuthService, ActivityService,
│                                        # RegistrationService, AdminService
├── src/main/resources/application.properties
└── frontend/                        # React + Vite application
    └── src/
        ├── api/axios.js             # Axios instance + JWT interceptor
        ├── context/AuthContext.jsx  # Login state (localStorage)
        ├── components/              # Navbar, ProtectedRoute, cards, badges
        └── pages/                   # All screens (common, user, admin)
```

## Roles & Rules

- **USER (Volunteer)** — registers, browses activities, registers/cancels for activities, views status.
- **ADMIN** — everything a user can do, plus full CRUD on activities and approve/reject on registrations.
- Public registration **always** creates a `USER`. The first `ADMIN` is created automatically on backend startup from `admin.email` / `admin.password` in `application.properties` — change these before deploying.
- A user cannot have two active (PENDING or APPROVED) registrations for the same activity, and an activity cannot exceed `max_volunteers` approved volunteers.

## Prerequisites

- Java 17+
- Maven (or use the included `mvnw` wrapper)
- MySQL 8 running locally (XAMPP, MySQL Installer, or a service)
- Node.js 18+

## 1. Database Setup (MySQL Workbench)

1. Open MySQL Workbench and connect to your local server.
2. Run the contents of `database.sql` (optional — Hibernate `ddl-auto=update` creates the tables automatically, but this file also inserts sample activities).
3. Or just create the schema manually:

```sql
CREATE DATABASE IF NOT EXISTS volunteer_portal
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## 2. Backend Setup (IntelliJ IDEA)

1. **File → Open** → select the `volunteerportal` folder (the one containing `pom.xml`).
2. Wait for Maven to import dependencies.
3. Edit `src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD   # <-- change this
admin.email=admin@volunteerportal.com
admin.password=admin123                          # <-- change before deploying
jwt.secret=a-long-random-secret-key-change-this-in-production-0123456789
```

4. Run the application: click the green arrow next to `VolunteerportalApplication`, or in a terminal:

```bash
cd volunteerportal
./mvnw spring-boot:run        # Linux/Mac
mvnw.cmd spring-boot:run      # Windows
```

5. Backend runs at **http://localhost:8081**. On first start it creates the `users`, `activities`, and `registrations` tables and seeds the admin account.

## 3. Frontend Setup (VS Code)

1. Open a terminal in `volunteerportal/frontend`.
2. Install dependencies (already done if `node_modules` exists):

```bash
npm install
```

3. Start the dev server:

```bash
npm run dev
```

4. Open **http://localhost:5175** (port is fixed in `vite.config.js` — port 5173 is used by another project on this machine).

The frontend calls the backend at `http://localhost:8081/api` (configured in `src/api/axios.js`).

## 4. Default Accounts

| Role  | Email                        | Password   |
|-------|------------------------------|------------|
| ADMIN | admin@volunteerportal.com    | admin123   |
| USER  | register via the UI          | —          |

## 5. Testing the API with Postman

1. Import `postman/VolunteerPortal.postman_collection.json` into Postman.
2. The `baseUrl` variable is already set to `http://localhost:8081/api`.
3. Run **Auth → Login** — the collection automatically saves the returned JWT into the `token` variable and sends it as `Authorization: Bearer <token>` on protected requests.
4. Suggested flow:
   - Login as admin → **Create Activity**.
   - Login as a user (register first) → **Register For Activity** → **My Registrations**.
   - Login as admin again → **Approve Registration** → **Admin Dashboard**.

### Sample requests

**Register** `POST /api/auth/register`
```json
{ "name": "John Volunteer", "email": "john@example.com", "password": "password123" }
```
→ `201 Created` with `{ token, userId, name, email, role: "USER" }`

**Login** `POST /api/auth/login`
```json
{ "email": "admin@volunteerportal.com", "password": "admin123" }
```
→ `200 OK` with `{ token, ..., role: "ADMIN" }`

**Create activity** `POST /api/activities` (Bearer token, ADMIN)
```json
{
  "title": "Beach Cleanup",
  "description": "Collect trash along the shore.",
  "category": "Environment",
  "location": "Sunny Beach",
  "activityDate": "2026-12-20T09:00:00",
  "maxVolunteers": 25
}
```
→ `201 Created` with `ActivityResponse` (includes `approvedCount`, `spotsRemaining`)

**Register for activity** `POST /api/registrations/{activityId}` (Bearer token)
→ `201 Created` with `RegistrationResponse` (`status: "PENDING"`). Returns `409` if already registered.

**Admin dashboard** `GET /api/admin/dashboard` (Bearer token, ADMIN)
→ totals for users, activities, registrations, pending/approved/rejected counts, and 5 recent registrations.

## 6. API Summary

| Method | Endpoint                              | Access  | Description                    |
|--------|---------------------------------------|---------|--------------------------------|
| POST   | /api/auth/register                    | Public  | Register (always USER role)    |
| POST   | /api/auth/login                       | Public  | Login, returns JWT             |
| GET    | /api/activities                       | Public  | List activities                |
| GET    | /api/activities/{id}                  | Public  | Activity details               |
| POST   | /api/activities                       | ADMIN   | Create activity                |
| PUT    | /api/activities/{id}                  | ADMIN   | Update activity                |
| DELETE | /api/activities/{id}                  | ADMIN   | Delete activity                |
| POST   | /api/registrations/{activityId}       | USER    | Register for activity          |
| GET    | /api/registrations/my                 | USER    | My registrations               |
| PUT    | /api/registrations/{id}/cancel        | USER    | Cancel own registration        |
| GET    | /api/admin/registrations              | ADMIN   | All registrations              |
| PUT    | /api/admin/registrations/{id}/approve | ADMIN   | Approve                        |
| PUT    | /api/admin/registrations/{id}/reject  | ADMIN   | Reject                         |
| GET    | /api/admin/dashboard                  | ADMIN   | Dashboard statistics           |

## 7. Building for Production

**Backend**
```bash
cd volunteerportal
mvnw clean package
java -jar target/volunteerportal-0.0.1-SNAPSHOT.jar
```

**Frontend**
```bash
cd frontend
npm run build      # outputs to frontend/dist
```
Serve `dist/` with any static host (Nginx, Apache, or `npx serve dist`). For production, point `src/api/axios.js` `API_BASE_URL` at your deployed API domain and rebuild.

## 8. Troubleshooting

- **`Access denied for user 'root'@'localhost'`** — wrong MySQL password in `application.properties`.
- **`Communications link failure`** — MySQL isn't running, or the port differs (change the port in the JDBC URL).
- **`403 Forbidden` on admin APIs** — you're logged in as USER, or the token expired (24h). Log in again as admin.
- **CORS errors in the browser** — `SecurityConfig.corsConfigurationSource()` allows `localhost:5175`, `localhost:5173`, `localhost:3000`, and `127.0.0.1:5175`. Add your frontend origin there if you deploy elsewhere.
- **Tables not created** — check `spring.jpa.hibernate.ddl-auto=update` in `application.properties` and that the schema name in the JDBC URL is `volunteer_portal`.
