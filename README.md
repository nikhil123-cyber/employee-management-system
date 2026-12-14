# Employee Management System

A web-based Employee Management System built using Next.js, React, and MySQL.

This application allows users to register, log in, and manage employee and department records through a database-connected dashboard.

## Features

- User registration and login authentication
- Secure password hashing
- Session-based authentication
- Protected dashboard access
- Employee management (Add, View, Edit, Delete)
- Department management
- Search employees
- MySQL database integration


## Technologies Used

- **Frontend:** Next.js, React, JavaScript
- **Backend:** Next.js API Routes
- **Database:** MySQL
- **Database Connection:** mysql2
- **Authentication:** JWT, jose
- **Password Hashing:** bcryptjs
- **Styling:** CSS
- **Version Control:** Git and GitHub


## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/nikhil123-cyber/employee-management-system.git
```

### 2. Open the project folder

```bash
cd employee-management-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

Visit http://localhost:3000


## Environment Variables

Create a file named `.env.local` in the project root directory and add the following variables:

```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=employee_management
SESSION_SECRET=your_generated_secret
```

Replace the example values with your own MySQL credentials.

**Important:** Never upload `.env.local` to GitHub or share your database password or session secret.


## Database Setup

1. Make sure MySQL Server is installed and running.
2. Open MySQL Workbench or your MySQL command line.
3. Create the project database:

```sql
CREATE DATABASE employee_management;
```

4. Make sure the required tables (`users`, `departments`, and `employees`) are created in this database.
5. Configure your MySQL credentials in `.env.local` before starting the application.


**Note:** The database tables were created manually in MySQL. If you are setting up this project on a new system, you must create the `users`, `departments`, and `employees` tables before running the application.