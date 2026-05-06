$ErrorActionPreference = "Stop"

# Create core structure
Write-Host "Creating core..."
New-Item -ItemType Directory -Force -Path "src/app/core/models"
New-Item -ItemType Directory -Force -Path "src/app/core/services"
New-Item -ItemType Directory -Force -Path "src/app/core/guards"
New-Item -ItemType Directory -Force -Path "src/app/core/interceptors"
New-Item -ItemType Directory -Force -Path "src/app/core/constants"

# Shared structure
Write-Host "Creating shared..."
New-Item -ItemType Directory -Force -Path "src/app/shared/layouts"
New-Item -ItemType Directory -Force -Path "src/app/shared/components"
New-Item -ItemType Directory -Force -Path "src/app/shared/pipes"
New-Item -ItemType Directory -Force -Path "src/app/shared/directives"
New-Item -ItemType Directory -Force -Path "src/app/shared/validators"

# Generate Layouts
Write-Host "Generating layouts..."
ng generate component shared/layouts/main-layout --skip-tests
ng generate component shared/layouts/auth-layout --skip-tests

# Generate Core Services
Write-Host "Generating core services..."
$coreServices = @("storage", "auth-state", "auth-api", "user-api", "site-api", "fleet-api", "trip-api", "customer-api", "reservation-api", "ticket-api", "payment-api", "report-api")
foreach ($service in $coreServices) {
    ng generate service "core/services/$service" --skip-tests
}

# Generate Guards and Interceptors
Write-Host "Generating guards and interceptors..."
ng generate guard core/guards/auth --implements CanActivate --skip-tests
ng generate guard core/guards/role --implements CanActivate --skip-tests
ng generate interceptor core/interceptors/jwt --skip-tests

# Features structure
$features = @("auth", "dashboard", "users", "sites", "fleet", "trips", "customers", "reservations", "tickets", "payments", "reports")
Write-Host "Creating features directories..."
foreach ($feature in $features) {
    New-Item -ItemType Directory -Force -Path "src/app/features/$feature"
    New-Item -ItemType Directory -Force -Path "src/app/features/$feature/pages"
    New-Item -ItemType Directory -Force -Path "src/app/features/$feature/components"
    New-Item -ItemType Directory -Force -Path "src/app/features/$feature/services"
    New-Item -ItemType Directory -Force -Path "src/app/features/$feature/models"
}

# Generate Feature Pages
Write-Host "Generating feature pages..."
# Auth
ng generate component features/auth/pages/login-page --skip-tests
# Dashboard
ng generate component features/dashboard/pages/dashboard-page --skip-tests
# Users
ng generate component features/users/pages/user-list-page --skip-tests
ng generate component features/users/pages/user-form-page --skip-tests
# Sites
ng generate component features/sites/pages/site-list-page --skip-tests
# Fleet
ng generate component features/fleet/pages/bus-list-page --skip-tests
ng generate component features/fleet/pages/driver-list-page --skip-tests
# Trips
ng generate component features/trips/pages/trip-list-page --skip-tests
ng generate component features/trips/pages/trip-form-page --skip-tests
ng generate component features/trips/pages/trip-occupancy-page --skip-tests
# Customers
ng generate component features/customers/pages/customer-list-page --skip-tests
ng generate component features/customers/pages/customer-form-page --skip-tests
# Reservations
ng generate component features/reservations/pages/reservation-list-page --skip-tests
ng generate component features/reservations/pages/reservation-form-page --skip-tests
# Tickets
ng generate component features/tickets/pages/ticket-list-page --skip-tests
ng generate component features/tickets/pages/ticket-detail-page --skip-tests
# Payments
ng generate component features/payments/pages/payment-list-page --skip-tests
ng generate component features/payments/pages/payment-form-page --skip-tests
# Reports
ng generate component features/reports/pages/sales-report-page --skip-tests
ng generate component features/reports/pages/site-performance-page --skip-tests
ng generate component features/reports/pages/bus-occupancy-report-page --skip-tests

Write-Host "Generation complete!"
