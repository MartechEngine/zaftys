# ZAFTYS Indian Truck, Tractor & Trailer GVW Master List (`docs/indian-truck-gvw-axle-master-list.md`)

**Research Edition:** 05 December 2026 (v1.1 — Verified & Expanded with SCV/LCV/ICV, 32ft Containers, Haulage & 55T Models)  
**Purpose:** Source-backed Single Source of Truth database for ZAFTYS Free Tools (`/free-tools/axle-load-gvw-calculator`, `/free-tools/32ft-container-load-calculator`, `/free-tools/freight-rate-calculator`, `/free-tools/lr-bilty-generator`)  
**Market:** India  
**Units:** Metric tonnes (`t` / `MT`) and kilograms (`kg`)  
**Companion Docs:** [`free-tools-spec.md`](./free-tools-spec.md) · [`code-writing-rules-dec-26.md`](./code-writing-rules-dec-26.md)

> **Important:** This is a research master, not a legal approval certificate or a complete homologation database. Public model listings, OEM brochures, and registered vehicle records can differ by model year, wheelbase, body fabrication, suspension, tyre fitment, and variant. Before a calculator result is treated as a legal limit, use the vehicle's Registration Certificate (RC) / type-approval particulars and applicable MoRTH rules. **Do not infer a vehicle's legal GVW from its wheel count alone.**

---

## 1. Executive Design Decisions

1. **Do not use wheel count as the primary technical key.** Store axle count, axle-group arrangement, tyres per axle, suspension, and vehicle class independently.
2. **Separate rigid trucks from tractor + semi-trailer combinations.** A tractor's advertised combination rating (`GCW`/`GCM`) is not the same thing as a rigid truck `GVW`.
3. **Separate four different values:**
   - OEM-rated GVW / GCW / GCM (preserve exact terminology).
   - Registered GVW / registered combination weight on the RC.
   - Statutory MoRTH axle-group ceiling for the actual configuration.
   - Actual road-ready tare weight (chassis + fabricated body/trailer) and calculated payload.
4. **Never hard-code payload against a wheel category.** Calculate it from `MIN(Registered RC GVW, MoRTH Ceiling) − Actual Road-Ready Tare`.
5. **Never add tractor and trailer ratings blindly.** A combination is constrained by registered combination rating, statutory cap, axle-group limits, tyre/wheel ratings, fifth-wheel/kingpin rating, and the lowest applicable component rating.
6. **The 49 t rigid cap and 55 t semi-articulated/truck-trailer cap are statutory ceilings, not automatic entitlements.**
7. **Wheel terminology is inconsistent in the Indian market.** "16-wheeler" can describe a 10×4 rigid truck, while "18-wheeler" can describe a 6-axle rigid or a 5-axle tractor-trailer. Store marketing wheel labels strictly as search/filter aliases.

---

## 2. Statutory Framework: MoRTH Safe Axle Weights

Primary central reference: MoRTH Notification **S.O. 3467(E), 16 July 2018**, read with MoRTH Amendment **S.O. 3881(E) / Advisory dated 6–7 August 2018** and its Annexure B illustrative configurations.

### 2.1 Maximum Safe Axle / Axle-Group Weights

| Axle Group | Standard Maximum | Notes |
|---|---:|---|
| Single axle, 2 tyres (front steer) | **7.5 t** *(7.0 t on legacy tyre ratings)* | Individual axle; subject to tyre & OEM rating |
| Single axle, 4 tyres | **11.5 t** | Individual drive/dead axle |
| Tandem axle group | **21.0 t** | Two-axle group (spacing < 1.8 m) |
| Tri-axle / Tridem group | **27.0 t** | Three-axle group (outer spacing < 3.0 m) |
| Eligible pneumatic suspension | **+1.0 t per eligible axle** | Only where rule and RC endorsement qualify; never apply automatically |
| Modular hydraulic trailer axle row | **18.0 t** | Two axles, 4 tyres each (9 t/single axle); indivisible ODC subject to approvals |

