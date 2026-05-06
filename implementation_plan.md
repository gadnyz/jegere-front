# Plan d'implémentation : Architecture Frontend Modulaire Angular (KASHALA Trans)

L'objectif est d'adapter le projet Angular existant (Angular 21, standalone components) en une architecture modulaire robuste, avec un système de routage lazy-loadé, des layouts partagés, des guards, des intercepteurs, et des services d'API centralisés.

## Vue d'ensemble de l'architecture

```mermaid
graph TD
    App[App Component] --> Core[Core Directory]
    App --> Shared[Shared Directory]
    App --> Features[Features Directory]
    
    Features --> Auth[Auth Feature]
    Features --> Dashboard[Dashboard Feature]
    Features --> Users[Users Feature]
    Features --> Sites[Sites Feature]
    Features --> Fleet[Fleet Feature]
    Features --> Trips[Trips Feature]
    Features --> Customers[Customers Feature]
    Features --> Reservations[Reservations Feature]
    Features --> Tickets[Tickets Feature]
    Features --> Payments[Payments Feature]
    Features --> Reports[Reports Feature]
```

## Proposed Changes

### 1. Configuration des Environnements
- [NEW] `src/environments/environment.ts`
- [NEW] `src/environments/environment.development.ts`
(Ajout de `apiUrl: 'http://localhost:8080/api'`)

---

### 2. Core (src/app/core)
Création des fondations de l'application (Singleton, Intercepteurs, Guards, Modèles).

**Modèles (src/app/core/models/)**
- [NEW] `api-response.model.ts` : `ApiResponse<T>`
- [NEW] `user.model.ts` : `User`, `Role`
- [NEW] `site.model.ts` : `Site`
- [NEW] `fleet.model.ts` : `Bus`, `Driver`
- [NEW] `trip.model.ts` : `Trip`
- [NEW] `customer.model.ts` : `Customer`
- [NEW] `reservation.model.ts` : `Reservation`
- [NEW] `ticket.model.ts` : `Ticket`
- [NEW] `payment.model.ts` : `Payment`
- [NEW] `dashboard.model.ts` : `DashboardStats`

**Services (src/app/core/services/)**
- [NEW] `storage.service.ts` : Gestion du localStorage (token, utilisateur, rôle).
- [NEW] `auth-state.service.ts` : Gestion de l'état de connexion via `BehaviorSubject`.
- [NEW] `auth-api.service.ts`
- [NEW] `user-api.service.ts`
- [NEW] `site-api.service.ts`
- [NEW] `fleet-api.service.ts`
- [NEW] `trip-api.service.ts`
- [NEW] `customer-api.service.ts`
- [NEW] `reservation-api.service.ts`
- [NEW] `ticket-api.service.ts`
- [NEW] `payment-api.service.ts`
- [NEW] `report-api.service.ts`

**Intercepteurs & Guards (src/app/core/)**
- [NEW] `interceptors/jwt.interceptor.ts` : Ajoute l'en-tête `Authorization: Bearer TOKEN`.
- [NEW] `guards/auth.guard.ts` : Vérifie la connexion.
- [NEW] `guards/role.guard.ts` : Vérifie les rôles.

---

### 3. Shared (src/app/shared)
Création des layouts et composants transverses.

**Layouts (src/app/shared/layouts/)**
- [NEW] `main-layout/main-layout.component.ts|html|css` : Sidebar, Topbar, `router-outlet`.
- [NEW] `auth-layout/auth-layout.component.ts|html|css` : Container centré, `router-outlet`.

---

### 4. Features (src/app/features)
Création des modules fonctionnels avec leurs pages et routes en Lazy Loading.
Pour chaque feature : `pages/`, `components/`, `services/`, `models/`, `[feature].routes.ts`.

- **Auth** : `/login` -> `login-page.component.ts`
- **Dashboard** : `/dashboard` -> `dashboard-page.component.ts`
- **Users** : `/users` -> `user-list-page.component.ts`, `user-form-page.component.ts`
- **Sites** : `/sites` -> `site-list-page.component.ts`
- **Fleet** : `/fleet/buses` -> `bus-list-page.component.ts`, `/fleet/drivers` -> `driver-list-page.component.ts`
- **Trips** : `/trips` -> `trip-list-page.component.ts`, `trip-form-page.component.ts`, `trip-occupancy-page.component.ts`
- **Customers** : `/customers` -> `customer-list-page.component.ts`, `customer-form-page.component.ts`
- **Reservations** : `/reservations` -> `reservation-list-page.component.ts`, `reservation-form-page.component.ts`
- **Tickets** : `/tickets` -> `ticket-list-page.component.ts`, `ticket-detail-page.component.ts`
- **Payments** : `/payments` -> `payment-list-page.component.ts`, `payment-form-page.component.ts`
- **Reports** : `/reports` -> `sales-report-page.component.ts`, `site-performance-page.component.ts`, `bus-occupancy-report-page.component.ts`

---

### 5. Application Root (src/app)
- [MODIFY] `app.routes.ts` : Configuration du routage principal avec le lazy loading des features.
- [MODIFY] `app.config.ts` : Ajout de `provideHttpClient(withInterceptors([jwtInterceptor]))`.
- [MODIFY] `app.component.html` : Remplacement du contenu par `<router-outlet></router-outlet>`.

## Open Questions

- Étant donné qu'il y a un très grand nombre de composants/pages à créer, je vais utiliser des commandes Angular CLI (`ng generate`) ou des scripts PowerShell pour générer la structure de dossiers et de fichiers rapidement afin de gagner du temps et respecter l'architecture. Êtes-vous d'accord ?
- Est-ce que vous utilisez des bibliothèques CSS existantes (TailwindCSS ou Bootstrap) pour les Layouts ? (Le fichier package.json montre que Tailwind est présent avec PostCSS). Je vais utiliser Tailwind pour la sidebar et la topbar.

## Verification Plan

1. Vérifier que la compilation réussit sans erreur (`ng build`).
2. Vérifier que les requêtes HTTP sont correctement interceptées et ajoutent le JWT.
3. Vérifier que le Lazy Loading fonctionne en naviguant sur les différentes routes.
4. S'assurer que le projet peut être démarré avec `ng serve`.
