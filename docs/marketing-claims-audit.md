# Marketing claims classification & SEO audit (Dec 2026)

Scope: evidence available in this marketing repo only. The TMS app and TranZfort app are separate codebases, so product-behaviour claims cannot be confirmed here. "Unverified" means "stated in marketing copy, no implementation evidence in this repo; product owner to confirm".

## Claim classification

| Claim | Status | Evidence / note |
|---|---|---|
| 14 free tools (8 India incl. ODC matcher, 6 global) with live routes | Available | Routes in `src/App.tsx`; catalogs in `src/lib/*tools-catalog.ts` |
| GTA GST calculator as a standalone tool | Planned / missing | Route redirects to a blog guide; no calculator component |
| Free tools need no login | Available (site-side) | No auth guard on these routes |
| Free tools "run locally in browser" | Unverified per tool | Not re-asserted in directory copy |
| TMS Solo plan, always free (domestic + international) | Available (per pricing config) | `Pricing.tsx`; limits listed on cards (3/2 vehicles, 40 trips / 15 shipments, 500 MB) |
| Team/Enterprise USD prices ($79/$399, $179/$649) | Available (as published) | Only source is `Pricing.tsx`; INR/annual not in repo |
| INR prices (₹2,999/mo, ₹25,000/yr), annual billing | Unverified | Not in repo. Not published |
| Volume Pack $35/mo, Cloud AI Pack $25/mo, PAYG $1.50/container | Unverified | FAQ text only |
| Desktop app / offline operation | Unverified | Marketing copy only; qualified wording used |
| Mobile companion | Unverified | Marketing copy only |
| Live GPS, public tracking links, ePOD | Unverified | Marketing copy only |
| FASTag, VAHAN, Tally, GSP, SAP/Oracle connectors | Unverified | Marketing copy only |
| TMS ↔ TranZfort one-push + shared sign-in | Unverified | FAQ text only |
| TranZfort free for suppliers and truckers | Available (approved positioning) | Per brief |
| TranZfort 20 loads/day, 2–30 day validity | Unverified | Needs TranZfort repo |
| TranZfort verified truckers / KYC, in-app chat, doc upload | Unverified | Needs TranZfort repo |
| TranZfort "0% commission" vs Terms "Facilitation Fee (Mode B)" | Conflict | `src/lib/legal/terms-sections.ts`; legal owner to resolve |
| NAN-C local execution, 4–32 GB RAM target | Beta / target | Stated as target range, not guarantee |
| Dedicated logistics model on Hugging Face | Planned / Coming Soon | No public release; no links |
| Managed Cloud AI credits (1,000 / 2,500 / 5,000 / 10,000), BYOK | Unverified | Pricing copy only; reset rules not documented |
| "Nancy AI" naming | Resolved | `/nancy-ai` redirects to `/nan-c`; explained on page |

## SEO audit

- Every one of the 14 tool pages already has a unique title and meta description (`seoTitle` / `seoDescription`); no duplicates found.
- Sitemap (`public/sitemap.xml`) lists `/free-tools`, `/tools` and all 14 tool URLs. `/nancy-ai`, `/tools` aliases are redirects and not listed (correct).
- `/free-tools` and `/tools` keep self-canonicals; no redirect added.
- Not done (needs content decisions): per-tool worked examples/FAQs; external-statistic source review in blog/report pages.

## Pricing

INR and annual pricing were not added: no approved values exist in the repo. The pricing page keeps the published USD values and states that taxes and renewal terms are confirmed at activation.
