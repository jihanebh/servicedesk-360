# ServiceDesk 360 project checklist

## Source package
- [x] Laravel 12 application entry points (`artisan`, `public/index.php`)
- [x] Laravel configuration files and writable storage directories
- [x] Base controller and test bootstrap
- [x] PHP syntax validation for all source PHP files
- [x] Role-based authentication and ticket routes
- [x] Ticket creation, assignment, status and priority updates
- [x] Public replies and staff-only internal notes
- [x] Private attachment storage and customer access restriction for internal-note files
- [x] In-app/database notifications and local log-mail notifications
- [x] Admin reporting and PDF export

## Local verification still required
- [ ] Run `composer install` on the target Windows/XAMPP machine
- [ ] Run `npm install` and `npm run build`
- [ ] Configure `.env` and connect to local MySQL
- [ ] Run `php artisan migrate --seed`
- [ ] Test login and ticket workflow with all three demo roles
- [ ] Test attachment privacy and PDF report in the browser
- [ ] Configure SMTP only if real email delivery is needed
- [ ] Review security and deployment settings before public hosting
