# Custom domain migration

Keep existing working URLs until each replacement .com domain is confirmed and connected. Do not guess domain names.

| Website | Current domain | Future domain |
|---|---|---|
| Nails & Beauty | calle-82-nails-and-beauty-spa.vercel.app | TBD |
| Golden Tree | golden-tree-one.vercel.app | TBD |
| Calle82 | calle-82-linktree.vercel.app | TBD |
| Hotel BlueThree | Verify existing custom domain in Vercel | Confirm with owner |

## Per-domain cutover
1. Confirm ownership and preferred apex or www hostname.
2. Add domain to the correct Vercel project and configure DNS using Vercel's displayed records.
3. Verify HTTPS and domain assignment.
4. Set NEXT_PUBLIC_SITE_URL to the final HTTPS origin and redeploy.
5. Update directory links and cross-site references, social profiles and business listings.
6. Configure permanent redirects from old URLs where supported, preserving paths.
7. Verify canonical tags, structured data, robots.txt and sitemap.xml.
8. Verify Search Console ownership, submit sitemap and monitor indexing.
9. Retain old URLs until redirects and the new site are verified.
