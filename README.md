# ServiceDesk 360

A customer-support ticket management application built with Laravel 12, React, Inertia.js and MySQL.

## Included features

- Three roles: Administrator, Support Agent and Customer
- Ticket creation, assignment, status and priority management
- Public replies and staff-only internal notes
- File attachments with access checks (internal-note files are not available to customers)
- In-app and email notifications (local email defaults to Laravel's log mailer)
- Admin dashboard and PDF report export
- Search, filtering and pagination
- Responsive interface

## Requirements

- PHP 8.2 or newer
- Composer 2
- Node.js 20 or newer and npm
- MySQL 8 or a compatible MariaDB version
- PHP extensions: ctype, curl, fileinfo, mbstring, openssl, pdo_mysql, tokenizer, xml, zip

For XAMPP, enable the required extensions in `C:\\xampp\\php\\php.ini`. At minimum, make sure `extension=zip`, `extension=mbstring` and `extension=pdo_mysql` are enabled, then restart the terminal.

## Windows / XAMPP setup

1. Start MySQL in XAMPP and create a database named `servicedesk360` in phpMyAdmin.
2. Open this project folder in VS Code.
3. Install PHP dependencies:

   ```powershell
   composer install
   ```

4. Create the environment file and application key:

   ```powershell
   Copy-Item .env.example .env
   php artisan key:generate
   ```

5. Open `.env` and confirm the database settings. The default XAMPP settings are usually `DB_USERNAME=root` and an empty `DB_PASSWORD`.
6. Install frontend dependencies and build the assets:

   ```powershell
   npm install
   npm run build
   ```

7. Create database tables and demo accounts:

   ```powershell
   php artisan migrate --seed
   ```

8. Start Laravel:

   ```powershell
   php artisan serve
   ```

9. In a second terminal, run the frontend development server:

   ```powershell
   npm run dev
   ```

10. Open http://127.0.0.1:8000 in your browser.

## Demo accounts

All demo accounts use the password `password`.

| Role | Email |
|---|---|
| Administrator | admin@servicedesk.test |
| Support Agent | agent@servicedesk.test |
| Customer | customer@servicedesk.test |

These are local demo credentials only. Change them before any public deployment.

## Email configuration

The default `MAIL_MAILER=log` writes email content to `storage/logs/laravel.log`. This lets you test notification flows without configuring an SMTP account. Configure SMTP in `.env` only when you are ready to send real email. Never commit real credentials.

## Attachments and privacy

Uploaded files are stored on Laravel's private local disk. Downloads pass through an authorization-checked controller. Attachments belonging to staff-only internal notes are blocked for customers.

## Important

- This is a development/portfolio project. Run the setup steps and test the three roles locally before publishing it.
- Use fictional demo data only. Do not add confidential employer, customer or internship information.
- Do not commit `.env`, `vendor/` or `node_modules/`.
- The source archive does not include installed dependencies; Composer and npm install them on your computer.
