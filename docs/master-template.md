# Calle82 master template specification

Use the existing Next.js App Router sites as reference implementations. Keep each client's deployment independent.

## Shared modules
SiteChrome, InquirySection, Filmstrip, UtilityRail, FAQ, StructuredData, ServiceTiles, BusinessContact, BusinessMap and LocationMap.

## Client configuration
Separate business identity, navigation, contact actions, social links, services, photos, coordinates, locale, canonical domain and policy content from reusable components.

## New project procedure
1. Create an independent repository from an approved clean starter (not a copy of client assets).
2. Install pinned dependencies using the lockfile.
3. Configure business data and environment-specific public site URL.
4. Add approved assets and business-specific pages.
5. Run lint, build and production verification checklist.
6. Connect the authorized Vercel project and domain.

## Acceptance criteria
No inherited client branding or contact data; responsive layout; working inquiry links; valid metadata; successful build and documented browser tests.

This document specifies the starter; it is not yet a runnable template repository.
