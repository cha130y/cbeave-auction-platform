# Changelog

All notable repository and product changes are documented here.

The format follows Keep a Changelog principles. Product releases use semantic versioning.

## [Unreleased]

### Changed

- Split the 228-line place-bid transaction into named parts and moved the bid acceptance rules and the anti-sniping window into their own tested utilities, and gave the four publicly visible auction statuses one shared definition instead of three copies; no bidding behaviour, route, or payload changed.
- Hid the Facebook button on the sign-in screen by default behind the new `NEXT_PUBLIC_FACEBOOK_LOGIN_ENABLED` web flag, because the Facebook app stays in Development mode and only accounts with a role on it can sign in; the API Facebook routes are unchanged.

### Fixed

- Fixed the public auction detail page and the Live Arena lobby showing only the primary image of an auction with several images; both now render an image gallery with thumbnails that switch the main image, and the discovery cards keep showing the primary image.

## [1.0.0] - 2026-09-16

The first release: the complete Version 1 auction journey, deployed, with every traced requirement verified by an automated acceptance test.

### Added

- Added the NestJS and Prisma API foundation with validated runtime configuration and PostgreSQL health checks.
- Added local registration and login with bcrypt password hashing and short-lived JWT access tokens.
- Added database-backed refresh-token rotation and idempotent logout with scoped HttpOnly cookies.
- Added access-token, session-revocation, and account-status protection for authenticated endpoints.
- Added protected current-user profile read and update endpoints with validation, nullable-field clearing, and a derived full name.
- Added Google OAuth login with verified-email account resolution, database-backed sessions, and CSRF-resistant state validation.
- Added Facebook OAuth login with database-backed sessions, repeat-login identity reuse, email-collision protection, and shared CSRF-resistant OAuth state validation.
- Added public two-level category browsing and administrator-only audited category creation with slug, parent, and hierarchy validation.
- Added audited administrator category updates and idempotent activation/deactivation with inactive-parent protection.
- Added authenticated user-owned auction draft creation with exact money responses, category and schedule validation, seller-role enforcement, and `CREATED` event persistence.
- Added seller-only retrieval for private auction drafts with UUID validation and ownership-safe not-found responses.
- Added seller-owned auction draft editing with partial updates, nullable reserve and schedule removal, active-category validation, ownership protection, and row-version increments.
- Added Cloudinary-backed seller auction image upload and deletion with file validation, a five-image limit, ordered primary images, storage cleanup, draft response integration, and row-version increments.
- Added transactional auction publication with validation, scheduled or immediate activation, optimistic state guarding, lifecycle timestamps, and `PUBLISHED`/`STARTED` event persistence.
- Added public auction discovery with category filtering, cursor pagination, primary images, public seller identity, and derived reserve state without exposing reserve amounts.
- Added public auction detail retrieval with complete lifecycle data, ordered images, public seller and winner identities, private-draft protection, and shared hidden-reserve derivation.
- Added scheduled auction lifecycle reconciliation with non-overlapping processing, optimistic transition guards, overdue activation, Sold/Unsold completion, lifecycle timestamps, and `STARTED`/`ENDED` event persistence.
- Added authenticated transactional bidding with request idempotency, serializable concurrency protection, exact reserve-state responses, accepted-bid events, and bounded anti-sniping extensions.
- Added public chronological bid history with sequence-number cursor pagination and masked bidder identities without exposing sensitive account data.
- Added auction-scoped Socket.IO rooms with validated join/leave commands and post-commit accepted-bid broadcasts containing price, reserve-state, and anti-sniping extension updates without exposing sensitive request or identity fields.
- Added authenticated watchlist management with idempotent add/remove operations, cursor-paginated listing, public-auction visibility protection, and shared hidden-reserve auction summaries.
- Added authenticated in-app notifications with private cursor pagination, unread filtering, idempotent read tracking, transactional outbid alerts, and atomic winner and seller auction-result delivery.
- Added administrator-only normal-user discovery and audited suspension/reactivation with cursor pagination, status filtering, active-session revocation, account-target protection, and idempotent status changes.
- Added administrator-only auction cancellation with state validation, optimistic concurrency protection, idempotent retries, lifecycle and audit records, and deduplicated cancellation notifications for affected sellers, watchers, participants, and bidders.
- Added administrator-only audit-action history with action-type filtering, newest-first cursor pagination, administrator identity, and typed user, auction, or category targets.
- Added a public Hot Auctions endpoint that ranks non-expired Active auctions by accepted bid count, ending time, and auction ID while preserving hidden-reserve privacy.
- Added authenticated Live Arena lobby participation with database-backed join/leave state, live participant counts, multi-tab-safe disconnect cleanup, and automatic scheduled-to-active Socket.IO broadcasts.
- Added authenticated Active Arena state snapshots with current price, minimum next bid, masked leader, chronological recent bids, participant count, remaining-time authority, seller bid eligibility, and derived reserve state without exposing private auction or bidder fields.
- Added dedicated `auction:extended` Socket.IO broadcasts for accepted anti-sniping bids with extension number, previous and updated deadlines, extension duration, and safe triggering-bid context.
- Added post-commit `auction:ended` Socket.IO broadcasts with Sold/Unsold status, final price, bid count, reserve result, completion time, and a masked winner for successful auctions.
- Documented and verified the Docker-based PostgreSQL development environment, including Compose validation, persistent-volume-safe restarts, Prisma migration checks, API database health verification, and destructive reset guidance.
- Added the CBeave web frontend foundation with centralized API requests, refresh-session restoration, TanStack Query, authenticated Socket.IO setup, and Figma-aligned local, Google, and Facebook authentication screens.
- Added responsive public auction discovery and detail pages with hot, scheduled, active, and recent-result sections, runtime response validation, loading/error/empty states, and hidden-reserve-safe public data.
- Added responsive authenticated profile editing with prefilled account data, validated JPEG, PNG, and WebP avatar uploads, immediate shared-header refresh, required and optional field validation, nullable-field clearing, and persistent updates.
- Added a responsive authenticated seller auction workflow with validated draft creation and editing, active-category selection, local-time scheduling, Cloudinary image upload and deletion, primary-image handling, publication readiness guidance, and public-detail redirection after publication.
- Added a responsive authenticated watchlist with auction-detail watch controls, persistent idempotent add/remove behavior, cursor-based loading, direct list removal, empty/error/loading states, and shared-header navigation.
- Added responsive authenticated web bidding with exact client-side money validation, server-authoritative accepted-bid feedback, masked public bid history, and auction-room real-time updates across browser tabs.
- Added a responsive authenticated Live Arena lobby with a scheduled countdown, live participant counts, reconnect-safe room participation, and automatic transition into the active auction state without a page refresh.
- Added a responsive authenticated Active Arena with server-authoritative price and bid state, masked current leader and recent activity, live participant counts, remaining-time countdown, seller bid protection, reserve-state updates, and accepted bidding through the arena.
- Added live sudden-death extension feedback with runtime-validated Socket.IO events, extension numbering, triggering-bid context, exact extension duration, previous and updated deadlines, countdown refresh, and persistent arena extension counts.
- Added responsive Live Arena Sold and Unsold result views with post-commit Socket.IO updates, refresh-safe persisted results, final price, accepted-bid count, reserve outcome, completion time, and masked winner identity.
- Added a responsive authenticated notification center with All/Unread filtering, unread header indicators, idempotent read controls, auction navigation, cursor-based loading, and verified Outbid, Auction Won, Seller Result, and Cancellation presentation; also replaced the temporary web brand mark with the supplied CBeave wordmark and tightened the mobile header layout.
- Added responsive administrator user management with role-protected routing, status filtering, cursor-based loading, audited suspension and reactivation, required audit notes, confirmation controls, query refresh, and mobile-friendly account cards.
- Added authenticated seller-owned auction management with status filtering, cursor pagination, draft resumption, responsive shared-header navigation, and ownership-safe soft deletion of Draft auctions with Cloudinary image cleanup.
- Added seller-owned Scheduled auction cancellation with validated reasons, ownership, state, and no-bid protections, idempotent lifecycle events, affected-watcher notifications, and immediate responsive My Auctions refresh.
- Added responsive administrator auction management with administrator-only status-filtered listing, cursor-based loading, public-detail navigation, Scheduled and Active cancellation forms, immediate query refresh, and audited lifecycle, action, and notification persistence.
- Added responsive administrator category management with administrator-only full-tree browsing, root and child creation, category editing, activation and deactivation controls, inactive-parent protection, public-category cache refresh, audited actions, and mobile-friendly hierarchical cards.
- Added responsive administrator audit history with administrator-only routing, action-type filtering, newest-first cursor pagination, typed user, auction, and category targets, audit notes, timestamps, and mobile-friendly action cards.
- Improved Facebook OAuth cancellation by returning denied consent to the web login screen with a friendly message while preserving OAuth state validation.
- Added a Vitest and Testing Library frontend unit-test foundation with shared jsdom setup and initial coverage for money calculations, authentication validation, and authenticated bid submission.
- Added a production container image and Railway deployment for the API with Prisma migrations applied on start, container health checks, and a single replica so scheduled auction closing never runs concurrently.
- Added the Vercel deployment for the web application, including the build-time production API URL, cross-site refresh-cookie support, and CORS restricted to the deployed web origin.
- Added a GitHub Actions verification workflow that lints, runs the API and web test suites, and builds both applications on pull requests targeting `main` and on pushes to `main`.
- Improved Google sign-in by always requesting account selection so a person already signed in to one Google account can choose a different one.
- Added an operator script that promotes existing accounts to administrator by email, deliberately without any endpoint that can change a role, with case-insensitive matching, harmless re-runs, and a failing exit code when a listed address has no account.
- Improved a blocked social sign-in by returning a suspended or conflicting account to the web login screen with an explanation instead of this API's raw error body, logging only the failures that are genuinely unexpected, and matching that wording in the password form.
- Added automated API coverage for the previously untested profile, category, watchlist, notification, administration, arena-participation, arena-state, and bidding-gateway domains, concentrating on reserve and password-hash privacy, social identity resolution, idempotent repeat requests, optimistic concurrency, deduplicated cancellation notices, and multi-tab-safe arena participation.
- Added an API end-to-end suite that proves against PostgreSQL what mocked tests cannot: a repeated client request id is refused without writing a second bid, two simultaneous equal bids end with one acceptance and one refusal, never a second accepted bid, a bid in the final two minutes extends the deadline by exactly two minutes and stops at the fifth extension, the reconciler settles sold, below-reserve, and bidless auctions and records one ENDED event however often it runs, and the reserve amount reaches no public response.
- Added web coverage for the shared API client, including its 401 refresh-and-replay and the single refresh shared by simultaneous failures, and for the runtime response contracts of auctions, bidding, the Live Arena, notifications, and the watchlist.
- Added continuous-integration steps that validate the development Compose file and run the API end-to-end suite against a PostgreSQL 17 service with the committed migrations applied.
- Added a Playwright browser end-to-end suite in which two bidders, signed in through the real login form in separate browser contexts, complete one live auction against the built web app and API: a bid in one browser reaches the other, a final-window bid shows sudden death in both, both bidders can still bid during sudden death with and without reduced motion, and closing the auction pushes both to the Sold result with a masked winner, with neither page reloading. The suite runs in CI and keeps traces and screenshots when it fails.