**Overall Statutory Caps:**
- **Rigid vehicles:** **49 t maximum GVW**.
- **Semi-articulated trailers and truck-trailers:** **55 t maximum GCW**, excluding modular hydraulic ODC trailers.
- **5% Tolerance (MV Act Sec. 113(3)):** Strictly for weighbridge calibration variance during enforcement — **never treat as extra legal payload**.

### 2.2 MoRTH Annexure B: Illustrative Rigid-Vehicle Configurations

| MoRTH Configuration | Axle Arrangement (Simplified) | Axles | Illustrative Permissible GVW | Typical Market Registered GVW |
|---|---|---:|---:|---:|
| Two-axle rigid | Front single 2 tyres + rear single 4 tyres | 2 | 19.0 t | 16.2–19.0 t (18.5 t common) |
| Three-axle rigid | Front single 2 tyres + rear tandem 8 tyres | 3 | 28.5 t | 25.0–28.0 t |
| Four-axle rigid | Two single 2-tyre axles + rear tandem 8 tyres | 4 | 36.0 t | 35.0 t |
| Five-axle rigid (A) | Three single 2-tyre axles + one tandem 8 tyres | 5 | 43.5 t | 42.0 t |
| Five-axle rigid (B) | Two single 2-tyre + one single 4-tyre + one tandem 8 tyres | 5 | 47.5 t | 47.5 t (48T class) |
| Six-axle rigid | Four single 2-tyre axles + one tandem 8 tyres | 6 | 49.0 t cap | 49.0 t |

### 2.3 MoRTH Annexure B: Tractor-Trailer / Semi-Articulated Combinations

| Tractor Arrangement | Trailer Arrangement | Total Axles | Illustrative Permissible GCW | Typical Market Registered GCW |
|---|---|---:|---:|---:|
| 2-axle tractor (2 + 4 tyres) | Single-axle trailer (4 tyres) | 3 | 30.5 t | 30.0 t |
| 2-axle tractor (2 + 4 tyres) | Tandem trailer (8 tyres) | 4 | 40.0 t | 39.5–40.0 t |
| 2-axle tractor (2 + 4 tyres) | Two spaced trailer axles (8 tyres) | 4 | 42.0 t | 42.0 t |
| 2-axle tractor (2 + 4 tyres) | Tridem trailer (12 tyres) | 5 | 46.0 t | 45.5–46.0 t |
| 3-axle tractor (2 + tandem 8) | Single-axle trailer (4 tyres) | 4 | 40.0 t | 39.5–40.0 t |
| 3-axle tractor (2 + tandem 8) | Tandem trailer (8 tyres) | 5 | 49.5 t | 49.0 t |
| 3-axle tractor (2 + tandem 8) | Two spaced trailer axles (8 tyres) | 5 | 51.5 t | 50.0–51.5 t |
| 2-axle tractor (2 + 4 tyres) | Single + tandem trailer group | 5 | 51.5 t | 50.0–51.5 t |
| 3-axle tractor (2 + tandem 8) | Tridem trailer (12 tyres) | 6 | **55.0 t cap** | **55.0 t** |

---

## 3. Wheel-Category Taxonomy (Market Aliases Only)

| Market Alias | Common Physical Patterns | Technical Records Required |
|---|---|---|
| 4W / SCV | Mini-trucks & pickups (Ace, Bolero, Dost, Intra) | 2 axles, 4 tyres, RC GVW |
| 6W / LCV–MCV | 14ft–24ft open/closed, 32ft SXL, 19T heavy rigid | 2 axles, 6 tyres, body type |
| 10W / 10 tyre | 6×2 / 6×4 3-axle rigid, 32ft MXL | 3 axles, tandem/lift map |
| 12W / 12 tyre | 8×2 / 8×4 4-axle rigid | 4 axles, twin-steer + tandem |
| 14W / 14 tyre | 10×2 / 10×4 5-axle rigid OR 4-axle 40T trailer | Rigid vs. tractor-trailer split |
| 16W / 16 tyre | 10×4 / 10×2 5-axle rigid (47.5–49 t) | Exact axle count & tyre split |
| 18W / 18 tyre | 6-axle rigid (49 t) OR 5-axle tractor-trailer (45.5–49 t) | Exact rigid vs. trailer split |
| 22W / 22 tyre | 6-axle tractor (6×4) + 3-axle tridem trailer (55 t) | Tractor + trailer RC & axle map |
| 20W+ / Modular | Modular hydraulic ODC trailer | Approved axle-row configuration |

