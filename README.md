# ServiceDesk 360

**IT Support & Ticket Management Platform**

ServiceDesk 360 is a web-based helpdesk application designed to help companies manage customer support requests, organize tickets, and improve communication between customers and support teams.

## Overview

The application provides a centralized platform where customers can submit support tickets, support agents can manage and respond to requests, and administrators can monitor support activities.

## Tech Stack

| Category | Technologies |
|---|---|
| Backend | PHP 8.2+, Laravel 12 |
| Frontend | React, Inertia.js, JavaScript |
| Database | MySQL |
| Styling | Tailwind CSS |
| Build Tool | Vite |
| Dependencies | Composer, npm |

## Key Features

- **Role-based access:** Administrator, Support Agent, and Customer.
- **Ticket management:** Create, assign, update, and track support tickets.
- **Priority management:** Low, Medium, High, and Urgent.
- **Status tracking:** New, Open, In Progress, Resolved, and Closed.
- **Comments and internal notes:** Separate public replies from staff-only communication.
- **File attachments:** Upload and download files with authorization checks.
- **Notifications:** In-app notifications and email notification support.
- **Dashboard:** Overview of support activity.
- **Reports:** Generate and export PDF reports.
- **Search and filtering:** Find tickets using available filters and pagination.
- **Responsive interface:** Designed to work across different screen sizes.

## User Roles

| Role | Main Responsibilities |
|---|---|
| Administrator | Manage and monitor the support platform |
| Support Agent | Handle assigned tickets and communicate with customers |
| Customer | Create tickets and follow up on requests |

## Project Structure

```text
servicedesk-360/
├── app/
│   ├── Http/Controllers/
│   ├── Http/Middleware/
│   ├── Models/
│   ├── Notifications/
│   └── Services/
├── bootstrap/
├── config/
├── database/
│   ├── migrations/
│   └── seeders/
├── public/
├── resources/
│   ├── css/
│   ├── js/
│   │   ├── Layouts/
│   │   └── Pages/
│   └── views/
├── routes/
├── storage/
├── tests/
├── .env.example
├── artisan
├── composer.json
├── package.json
└── README.md
```

## Requirements

- PHP 8.2 or newer
- Composer 2
- Node.js 20 or newer and npm
- MySQL 8 or compatible MariaDB
- Required PHP extensions: `ctype`, `curl`, `fileinfo`, `mbstring`, `openssl`, `pdo_mysql`, `tokenizer`, `xml`, and `zip`

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/jihanebh/servicedesk-360.git
cd servicedesk-360
```

### 2. Install backend dependencies

```bash
composer install
```

### 3. Configure the environment

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
php artisan key:generate
```

Update the database settings in `.env` if necessary.

Default local XAMPP configuration:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=servicedesk360
DB_USERNAME=root
DB_PASSWORD=
```

Create a MySQL database named `servicedesk360` before running migrations.

### 4. Install frontend dependencies

```bash
npm install
npm run build
```

### 5. Run database migrations and seeders

```bash
php artisan migrate --seed
```

### 6. Start the application

In the first terminal:

```bash
php artisan serve
```

In a second terminal:

```bash
npm run dev
```

Open the application at:

`http://127.0.0.1:8000`

## Demo Accounts

The database seeder provides three local demo accounts:

| Role | Email |
|---|---|
| Administrator | admin@servicedesk.test |
| Support Agent | agent@servicedesk.test |
| Customer | customer@servicedesk.test |

**Demo password:** `password`

These credentials are intended for local testing only. Never use them in a production environment.

## Security and Data Privacy

- Environment-specific credentials are stored in `.env`.
- Real environment files must never be committed to Git.
- File downloads are handled through authorization checks.
- Attachments associated with staff-only internal notes are not accessible to customers.
- Use fictional demo data when testing or demonstrating the application.
- Configure secure credentials and production settings before deployment.

## Email Configuration

The default configuration uses Laravel's `log` mailer. Email notification content is written to the Laravel log file instead of being sent through a real email server.

SMTP settings can be configured in `.env` when real email delivery is required.

## Project Status

This is a development and portfolio project. The application has been tested locally, but a complete production deployment and production-level validation have not been performed.

## Author

**Jihane Bahadda**  
Junior Full Stack Developer

- GitHub: [@jihanebh](https://github.com/jihanebh)
- Project Repository: [ServiceDesk 360](https://github.com/jihanebh/servicedesk-360)