### Fixed

- Corrected the internal profile-update input, which declared a misspelled first-name key; the update already worked because the controller passes the transport object straight through, but the internal contract no longer described it and TypeScript could not catch a genuine mistake.

### Documentation

- Reorganized project documentation into versioned requirements and architecture folders.
- Added an approved one-month SRS and requirements traceability matrix.
- Added a consolidated architecture decision record for the core domain.
- Added editable Version 1 and future-state DBML diagrams.
- Added a four-week delivery roadmap and repository module map.
- Refreshed the project status, roadmap checkpoint, module map, API and web setup guides, traceability headings, and example Docker database connection before frontend implementation; also replaced the starter's build-time Google font dependency and placeholder metadata.
- Traced the three approved requirements that had no row in the matrix, repaired two malformed rows, and recorded each requirement against the test that now covers it; amended the watchlist requirement so it describes the delivered card rather than a countdown that lives on the screens it links to.
- Refreshed the project status and roadmap checkpoint for the completed frontend phase and the current acceptance coverage, and corrected the module-map note that still called demonstration data outstanding.

### Changed

- Reorganized the web authentication screen, the API auth controller, and the auctions service into per-responsibility modules, consolidated the duplicated request-error helper and form-control styles, removed the dead "remember me" and "forgot password" markup left on the login form, and added a web Prettier configuration; no route, payload, or stored data changed.
- Bounded the seller auction schedule pickers to valid local times by flooring the start at the current minute and the end at the minute after the selected start, while keeping an untouched prefilled draft schedule selectable.
- Streamlined the web authentication experience with direct marketplace redirects after local or social sign-in, a non-stale authenticated `/auth` transition, and a dismissible account menu with Profile and resilient Sign out actions.
- Clarified that Guest is an unauthenticated state, while persisted roles are `USER` and `ADMIN`.
- Clarified that one normal user account can both buy and sell.
- Restricted administrator accounts from marketplace selling and bidding.
- Normalized auction terminal states to `SOLD` and `UNSOLD`.
- Made minimum bid increment mandatory.
- Defined Preview as a frontend step and Publish as a command.
- Replaced persisted `user_profiles.full_name` with required `first_name` and optional `last_name`; full name is derived while `display_name` remains the public identity.
- Included Google and Facebook as the Version 1 social authentication providers.
- Added Watchlist, in-app notifications, and bounded Live Arena polish to the one-month scope.
- Deferred forgot-password recovery and external reset-email delivery; removed `password_reset_tokens` and `RESET_PASSWORD` from the Version 1 data model while retaining them in the future-state reference.
- Simplified Version 1 administrator audit actions by deferring auction reinstatement and replacing destructive category deletion with category deactivation.
- Simplified Version 1 refresh sessions by deferring IP-address and user-agent metadata to the future-state model.
- Removed redundant Version 1 `reserve_met_at`; reserve state is derived from accepted-bid data and broadcast to the Live Arena without exposing the reserve amount.
- Deferred administrator-curated Featured Auctions and removed `is_featured` from the Version 1 model while retaining the concept in the future-state reference.
- Added a simple Version 1 Hot Auctions discovery rule based on accepted `bid_count`, with deterministic deadline and auction-ID tie-breaking.
- Simplified bid persistence to accepted bids only; removed persisted bid status and rejection-reason fields.
- Simplified Live Arena participation to `JOINED` and `LEFT` states; RSVP is deferred.
- Deferred user-submitted auction reports and administrator report resolution; retained emergency administrator auction cancellation with an audit record.
- Removed Version 1 JSON payload columns from notifications and auction events, and changed the event sequence identifier to an auto-incrementing integer.
- Required every persisted notification to reference an auction while keeping its bid reference optional.
- Deferred Buy Now, payments, shipping, messaging, reviews, storefronts, native applications, PWA support, and advanced analytics.
- Hardened public auction discovery and detail queries to exclude incomplete records that lack required lifecycle timestamps or a primary image.