---

## 4. Indian Commercial Truck & Tractor Master Catalogue

> **Road-Ready Tare Note:** OEM brochure kerb weights are typically **Cab-with-Chassis (CBC)** only. Real Indian road-ready tare weights include fabricated wooden/MS High-Side Decks (+1.8–2.5 t), 32ft MS containers (+2.5–3.2 t), tipper boxes (+3.0–4.5 t), or 40ft flatbed/skeletal trailers (+5.0–7.5 t).

### 4.0 SCV / LCV / ICV / 6-Wheeler & 32ft Container Segment *(Added in v1.1)*

| Manufacturer | Model / Variant | Class / Alias | Published GVW | Approx. Road-Ready Tare | Typical Legal Payload | Notes |
|---|---|---|---:|---:|---:|---|
| Tata Motors | Intra V30 / Ace Gold | SCV (4W) | 1.5–2.6 t | 0.8–1.2 t | 0.7–1.3 t | Intra-city last-mile |
| Mahindra | Bolero Pik-Up / Maxx | SCV (4W) | 2.8–3.5 t | 1.4–1.7 t | 1.3–2.0 t | Regional pickup |
| Tata Motors | 407 Gold / 709g LPT | LCV (6W, 10–14 ft) | 4.6–7.5 t | 2.3–3.3 t | 2.2–4.2 t | Light haulage |
| Eicher | Pro 2059XP / Pro 2095XP | ICV (6W, 14–20 ft) | 7.5–11.4 t | 3.2–4.3 t | 4.0–7.0 t | 14ft / 17ft / 19ft decks |
| Eicher | Pro 2110 / 2110XP Plus | ICV (6W, 19–24 ft) | 12.0–14.25 t | 4.8–5.8 t | 7.0–8.5 t | Popular 19–22ft ICV |
| Eicher | Pro 3015 (32ft SXL / 22ft) | MCV (6W, 32ft SXL) | 16.4 t | 7.5–8.5 t *(32ft)* | 7.5–9.0 t | Standard 32ft SXL container |
| Tata Motors | LPT 1615 / Ultra T.16 | MCV (6W, 22–32ft SXL) | 16.2 t | 7.4–8.4 t *(32ft)* | 7.8–8.8 t | SXL container & parcel |
| Tata Motors | Signa 1923.T / LPT 1918 | Rigid 2A (6W) | 18.5 t | 6.0–7.2 t | 11.3–12.5 t | Heavy 6-wheeler open HSD |
| Ashok Leyland | AVTR 1920-4×2 | Rigid 2A (6W) | 18.5–19.0 t | 6.2–7.2 t | 11.5–12.5 t | Heavy 6-wheeler haulage |
| Eicher | Pro 3019 | Rigid 2A (6W) | 18.5 t | 6.4–7.5 t | 11.0–12.0 t | 19–32ft long-haul rigid |
| BharatBenz | 1917R | Rigid 2A (6W) | 18.5 t | 6.3–7.3 t | 11.2–12.2 t | Heavy 6-wheeler haulage |

### 4.1 10-Wheel / 10-Tyre Segment (3-Axle Rigid & 32ft MXL — 28 t Class)

