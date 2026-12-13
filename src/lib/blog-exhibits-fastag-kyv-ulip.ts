/** Deep-research exhibits: Commercial Fleet Tracking & FASTag Compliance in 2026 (KYV, 1.25x UPI & ULIP).
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const fastagKyvUlipKpis: readonly BlogKpi[] = [
  {
    value: "Excluded",
    label: "Commercial trucks from annual pass",
    detail:
      "The ₹3,075 FASTag annual pass and private KYV relaxations apply only to private cars, jeeps, and vans - never commercial trucks.",
  },
  {
    value: "2x / 1.25x",
    label: "Cash & UPI toll penalties",
    detail:
      "Blacklisted or dead FASTags trigger 2x standard toll in cash or 1.25x-1.5x surcharge via UPI at highway plazas.",
  },
  {
    value: "Blacklisted",
    label: "Loose 'tag-in-hand' crackdown",
    detail:
      "Tags not permanently pasted on the front windscreen are hotlisted by NHAI (₹10,000 issuer penalty risk).",
  },
  {
    value: "ULIP",
    label: "VAHAN + SARATHI + FASTag",
    detail:
      "NLDSL's goulip.in federated APIs unify RC/fitness, driver licence, and RFID toll-crossing visibility.",
  },
  {
    value: "$0 Solo · $79/mo",
    label: "ZAFTYS TMS compliance tracking",
    detail:
      "Start $0 Solo or scale to $79/mo Domestic Team (5 seats) with VAHAN/FASTag compliance tracking and zero forced GPS lock-in.",
  },
  {
    value: "4 Modes",
    label: "Market-truck tracking stack",
    detail:
      "Pre-dispatch VAHAN/SARATHI + ULIP FASTag toll pings + Driver SIM consent + AIS-140 GPS hardware.",
  },
] as const;

export const fastagKyvUlipTakeaways = [
  "Routine KYV relaxations and the ₹3,075 FASTag annual pass apply strictly to non-commercial cars, jeeps, and vans; commercial trucks remain under ongoing KYV and VAHAN axle-class checks.",
  "Keeping a FASTag loose on the dashboard ('tag-in-hand') or swapping it across trucks triggers ANPR/gantry detection and immediate NHAI blacklisting.",
  "Entering a toll lane with a blacklisted or low-balance FASTag costs 2x toll in cash or 1.25x-1.5x via UPI - plus up to 4x weigh-in-motion overload multipliers.",
  "For hired market trucks without GPS hardware, combining VAHAN/SARATHI pre-dispatch verification with ULIP FASTag toll pings and driver SIM consent gives practical highway visibility.",
] as const;

export const fastagKyvUlipReferences = [
  "[ULIP - Unified Logistics Interface Platform (NLDSL Official Portal)](https://www.goulip.in/): federated VAHAN, SARATHI, and FASTag APIs and 5-step onboarding workflow.",
  "[NHAI - National Highways Authority of India](https://nhai.gov.in/) and [IHMCL](https://ihmcl.co.in/): commercial FASTag KYV rules, loose-tag blacklisting, and 2x cash / 1.25x-1.5x UPI penalties.",
  "[Parivahan Sewa (VAHAN & SARATHI)](https://parivahan.gov.in/): commercial RC, fitness, permit, and driving licence verification.",
  "[ZAFTYS FASTag, MLFF & GNSS Tolling Guide](/blog/fastag-mlff-gnss-tolling-india-freight) and [ZAFTYS Commercial Vehicle Verification Guide](/blog/commercial-vehicle-verification-india-bogus-trucks-fraud-prevention).",
] as const;

export const fastagKyvUlipExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why 2026 commercial FASTag rules caught fleet managers off guard": [
    {
      kind: "table",
      variant: "compare",
      caption: "Private Cars/Vans vs Commercial Trucks under 2026 NHAI FASTag Rules",
      source: "NHAI & IHMCL operational guidelines (2025-2026).",
      headers: ["FASTag Rule", "Private Car / Jeep / Van", "Commercial Truck / Trailer"],
      rows: [
        ["₹3,075 Annual Pass (200 crossings)", "Eligible", "Strictly Excluded"],
        ["Routine KYV Relaxation", "Streamlined / relaxed", "Mandatory ongoing KYV & VAHAN RC/axle sync"],
        ["Loose / Tag-in-Hand Fixation", "Prohibited", "Actively hotlisted/blacklisted via gantry cameras"],
        ["Blacklisted / Dead Tag Penalty", "2x cash or 1.25x-1.5x UPI", "2x cash / 1.25x-1.5x UPI + WIM overload risk"],
      ],
    },
  ],
  "Four real ways to track market trucks in India: GPS vs SIM vs ULIP FASTag vs VAHAN": [
    {
      kind: "table",
      caption: "4-way comparison of commercial truck tracking & verification methods in India",
      source: "Indian logistics operational architecture (ULIP goulip.in, Parivahan, telecom SIM consent, AIS-140 GPS).",
      headers: ["Tracking / Verification Layer", "Hardware Needed?", "What It Actually Shows", "Best Operational Use"],
      rows: [
        [
          "VAHAN & SARATHI (Pre-Dispatch)",
          "None (RC + DL no.)",
          "RC ownership, fitness, permit, insurance, driver licence validity",
          "Stop bogus/unfit trucks before loading gate-in",
        ],
        [
          "ULIP FASTag Toll Pings",
          "Existing FASTag",
          "RFID plaza/MLFF gantry crossing timestamp & toll debit",
          "Zero-hardware highway milestone visibility for hired trucks",
        ],
        [
          "Driver SIM Consent Tracking",
          "Feature/smartphone SIM",
          "Periodic cell-tower ping (requires driver SMS/IVR consent)",
          "Between-plaza tracking on state highways & rural spurs",
        ],
        [
          "AIS-140 / Telematics GPS",
          "Hardwired GPS + SIM",
          "Continuous lat/long, speed, ignition & route geofence",
          "Owned/dedicated fleet & high-value ODC/hazchem cargo",
        ],
      ],
    },
  ],
  "How businesses onboard onto ULIP (goulip.in) for VAHAN, SARATHI & FASTag": [
    {
      kind: "flow",
      caption: "Official 5-step ULIP (NLDSL) API onboarding workflow",
      source: "ULIP Portal (goulip.in) & NLDSL enterprise integration process.",
      items: [
        {
          title: "1. Register on goulip.in",
          body: "Sign up with corporate credentials and authorized signatory details.",
        },
        {
          title: "2. Submit API use-case proposal",
          body: "Specify business workflow, expected daily call volume, and VAHAN/SARATHI/FASTag fields.",
        },
        {
          title: "3. NLDSL compliance review & NDA",
          body: "Clear screening and execute the Non-Disclosure Agreement protecting citizen/vehicle data.",
        },
        {
          title: "4. IP whitelisting & staging tests",
          body: "Complete sandbox testing, access-logging checks, and security audit.",
        },
        {
          title: "5. Production rollout (or use ZAFTYS TMS)",
          body: "Connect ERP directly - or skip months of integration inside ZAFTYS TMS ($0 Solo / $79/mo Domestic Team; see /pricing).",
        },
      ],
    },
  ],
  "Eight-point commercial FASTag & market-truck tracking checklist": [
    {
      kind: "steps",
      caption: "8-step dispatch & toll-compliance SOP for 2026",
      source: "ZAFTYS Fleet Compliance SOP.",
      items: [
        {
          title: "Permanently affix FASTag inside front windscreen",
          body: "Eliminate loose dashboard/glovebox tags to prevent NHAI blacklisting.",
        },
        {
          title: "Match FASTag vehicle class to VAHAN RC & axle count",
          body: "Verify axle class in /free-tools/axle-load-gvw-calculator so class mismatches do not freeze the tag.",
        },
        {
          title: "Maintain minimum wallet buffer before dispatch",
          body: "Avoid low-balance 1.25x-1.5x UPI or 2x cash penalties at MLFF/FASTag lanes.",
        },
        {
          title: "Run VAHAN & SARATHI check before loading market trucks",
          body: "Block expired fitness, insurance, or suspended licences at gate-in.",
        },
        {
          title: "Capture driver SIM consent at LR issuance",
          body: "Ensure continuous highway visibility between toll plazas.",
        },
        {
          title: "Enable FASTag toll-crossing sync for trip milestones",
          body: "Reconcile plaza tolls directly in /zaftys-tms/tracking.",
        },
        {
          title: "Include accurate plaza tolls in corridor quotes",
          body: "Benchmark toll-inclusive freight in /free-tools/freight-rate-calculator.",
        },
        {
          title: "Source pre-verified trucks on TranZfort",
          body: "Book KYC-vetted commercial capacity on /network/tranzfort.",
        },
      ],
    },
  ],
};
