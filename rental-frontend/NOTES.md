# Project notes

## Status (2026-12-24)
- [x] All modules built: login, dashboard, customers, vehicles, drivers, bookings (+detail), payments, trips, feedback
  (user asked for the frontend as a whole, so built together; review pending)
- [ ] Test against the real backend. Not possible in Claude's session: repo.maven.apache.org is blocked.
- Checked: 16 tests pass, build passes, mock mode clicked through on desktop and mobile, "service down" message.

## Rules agreed
One module at a time: build, test, show, wait for OK. All API calls in `frontend/src/api/`.
Mock data where a service is not ready. No backend changes without asking. No secrets exposed. Ask, don't guess.

## Run the frontend
`cd frontend && npm install`
- `npm run dev:mock` : sample data, no backend needed
- `npm run dev` : real backend (start MySQL, eureka-server, then the 7 services)
- `npm test`, `npm run build`

Demo login: any email, made-up password of 4+ characters. Not real security.
The dev proxy (vite.config.ts) is development only; `npm run build` output needs a gateway or reverse proxy for /api.

## Assumed values (please confirm; edit in frontend/src/resources/config.ts)
Booking: PENDING, CONFIRMED, COMPLETED, CANCELLED. Payment: PENDING, PAID, FAILED, REFUNDED.
Vehicle type: free text with suggestions. Rating: 1 to 5. Currency: INR.

## Services
Java 21, Spring Boot 4.2.0 / 4.2.1, Spring Cloud 2026.0.0, one shared MySQL database `vehicle`.

| Service | Port | Base path | Fields (besides id) | Create input | Calls |
|---|---|---|---|---|---|
| eureka-server | 8761 | - | - | - | - |
| customer | 8080 | /customer | name, email, mobile | JSON, 201 | - |
| vehicle | 8081 | /vehicle | vehicleName, model, type, dailyFee (string) | JSON, 201 | - |
| driver | 8082 | /driver | name, email, licenseNumber, specialization | JSON, 201 | - |
| booking | 8083 | /booking | customerId, vehicleId, bookingDate, durationDays, status | params, 200 | customer, vehicle |
| payment | 8084 | /payment | customerId, bookingId, amount (string), paymentDate, status | params, 200 | customer, booking |
| trip | 8085 | /trip | title, routeDetails, vehicleId, driverId, dueDate (string) | params, 201 | vehicle, driver |
| feedback | 8086 | /feedback | customerId, tripId, bookingId, ratingScore (string), comments, feedbackDate | params, 200 | customer, trip, booking |

Every business service has: `POST /x`, `GET /x`, `GET /x/{id}`, `PUT /x/{id}` (JSON), `DELETE /x/{id}` (204 / 404).
"params" = `@RequestParam` (query or form), all required. Server sets bookingDate, paymentDate, feedbackDate.

## Login
None. No user model, password, role, token or security dependency. Every endpoint is open.

## Frontend
None (`static/` and `templates/` are empty).

## Gaps
Affect the frontend:
- No authentication or authorisation.
- No API gateway and no CORS. Use the Vite dev proxy in development; production needs a gateway or reverse proxy.
- No search, filtering or pagination.
- Trip is not linked to a booking or customer, yet feedback needs both tripId and bookingId.
- No allowed values for status, type or rating.

Backend behaviour to guard against:
- No input validation.
- PUT replaces the whole record: always send every field.
- Booking, payment and feedback PUT reset their date to today.
- Booking PUT on an unknown id saves nothing and returns 200 with an empty body.
- Any failure calling another service is reported as 404.
- Delete does not check references, so orphan records are possible.
- No vehicle availability or double-booking check.
- Payment amount comes from the client; customer and booking are not checked against each other.
- Customer, vehicle and driver POST accept an `id`, which can overwrite a record.

Other:
- Database username and password are hard-coded (root account) in each application.properties. Never copy into the frontend.
- No README or API docs (only generated HELP.md). Tests are generated context-load stubs.

## Proposal (approved)
Audience: internal staff console (to confirm).
Login: mock, frontend only, clearly labelled as not real security (to confirm).
Screens: Login; Dashboard; list + add/edit for Customers, Vehicles, Drivers, Bookings, Payments, Trips, Feedback;
Booking detail with its payments and feedback.
Stack: React, TypeScript, Vite, React Router, Tailwind CSS, Vitest + Testing Library.
TanStack Query, React Hook Form, Zod and MSW were left out; a small loader hook, plain forms and an in-memory mock cover the need.
Layout: sidebar on desktop, drawer on mobile; tables become cards on narrow screens.