| Manufacturer | Model / Variant | Published GVW | Approx. Road-Ready Tare | Typical Legal Payload | Notes |
|---|---|---:|---:|---:|---|
| Ashok Leyland | AVTR 2820-6×2 / 6×4 | 28.0 t | 9.0–10.2 t | 17.8–19.0 t | Haulage (6×2) & Tipper/RMC (6×4) |
| Tata Motors | Signa 2823.T / 2821.T (6×2) | 28.0 t | 9.0–10.0 t *(10.5–11.5 t 32ft MXL)* | 18.0–19.0 t *(16–17.5 t MXL)* | Mainstream 10W haulage & 32ft MXL |
| Tata Motors | Signa 2823.K / 2825.K / .TK | 28.0 t | 10.0–11.0 t | 17.0–18.0 t | Heavy tipper / mining family |
| BharatBenz | 2823R / 2828C | 28.0 t | 9.2–10.5 t | 17.5–18.8 t | Haulage (R) & Construction (C) |
| Eicher | Pro 6028 / Pro 6028T | 28.0 t | 9.2–10.2 t | 17.8–18.8 t | Rigid haulage & tipper |
| Mahindra | Blazo X 28 Haulage / M-Dura Tipper | 28.0 t | 9.2–10.5 t | 17.5–18.8 t | 10W haulage & tipper |

### 4.2 12-Wheel / 12-Tyre Segment (4-Axle Rigid — 35 t Class)

| Manufacturer | Model / Variant | Published GVW | Approx. Road-Ready Tare | Typical Legal Payload | Notes |
|---|---|---:|---:|---:|---|
| Tata Motors | Signa 3523.T / 3525.T / LPT 3518 | 35.0 t | 10.0–11.5 t | 23.5–25.0 t | 8×2 rigid haulage |
| Tata Motors | Signa 3523.TK / 3525.K / Prima 3530.K | 35.0 t | 11.5–13.0 t | 22.0–23.5 t | 8×4 heavy tipper family |
| Ashok Leyland | AVTR 3520-8×2 / 3525-8×4 | 35.0 t | 10.0–11.5 t | 23.5–25.0 t | Haulage (8×2) & tipper (8×4) |
| BharatBenz | 3523R / 3528C | 35.0 t | 10.2–12.0 t | 23.0–24.8 t | Haulage (R) & construction (C) |
| Eicher | Pro 6035 | 35.0 t | 10.2–11.5 t | 23.5–24.8 t | Heavy rigid |
| Mahindra | Blazo X 35 Haulage / 8×4 Tipper | 35.0 t | 10.2–12.0 t | 23.0–24.8 t | Haulage & tipper |

### 4.3 14-Wheel / 14-Tyre Segment (5-Axle Rigid — 42 t Class)

| Manufacturer | Model / Variant | Published GVW | Approx. Road-Ready Tare | Typical Legal Payload | Notes |
|---|---|---:|---:|---:|---|
| Tata Motors | Signa 4225.T / LPT 4225 Cowl | 42.0 t | 11.5–12.8 t | 29.2–30.5 t | 10×2 rigid haulage |
| Tata Motors | Signa 4225.TK | 42.0 t | 13.0–14.5 t | 27.5–29.0 t | Tipper variant |
| Ashok Leyland | AVTR 4220-10×2 STLA / 4225-10×2 | 42.0 t | 11.5–13.0 t | 29.0–30.5 t | 10×2 haulage & 10×4 tipper |
| BharatBenz | 4228R | 42.0 t | 11.8–13.0 t | 29.0–30.2 t | Heavy 14W rigid haulage |
| Eicher | Pro 6042 | 42.0 t | 11.5–12.8 t | 29.2–30.5 t | Rigid haulage |
| Mahindra | Blazo X 42 Tag Axle | 42.0 t | 11.8–13.0 t | 29.0–30.2 t | Tag-axle rigid |

### 4.4 16-Wheel / 16-Tyre Segment (5-Axle Rigid — 47.5 t & 49 t Class)

