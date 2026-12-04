# Student Records Manager

A small CRUD web app for managing student records (name, course, year level).
Built by a team of five using Git, GitHub and VS Code.

- **Frontend:** HTML, CSS, JavaScript (`fetch()`, no page reloads)
- **Backend:** PHP 8 with PDO and prepared statements, returning JSON
- **Database:** MySQL / MariaDB

## Team Members and Roles

| Member | Role | Feature | Branch |
|--------|------|---------|--------|
| NAVEA, MERIELYN  B. | Team Leader / Repo Maintainer | Setup, database, docs | `feature/setup-docs` |
| NONSOL, JHON REIVEN  A. | Full-stack developer | Create (add a student) | `feature/create` |
| NAÑOZ, LEANN JAE  C. | Full-stack developer | Read (list + search) | `feature/read` |
| NAPA, ALJON  M. | Full-stack developer | Update (edit a student) | `feature/update` |
| MULLES, JEROME  T. | Full-stack developer / UI | Delete + styling | `feature/delete` |

## Setup Instructions

### 1. Requirements
- Git, Visual Studio Code, Docker (Apache, PHP 8, MySQL/MariaDB, phpMyAdmin)
- VS Code extensions: PHP Intelephense, GitHub Pull Requests

### 2. Clone the repository
Clone it inside your Docker web folder:

```
cd C:\docker-php83\src
git clone https://github.com/merielynv/student-records-crud.git
```

### 3. Start Docker
Start your Docker containers (Apache/PHP, MySQL and phpMyAdmin).

### 4. Import the database
1. Open phpMyAdmin.
2. Click **Import**.
3. Choose `database/database.sql` and click **Import** (or **Go**).
4. (Optional) Import `database/seed.sql` the same way to add 5 sample students.

### 5. Run the app
Open <http://localhost:8083/student-records-crud/> in your browser.

> If your MySQL has a password, change `config/db.php` on your own computer only and do not commit that change.

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `api/create.php` | POST | Add a student |
| `api/read.php` | GET | List students (optional `?search=text`) |
| `api/update.php` | PUT | Edit a student |
| `api/delete.php` | DELETE | Delete a student |

## Team Rules
1. Nobody pushes directly to `main`. All changes go through a pull request.
2. Every PR needs at least one approval from the assigned reviewer.
3. Pull the latest `main` before starting work each session.
4. Commit small and often, using prefixes like `feat:`, `fix:`, `docs:`, `style:`, `chore:`.
5. Database structure changes go into `database/database.sql` through a PR.

Team motto: TBD
Personal motto (Nonsol): almost there Taiwan!
Personal motto (Nanos): Code
Personal motto (Napa): I am doom
Personal motto (Mulles): I am groot!