| Manufacturer | Model / Variant | Published GVW | Approx. Road-Ready Tare | Typical Legal Payload | Notes |
|---|---|---:|---:|---:|---|
| Tata Motors | Signa 4825.T / LPT 4825 / Signa G.48T | 47.5 t | 12.5–14.2 t | 33.3–35.0 t | 10×2 / 10×4 haulage (diesel & CNG) |
| Tata Motors | Signa 4825.TK / 4830.TK FBV | 47.5 t | 14.0–15.5 t | 32.0–33.5 t | Heavy tipper |
| Tata Motors | Signa 4923.T / LPT 4925 | 49.0 t | 13.5–15.0 t | 34.0–35.5 t | Max rigid ceiling (49 t) |
| Ashok Leyland | AVTR 4825-10×2 / 10×4 | 47.5 t | 12.8–14.8 t | 32.7–34.7 t | Haulage & tipper |
| BharatBenz | 4828R / 4828RT / 4832R | 47.5 t | 13.0–14.5 t | 33.0–34.5 t | Rigid & tipper |
| Eicher | Pro 6048 / Pro 6048XP | 47.5 t | 12.8–14.2 t | 33.3–34.7 t | Rigid haulage |
| Mahindra | Blazo X 49 / i-TRK 48 / i-TRK 49 | 47.5–49.0 t | 13.2–14.8 t | 34.0–35.5 t | 10×2 rigid |

### 4.5 Tractor-Trailer Combinations (40 t / 46 t / 49 t / 55 t GCW — Deduplicated)

> **Critical Note:** A 55 t tractor rating is a **Gross Combination Weight (GCW)** rating for tractor + trailer together — never rigid payload. Combined road-ready tare (tractor ~6.5–7.5 t + 40ft flatbed/skeletal trailer ~6.0–7.5 t = **~13–15 t**) yields **40–42 t legal payload** on a 55 t combination.

| Manufacturer | Model / Variant | Tractor Drive | Published GCW | Combined Tare (Tractor + Trailer) | Typical Legal Payload | Typical Trailer Pairing |
|---|---|---|---:|---:|---:|---|
| Tata Motors | Signa 4018.S | 4×2 | 39.5 t | 11.5–12.5 t | 27.0–28.0 t | 2-axle tandem flatbed/skeletal |
| BharatBenz | 4028T | 4×2 | 39.5 t | 11.5–12.5 t | 27.0–28.0 t | 2-axle tandem trailer |
| Eicher | Pro 6040 | 4×2 | 39.5 t | 11.5–12.5 t | 27.0–28.0 t | 2-axle tandem trailer |
| Mahindra | Blazo i-TRK 40 4×2 | 4×2 | 39.5 t | 11.5–12.5 t | 27.0–28.0 t | 2-axle tandem trailer |
| Tata Motors | Signa 4623.S / 4625.S / Prima 4625.S | 4×2 | 45.5 t | 13.0–14.0 t | 31.5–32.5 t | 3-axle tridem 40ft flatbed/skeletal |
| Ashok Leyland | AVTR 4620-4×2 | 4×2 | 45.5 t | 13.0–14.0 t | 31.5–32.5 t | 3-axle tridem trailer |
| Eicher | Pro 6046 | 4×2 | 45.5 t | 13.0–14.0 t | 31.5–32.5 t | 3-axle tridem trailer |
| Mahindra | Blazo X 46 / i-TRK 46 4×2 | 4×2 | 45.5 t | 13.0–14.0 t | 31.5–32.5 t | 3-axle tridem trailer |
| BharatBenz | 5032T / 5432T | 4×2 / 6×4 | 50.0–54.0 t | 13.5–14.8 t | 35.5–39.5 t | Multi-axle semi-trailer |
| Blue Energy | BEM 5548e EV | 4×2 EV | 49.9 t | 14.5–16.0 t | 34.0–35.5 t | Electric prime mover (verify RC) |
| Tata Motors | Signa 5530.S (4×2 & 6×4) / Prima 5530.S LNG | 6×4 / 4×2 | **55.0 t** | **13.0–15.0 t** | **40.0–42.0 t** | 3-axle tridem flatbed / tip-trailer |
| Ashok Leyland | AVTR 5525 (4×2 & 6×4) | 6×4 / 4×2 | **55.0 t** | **13.5–14.5 t** | **40.5–41.5 t** | 3-axle tridem flatbed / bulker |
| BharatBenz | 5528T / 5532T | 4×2 / 6×4 | **55.0 t** | **13.5–15.0 t** | **40.0–41.5 t** | 3-axle tridem semi-trailer |
| Eicher | Pro 6055XP | 4×2 / 6×4 | **55.0 t** | **13.5–15.0 t** | **40.0–41.5 t** | 3-axle tridem semi-trailer |
| Mahindra | Blazo X 55 | 4×2 / 6×4 | **55.0 t** | **13.5–15.0 t** | **40.0–41.5 t** | 3-axle tridem semi-trailer |
| Volvo Trucks | FM 420 / FM 460 Puller | 6×4 | **55.0 t+** | **15.0–18.0 t+** | **37–40 t (std) / ODC** | Heavy haulage & modular hydraulic |

---

## 5. Trailer Body & Axle Reference (ARAI AIS-113)

| Trailer Body Type | Typical Axles | Indicative Trailer-Only Tare | Typical Cargo Application |
|---|---:|---:|---|
| 40ft Skeletal / Container Chassis | 2–3 | 4.2–5.9 t | 20ft / 40ft ISO shipping containers |
| 40ft Flatbed / Platform | 2–3 | 5.0–7.3 t | Steel coils, plates, pipes, machinery |
| Sidewall / High-Side Trailer | 2–3 | 6.0–7.8 t | Bagged cement, general industrial cargo |
| Semi-Lowbed / Lowbed | 2–3 | 6.7–9.5 t | Construction equipment, transformers |
| Tipping Semi-Trailer (Tip-Trailer) | 2–3 | 7.5–9.5 t | Coal, aggregates, bulk minerals |
| Tanker / Bulker Semi-Trailer | 2–3 | 7.0–9.0 t | Fly ash, bulk cement, liquid chemicals |
| Modular Hydraulic Trailer (ODC) | 2 axles/row | Custom per module | Indivisible ODC (18 t/axle row, permit required) |

---

## 6. Payload Validation Logic Implemented in ZAFTYS Tools

```text
permitted_gross = MIN(
  registered_rc_gvw_or_gcw,
  morth_configuration_ceiling
)
available_payload = permitted_gross - actual_operating_tare
```

- **Permanent Calculator Disclaimer:** *"This calculator provides an indicative weight check based on the vehicle configuration and values entered. Actual permitted weight depends on the vehicle's Registration Certificate (RC), type approval, applicable MoRTH rules, axle-group limits, tyre/coupling ratings, and route/bridge permits. Do not use wheel count alone to determine legal payload."*

---

## 7. Tool Integration Map (`src/lib/tools/indian-trucks-master.ts`)

| Tool Page | How the Master List Is Used |
|---|---|
| **`/free-tools/axle-load-gvw-calculator`** | Interactive **Filterable Indian Truck & Trailer GVW Directory** (filter by Class, OEM, Wheel Alias, or Search) + 1-click **"Load into Calculator"** + editable **RC GVW/GCW Override** (`MIN(RC, MoRTH)`). |
| **`/free-tools/freight-rate-calculator`** | Category-filtered vehicle presets (LCV/ICV → Containers → Rigid 10W–16W → Trailers 40T–55T) + collapsible GVW/Tare reference lookup. |
| **`/free-tools/lr-bilty-generator`** | Quick-select Vehicle Type datalist in Tab 3 (`Truck & Cargo`) covering all standard Indian market classes. |
| **`/free-tools/32ft-container-load-calculator`** | Synced container payload bands (14ft to 32ft SXL / MXL / HQ) aligned with 16.2–28.0 t GVW tare realities. |

---

## 8. Primary Sources Register

1. **MoRTH Notification S.O. 3467(E), 16 July 2018** — Safe axle weights, 49 t rigid & 55 t tractor-trailer ceilings.
2. **MoRTH Amendment S.O. 3881(E) & Advisory Annexure B, 6–7 August 2018** — Illustrative rigid & tractor-trailer axle combinations.
3. **PIB Press Release (PRID 1538941)** — Official MoRTH axle-load revision summary.
4. **ARAI AIS-113** — Indian trailer categorisation, axle groups, and platform construction standards.
5. **Indian OEM Specification Catalogues** — Tata Motors, Ashok Leyland, BharatBenz, Eicher (VECV), Mahindra Trucks & Buses, Volvo Trucks India.
