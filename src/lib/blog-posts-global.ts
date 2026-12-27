import type { BlogFaq, BlogSection } from "@/lib/blog-data";
import {
  chargeableWeightExhibits,
  chargeableWeightHeadings as cw,
} from "@/lib/blog-exhibits-global-chargeable-weight";
import {
  commercialInvoiceExhibits,
  commercialInvoiceHeadings as ci,
} from "@/lib/blog-exhibits-global-commercial-invoice";
import {
  demurrageDetentionExhibits,
  demurrageDetentionHeadings as dd,
} from "@/lib/blog-exhibits-global-demurrage";
import {
  palletFitExhibits,
  palletFitHeadings as pf,
} from "@/lib/blog-exhibits-global-pallet-fit";
import {
  incoterms2020Exhibits,
  incoterms2020Headings as ic,
} from "@/lib/blog-exhibits-global-incoterms";
import { lclFclExhibits } from "@/lib/blog-exhibits-global-lcl-fcl";
import { ltlAccessorialExhibits } from "@/lib/blog-exhibits-global-ltl-accessorial";
import { nmfcDensityExhibits } from "@/lib/blog-exhibits-global-nmfc";
import { oceanSurchargesExhibits } from "@/lib/blog-exhibits-global-ocean-surcharges";
import { containerDimsExhibits } from "@/lib/blog-exhibits-global-container-dims";

export const chargeableWeightVsActualWeightAirCourierLclFormulasFaqs: readonly BlogFaq[] = [
  {
    question: "Why do express couriers use 5,000 instead of 6,000 as the DIM divisor?",
    answer:
      "Express networks cube out in vans, feeder aircraft, and sort belts before they hit a structural weight limit. Dividing cubic centimetres by 5,000 instead of 6,000 raises volumetric weight by 20 percent (200 kg per CBM versus 166.67 kg per CBM). IATA air cargo keeps 6,000 under Resolution 502. DHL publishes 5,000 / 139. UPS does not: Daily Rates use 139 and Retail Rates use 166.",
  },
  {
    question: "Is every UPS shipment rated at divisor 139?",
    answer:
      "No. UPS Daily Rates use 139 cubic inches per pound. UPS Retail Rates use 166. A counter shipment priced as if it were a Daily account overstates dimensional weight. Read the rate family on the quote, then confirm any negotiated divisor in the agreement. FedEx parcel DIM is commonly 139, but the 2026 Service Guide rates some International Deferred Freight at 166.",
  },
  {
    question: "What is the imperial equivalent of divisors 6,000 and 5,000?",
    answer:
      "6,000 cm3/kg pairs with 166 in3/lb (6,000 x 0.453592 / 2.54 cubed is about 166.08). 5,000 cm3/kg pairs with about 138.4, which carriers publish as 139. Do not cite 366 in3/lb. That figure is cubic centimetres per cubic inch, not the dimensional divisor in IATA Resolution 502.",
  },
  {
    question: "Does pallet height and pallet weight count toward chargeable weight?",
    answer:
      "Yes. Carriers measure the outer handling unit from the bottom of the runners to the highest point of wrap or cargo, and they weigh the unit with wood, straps, and dunnage. An EPAL 1 deck (800 x 1,200 x 144 mm, about 25 kg) adds about 0.138 CBM: roughly 23 kg of air DIM at divisor 6,000 or 28 kg at divisor 5,000, and the 25 kg tare if actual weight is higher.",
  },
  {
    question: "How is ocean LCL chargeable weight calculated when cargo is dense?",
    answer:
      "Less-than-container-load tariffs use weight or measure: 1 revenue ton equals 1 CBM or 1,000 kg, whichever is greater. A 1.2 CBM crate at 2,400 kg bills 2.4 W/M. This is consolidator practice, not a statute. Many tariffs also apply a 1.0 W/M minimum. Model the fixed destination fees in the landed-cost calculator before you compare the per-W/M rate with a 20ft box.",
  },
  {
    question: "How should irregular or cylindrical cargo be measured?",
    answer:
      "Use the bounding box: maximum length times maximum width times maximum height. A drum 58 cm in diameter and 90 cm tall is rated as 58 x 58 x 90 cm (0.303 CBM), not as the geometric cylinder. The same rule applies to tapered machinery and crates with protruding fittings.",
  },
  {
    question: "Why can 20 identical cartons bill at 280 lb on a parcel account and about 195 lb on air?",
    answer:
      "Parcel carriers often ceiling each dimension to the next whole inch, divide by 139, then ceiling each piece to the next pound. On 20 cartons of 15.2 x 11.3 x 9.4 inches that path is 16 x 12 x 10 = 1,920 in3, 13.81 lb, up to 14 lb, times 20 = 280 lb. An IATA aggregate of the exact cube at divisor 166 is about 194.5 lb (88.2 kg). The product did not change. The rounding rule did.",
  },
  {
    question: "Can a shipper negotiate a better DIM divisor?",
    answer:
      "Yes, on volume agreements. Published express factors are the default. Annual contracts sometimes move a lane toward 166, 194, or 225 cubic inches per pound, or cap the volumetric uplift. Only the written addendum counts. Benchmark the negotiated factor against consolidated air at 166 before you treat the discount as real.",
  },
  {
    question: "What is a pivot weight on an air tariff?",
    answer:
      "Air rates usually step down at weight breaks such as +100 kg and +300 kg. If your chargeable weight is just under a break, compare paying the higher per-kilogram rate on the true weight with paying the lower rate on the next break's minimum. The cheaper of those two totals is the one to book. Any dollar example in this guide is illustrative.",
  },
  {
    question: "Does EU road freight always use 333 kg per CBM?",
    answer:
      "No. 1 CBM = 333 kg is a common groupage factor for stackable freight, and loading metres are common for non-stackable pallets (a 1.2 x 0.8 m EUR pallet is often 0.4 loading metres). Both are network tariffs. Ask the carrier which factor and which loading-metre minimum apply on that lane.",
  },
  {
    question: "Where do I check a mixed-carton manifest?",
    answer:
      "Use the CBM and DIM weight calculator at /tools/cbm-dim-weight-calculator. Put the resulting net, gross, and CBM on the packing list from /tools/packing-list-generator so the invoice audit has a dispatch figure to compare with the carrier's laser dimensions.",
  },
];

export const chargeableWeightVsActualWeightAirCourierLclFormulasSections: readonly BlogSection[] = [
  {
    heading: cw.why,
    paragraphs: [
      "Carriers do not sell kilograms from your warehouse scale. They sell the constraint that runs out first. A shipment of light cartons fills the cubic envelope of a van, a belly hold, or a consolidation container while the vehicle is still under its structural payload. Volumetric weight (also called dimensional or DIM weight) converts that cube into a notional weight. Chargeable weight is the greater of actual gross weight and that notional weight.",
      "The conversion factor is a rating rule, not a law of physics. IATA Resolution 502 sets the low-density air basis at 6,000 cubic centimetres per kilogram, paired with 166 cubic inches per pound. Express products often use 5,000 and 139. Ocean less-than-container-load tariffs equate one cubic metre with one metric tonne and bill the greater figure, as commercial practice rather than as a statute. If the quote does not name the factor, you do not yet have a quote you can compare.",
      "Gross weight includes the handling unit. Pallet timber, wrap, straps, and corner boards sit on the scale and inside the tape measure. Run the manifest in the [CBM and DIM weight calculator](/free-tools/cbm-dim-weight-calculator) before you accept a per-kilogram rate, and keep the [LCL versus FCL break-even guide](/blog/lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide) next to any ocean measure rate.",
    ],
    exhibits: chargeableWeightExhibits[cw.why],
  },
  {
    heading: cw.matrix,
    paragraphs: [
      "Put the modes on one grid before you compare dollar rates. IATA air is (L x W x H in centimetres) / 6,000, or cubic inches / 166, which is 166.67 kg for one cubic metre of light cargo. DHL and many express daily rates use / 5,000 or cubic inches / 139, which is 200 kg for the same cubic metre. That is a 20 percent uplift in volumetric kilograms, before the per-kilogram price is even applied.",
      "Ocean LCL weight or measure bills max(CBM, kilograms / 1,000). A common minimum is 1.0 revenue ton, then a rounding step of 0.01 or 0.1, both of which are tariff terms. European road groupage often uses max(CBM x 333, kilograms) for stackable freight and loading metres for freight that cannot be stacked. Treat 333 as a frequent network factor, not as a European regulation.",
      "US parcel and UPS need a second label. A company name is not a divisor. UPS Daily Rates publish 139 and UPS Retail Rates publish 166. The matrix in this chapter is the comparison. The next chapter explains why the factors diverged, and the chapter after that splits UPS and the FedEx exception so a single 'courier = 139' line does not survive into a rate file.",
    ],
    exhibits: chargeableWeightExhibits[cw.matrix],
  },
  {
    heading: cw.whyDivisors,
    paragraphs: [
      "IATA's 6,000 cm3 per kilogram reflects wide-body belly and main-deck freighter economics: roughly six cubic metres per tonne of payload-to-volume. Forwarders selling airport-to-airport or door-to-door air cargo almost universally rate at / 6,000 and round the shipment total, often to the next 0.5 kg or 1 kg. Maersk's chargeable-weight note and the IATA Cargo Agent's Handbook both treat chargeable weight as the greater of actual and volumetric.",
      "Integrators tightened the factor because their constraint is not a main-deck freighter. Automated hubs, narrow-body feeders, and city vans run out of cube first. DHL's volumetric calculation uses 5,000 and 139 for that reason. The same physical carton is a heavier 'kilogram' on the express invoice than on the air waybill. Negotiated enterprise accounts sometimes restore 166, 194, or 225 on specific lanes. The addendum is the only evidence.",
      "Ocean consolidators think in revenue tons because a container has both a cubic capacity and a payload. Consumer goods in the roughly 150 to 450 kg per CBM band are billed on measure. Steel, stone, and machinery above 1,000 kg per CBM flip to weight. Road networks add a third idea, the loading metre, because a non-stackable pallet consumes floor length the carrier cannot sell again. None of those ocean or road factors is a statute. They are the tariff you accepted.",
    ],
    exhibits: chargeableWeightExhibits[cw.whyDivisors],
  },
  {
    heading: cw.upsRetail,
    paragraphs: [
      "The draft habit of writing 'UPS = 139' is wrong for retail. UPS states that Daily Rates use a dimensional divisor of 139 and Retail Rates use 166. Daily is the account pickup product. Retail is the counter and retail-tariff product. Using 139 on a retail carton overstates chargeable weight. Using 166 on a Daily pickup understates it. The [UPS dimensions and weight page](https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight) is the source to attach to the rate file.",
      "FedEx is not one number either. Standard parcel dimensional weight on the FedEx explanation page follows the 139 pattern used by other express products. The FedEx Service Guide 2026 rates some International Deferred Freight at 166. If the service code changes, the divisor can change with it. DHL's published express factor remains 5,000 in metric and 139 in inches unless your contract says otherwise.",
      "A worked inch check keeps the labels honest. A piece ceiled to 16 x 12 x 10 inches is 1,920 cubic inches. Divided by 139 that is 13.81 lb, commonly ceiled to 14 lb. Divided by 166 it is 11.57 lb. On twenty pieces the gap is tens of pounds before anyone discusses the zone rate. Write 'UPS Daily 139' or 'UPS Retail 166' on the quote comparison, not 'UPS'.",
    ],
    exhibits: chargeableWeightExhibits[cw.upsRetail],
  },
  {
    heading: cw.multiBox,
    paragraphs: [
      "Take 40 master cartons, each 60 x 40 x 40 cm and 14 kg. One carton is 0.096 CBM. Forty cartons are 3.84 CBM. Actual gross weight is 560 kg, or 0.56 tonne. That is the entire physical shipment. Every mode below is a rating of those same cartons. Dollar rates in the table are illustrative so the arithmetic can be audited, not so they can be copied into a tender.",
      "IATA air at / 6,000 bills 640 kg (3.84 x 166.67). At an illustrative USD 4.80 per kg the linehaul is USD 3,072, against USD 2,688 if the scale weight had won, so USD 384 is cube. Express at / 5,000 bills 768 kg. At an illustrative USD 6.20 per kg that is about USD 4,762, roughly USD 1,690 above the illustrative air linehaul, before you add the door-to-door features air does not include. Ocean LCL bills max(3.84 CBM, 0.56 tonne) = 3.84 W/M. A common European groupage factor of 333 kg per CBM would bill about 1,279 kg, and that factor is not universal.",
      "Re-enter the cartons, including any second SKU, in the [CBM and DIM weight calculator](/free-tools/cbm-dim-weight-calculator). If the ocean total is climbing toward the teens of CBM, open the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) and the [LCL versus FCL guide](/blog/lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide). The per-W/M rate will not show the destination CFS minimums that flip the decision.",
    ],
    subsections: [
      {
        heading: "What the illustrative rates are allowed to prove",
        paragraphs: [
          "They prove the order of magnitude of a divisor change on one manifest: 560 kg actual, 640 kg air, 768 kg express. They do not prove a market rate for any lane in 2026. Replace the dollars with the quote in front of you and keep the kilograms.",
        ],
      },
    ],
    exhibits: chargeableWeightExhibits[cw.multiBox],
  },
  {
    heading: cw.pallet,
    paragraphs: [
      "Loose-carton CBM is not what the airline warehouse measures if the freight is palletized before flight. Stack the same 40 cartons on EUR-footprint decks. An EPAL 1 deck is 800 x 1,200 mm and 144 mm high, about 25 kg, which is 0.138 CBM of timber before any cargo: about 23 kg of volumetric weight at / 6,000 and about 28 kg at / 5,000. Three decks are 0.415 CBM, about 69 kg of air DIM, plus about 75 kg of wood on the scale. Chargeable weight uses whichever is greater, and it never deducts the wood.",
      "Height is the second bill. Five layers of 40 cm cartons plus a 14.4 cm deck is 214.4 cm. Many passenger lower-deck acceptance limits cluster near 160 cm. That 160 cm figure is an operational planning ceiling, not an IATA statute, and it varies by aircraft. A 214 cm unit is a freighter or a rebuild into shorter pallets. Either choice changes the rate and the DIM. Slip sheets or loose cartons under the piece-weight limit remove the deck only when the forwarder and the airline will accept that build.",
      "Photograph the wrapped unit with a tape in frame before pickup. Laser re-measurement disputes are weak without it. Record the palletized outer dimensions on the [packing list](/free-tools/packing-list-generator), and use the [pallet fit guide](/blog/eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit) if the same decks are later planned into an ocean box.",
    ],
    exhibits: chargeableWeightExhibits[cw.pallet],
  },
  {
    heading: cw.rounding,
    paragraphs: [
      "Rounding policy is a separate cost from the divisor. US parcel and many express products ceiling each dimension to the next whole inch, compute dimensional weight per piece, then ceiling the pounds. IATA air cargo typically sums the true volume of the shipment, divides once, and rounds the grand total. On light freight the per-piece path bills more even when both parties start from the same tape.",
      "Twenty cartons at 15.2 x 11.3 x 9.4 inches are 1,614.544 cubic inches each, 32,290.88 cubic inches together, which is 88.2 kg or about 194.5 lb at divisor 166. The whole-inch box is 16 x 12 x 10 = 1,920 cubic inches. At divisor 139 that is 13.81 lb, up to 14 lb, times 20 = 280 lb. Exact inches at 139, still ceiled per piece to the next pound, bill 240 lb. The gap from 195 lb to 280 lb is the ceiling rule, not a different commodity. A 0.2 inch bulge is enough to buy the next inch on every carton.",
      "Measure loaded, taped, strapped cartons at the widest point. Do not measure the flat die-line printed on the flap. If you are comparing a parcel account with a forwarder, force both quotes to show piece-level ceilings or an aggregate. Otherwise you will 'save' a rate that the invoice cannot reproduce.",
    ],
    exhibits: chargeableWeightExhibits[cw.rounding],
  },
  {
    heading: cw.pivot,
    paragraphs: [
      "Air tariffs are not a single per-kilogram price. They step down at breaks, commonly +45 kg, +100 kg, +300 kg, +500 kg, and +1,000 kg. The pivot, or chargeable, test asks whether paying the next break's lower rate on that break's minimum kilograms beats paying the higher rate on your true chargeable weight. Volumetric weight is the weight you test, if it is higher than the scale.",
      "An illustration, not a live card: 275 kg at USD 4.20 (the +100 kg rate) is USD 1,155. The +300 kg rate at USD 3.40 with a 300 kg minimum is USD 1,020. Booking the minimum is cheaper, so the pivot weight is 300 kg. On this imaginary card the two totals tie near 243 kg. Your contract's breaks will differ. Ask the forwarder to show both totals on the quote, in writing.",
      "Mode choice has its own pivot. Below roughly 45 to 70 kg, express all-in rates often beat air because air still carries terminal, screening, and brokerage minimums (an illustrative band of USD 180 to 320, not a fee schedule). Above about 100 kg, air at / 6,000 is the comparison you should win or lose on the numbers, not on habit. Put both results through the [CBM calculator](/free-tools/cbm-dim-weight-calculator).",
    ],
    exhibits: chargeableWeightExhibits[cw.pivot],
  },
  {
    heading: cw.cuts,
    paragraphs: [
      "The cheapest kilogram is the one you never create. On the 40-carton example, cutting height from 40 cm to 35 cm removes 0.48 CBM. That is 80 kg at the IATA factor and 96 kg at the express factor, with the same product count. Soft goods in rigid cartons are often paying for void. A packed sample, vacuum or poly, tells you whether the cube drop is real. Do not apply a generic percent to a rate file.",
      "Then change the rating, not the carton. Run the weight-break pivot in the previous chapter. Compare express with consolidated air once chargeable weight is past about 100 kg, using each product's real divisor (Daily 139, Retail 166, air 166, and any FedEx service exception). On the ocean side, a planning switch from LCL to a 20ft container often appears around 12 to 15 CBM once destination CFS minimums are included. That band is a prompt to model, not a law. Use the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator).",
      "None of these cuts requires a new product design. They require the outer dimensions of the unit you will actually tender, the divisor written on the quote, and a second total at the next weight break. If a carrier offers a 'DIM discount', write the resulting divisor next to 166 and see whether the discount survives the comparison.",
    ],
    exhibits: chargeableWeightExhibits[cw.cuts],
  },
  {
    heading: cw.lcl,
    paragraphs: [
      "Weight or measure is a comparison, not a formula you apply and then forget. One revenue ton is the greater of the cubic metres and the metric tonnes. The 40 light cartons (3.84 CBM, 0.56 tonne) bill 3.84 W/M. A dense crate of 1.2 CBM at 2.4 tonnes bills 2.4 W/M. A small heavy piece under both 1 CBM and 1 tonne often still bills 1.0 W/M because the consolidator set a minimum. Rounding to 0.01 or 0.1 W/M is also contractual. None of this is codified as a universal freight statute.",
      "The linehaul per W/M is rarely the landed cost. Origin and destination CFS, documentation, and delivery-order minimums are fixed money. On the illustrative 40-carton case, USD 95 per W/M is about USD 365 of ocean measure, and a USD 620 handling bundle (illustrative) is the larger number. That is why a 'cheap per CBM' quote loses to a 20ft box earlier than the cube alone suggests. Read the [ocean surcharge guide](/blog/ocean-freight-surcharges-decoded-gri-baf-caf-pss-thc-guide) for the destination codes that sit beside the W/M line.",
      "If the cargo is dense enough to flip to weight, say so on the packing list. A measure-rated booking that arrives as a weight shipment is an invoice dispute you will lose if the scale was right. Calculate both sides in the [CBM calculator](/free-tools/cbm-dim-weight-calculator) and store the result with the booking.",
    ],
    exhibits: chargeableWeightExhibits[cw.lcl],
  },
  {
    heading: cw.checklist,
    paragraphs: [
      "Five figures should exist before the driver arrives: outer length, width, and height after wrap; net weight; gross weight; total CBM; and the divisor on the quote, including UPS Daily versus Retail. Gross weight is a scale fact. Volumetric weight is a rating fact. Do not write the volumetric kilograms into the gross-weight box or the commercial invoice will disagree with the terminal scale. The [commercial invoice guide](/blog/commercial-invoice-packing-list-customs-hold-mistakes-guide) is the match test for those three documents.",
      "Measure the bulge. A laser dimensioner will. Photograph the unit with a tape and a pallet ID. Confirm whether the forwarder will palletize after collection, because a loose-carton calculation does not survive a late build-up. For lower-deck air, confirm the piece-height limit of the booked product before you stack to 2 metres.",
      "Generate the packing list in [the packing list tool](/free-tools/packing-list-generator) so net, gross, and CBM are on one PDF, then staple the calculator output to the file copy of the air waybill or house bill. The invoice audit in the next chapter is impossible if dispatch never wrote down what it thought the chargeable weight was.",
    ],
    exhibits: chargeableWeightExhibits[cw.checklist],
  },
  {
    heading: cw.dispute,
    paragraphs: [
      "A re-weigh or re-dim invoice is either a real change in the freight or a change in the rating rule. Separate them before you argue. Recompute from your dispatch sheet: actual weight, outer dimensions, divisor, and rounding. If your arithmetic matches the invoice, the pack was larger than the quote and the fix is the next shipment. If the invoice used 139 where the quote said 166, or ceiled twenty pieces when the quote was an aggregate, the dispute is the rule, not the tape.",
      "Ask for the dimensioner record: length, width, height, scale weight, date, and divisor. A surcharge line without dimensions is not yet evidence. File inside the window in the tariff. Seven to fifteen days is a common commercial window, not a statute. Attach the photos, the packing list, and the calculator output. Pay any undisputed portion if that is what releases the rest of the account.",
      "Four patterns explain most surprises: a Daily-versus-Retail or FedEx service-code divisor swap; per-piece ceilings you did not rate; a pallet added after the loose-carton booking; or an LCL minimum of 1.0 W/M that looks like a weight error. Name which one you are alleging. Then change the pack or the contract so the same gap does not repeat. The [CBM calculator](/free-tools/cbm-dim-weight-calculator) is the file copy, not only the quoting toy.",
    ],
    exhibits: chargeableWeightExhibits[cw.dispute],
  },
];

export const commercialInvoicePackingListCustomsHoldMistakesGuideFaqs: readonly BlogFaq[] = [
  {
    question: "What is the difference between a proforma invoice and a commercial invoice?",
    answer:
      "A proforma is a pre-shipment quotation used for deposits, approvals, or a letter of credit. A commercial invoice is the document customs uses for the goods as packed: final quantities, values, charges, and Incoterms. US formal entry looks to the commercial invoice under 19 CFR 141 Subpart F. A proforma left over from the quote is not a substitute.",
  },
  {
    question: "Do I need both a commercial invoice and a packing list?",
    answer:
      "For commercial ocean and air freight, plan on both. 19 CFR 141.86(e) requires the invoice to state, in adequate detail, what merchandise is in each package. 19 CFR 142.3 includes a packing list where appropriate among entry documents. Terminals, brokers, and receivers use the packing list for marks, net and gross weight, and dimensions. Small courier parcels sometimes fold a simple weight onto one form. Do not copy that habit onto a B2B ocean file.",
  },
  {
    question: "Is it true that 70 percent of customs holds come from vague descriptions?",
    answer:
      "No figure like that is used in this guide, because we do not have a public source for it. Vague descriptions, missing classification, an Incoterm without a named place, and weight mismatches are common reasons a file is queried. Treat them as a checklist, not as a percentage of CBP exams.",
  },
  {
    question: "What must a US commercial invoice contain?",
    answer:
      "19 CFR 141.86(a) requires the port of entry, the sale or shipment facts, a detailed description and package marks, quantities, the purchase price or a value if the goods were not sold, the currency, itemized charges including freight and insurance, rebates, country of origin, and assists not already in the price. The invoice must be in English or translated, must identify a responsible exporter employee, and must describe the contents of each package.",
  },
  {
    question: "Can I put a zero value on free samples or warranty replacements?",
    answer:
      "Do not. If the goods were sold, 19 CFR 141.86 wants the purchase price. If they were not sold, it wants a value: what the seller would receive in ordinary wholesale quantities. Declare that figure and note that it is for customs purposes, or that the line is a warranty replacement not for resale. A zero line gives duty, VAT, and trade statistics nothing to assess.",
  },
  {
    question: "Should freight and insurance appear on the commercial invoice?",
    answer:
      "Yes when they are part of the price you need customs to understand. 19 CFR 141.86(a)(8) requires charges such as freight, insurance, commission, and packing to be itemized. Under EXW or FOB the product price usually stands alone because the buyer pays freight outside the invoice. Under CFR, CIF, CPT, CIP, DAP, or DDP, show product, international freight, and insurance as separate amounts. US valuation often deducts international freight. EU valuation generally includes freight and insurance to the border. The split is what lets the broker do either job.",
  },
  {
    question: "How many HS or HTS digits should the invoice show?",
    answer:
      "The first six digits are the shared Harmonized System and are the practical minimum on an export commercial invoice. A US formal entry uses a 10-digit HTSUS code. The EU Combined Nomenclature is 8 digits, and TARIC adds further digits for measures. EU ICS2 security filings expect a commodity code, commonly at least six digits, plus a plain-language description. Digits without a noun still fail a human review.",
  },
  {
    question: "How should Incoterms be written on the invoice?",
    answer:
      "Three parts: the rule, the named place or port, and the version. 'FOB Ningbo, China, Incoterms 2020' is complete. 'FOB' alone, or 'CIF USA', is not. ICC named-place discipline is what customs and the forwarder both need. The same string should appear on the contract and in the commercial invoice generator.",
  },
  {
    question: "What if gross weight is below net weight, or the bill of lading does not match?",
    answer:
      "The file is wrong until one set of numbers wins. Gross weight includes packaging and cannot be below net. Package count, quantity, and gross weight should match across the commercial invoice, the packing list, and the bill of lading or air waybill. Do not copy volumetric (chargeable) kilograms into the gross-weight field. Chargeable weight is a rating construct. Gross weight is the scale.",
  },
  {
    question: "Does ZAFTYS store my invoice or packing list?",
    answer:
      "The commercial invoice generator and the packing list generator run in your browser. They do not require an account, and the PDF is built locally. Use 'Generate Matching Packing List' so the exporter, consignee, invoice number, and lines are copied instead of retyped. You still have to add carton marks, net and gross weights, and dimensions on the packing list.",
  },
  {
    question: "Does a customs query stop demurrage?",
    answer:
      "Not by itself. Carrier free time is a tariff clock. A vague invoice you can correct the same day is your delay. If the box is sitting while you rewrite a description, read the demurrage and free-time guide and tell the operations desk. Fix the document and the terminal clock in parallel.",
  },
];

export const commercialInvoicePackingListCustomsHoldMistakesGuideSections: readonly BlogSection[] = [
  {
    heading: ci.why,
    paragraphs: [
      "Most delayed entries that look like a 'customs problem' start as a writing problem. The duty rate may be obvious. The file still stops because the description says 'parts', the Incoterm is a bare 'CIF', or the packing list has 24 cartons and the bill of lading has 22. Selectivity systems and brokers compare text. They cannot classify a noun you did not supply.",
      "This guide does not claim that 70 percent of holds, or any other share, come from vague descriptions. That figure has no source we are willing to print. What we will say is operational: the gaps in 19 CFR 141.86 and a broken match across invoice, packing list, and transport document are the questions brokers actually send back. Treat the list as a checklist.",
      "The cost of a slow rewrite is not only the broker's hour. Free time at the terminal keeps running while the file is open. If you ship ocean freight, read the [demurrage and free-time guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide) before you treat a document query as a pause. Build the invoice in the [commercial invoice generator](/free-tools/commercial-invoice-generator) so the fields exist before the cutoff, not after the query.",
    ],
    exhibits: commercialInvoiceExhibits[ci.why],
  },
  {
    heading: ci.cfr,
    paragraphs: [
      "For cargo entering the United States, 19 CFR 141.86 is the content list. Paragraph (a) asks for the US port of entry, the sale or shipment facts (when, where, by whom, and to whom), a detailed description with the marks on the packages, quantities in weights and measures, the purchase price in the currency of the purchase, or a value if the goods were not purchased, the kind of currency, itemized charges including freight, insurance, commission, and packing, any rebate or drawback, the country of origin, and assists such as dies, molds, tools, and engineering that are not already in the price. Goods or services furnished in the United States are excluded from that assist item.",
      "Three shorter paragraphs cause as many rejects as the price line. Paragraph (d) requires English or an accurate English translation. Paragraph (e) requires the invoice to state in adequate detail what is in each package. Paragraph (j) requires the name of a responsible exporter employee who can explain the transaction. Paragraph (i) allows required information to sit on an attachment, which is how a packing list lawfully carries the per-package detail, if it is actually filed with the invoice.",
      "Subpart F, including 19 CFR 141.83, is why the commercial invoice shows up at entry in the ordinary case. The CBP publication Importing into the United States walks importers through the same expectation. The generator's field list is a practical subset of this regulation, not a replacement for reading it when the shipment is unusual (assists, related-party pricing, or a sale in transit under 141.86(c)).",
    ],
    subsections: [
      {
        heading: "Related-party prices and assists still belong on the face",
        paragraphs: [
          "A transfer price between related companies does not delete 141.86. Discounts must be set out under paragraph (g). Assists not in the invoice price must be disclosed under (a)(11). If the broker cannot see them, the entry value is a guess, and guesses become CF-28 style questions later.",
        ],
      },
    ],
    exhibits: commercialInvoiceExhibits[ci.cfr],
  },
  {
    heading: ci.threeDocs,
    paragraphs: [
      "A proforma invoice is a quotation. It is the right document for a deposit or for opening a letter of credit before the goods exist as a packed shipment. It is the wrong document at the border, because quantities, weights, and often the Incoterm were still assumptions. The commercial invoice is issued against what was packed and sold, or against the value rules if there was no sale.",
      "The packing list is the map of the packages: marks, what is in each carton, net weight, gross weight, and outer dimensions. 19 CFR 142.3 includes a packing list where appropriate in the entry set. Even where a particular entry type is thin, the terminal and the receiving warehouse still need the list. Ocean carriers and air forwarders will not reconstruct your carton plan from a commercial total.",
      "The transport document copies the packing list, not the proforma. Piece count and gross weight on the bill of lading or air waybill should be the packed figures. Generate the commercial invoice first, then the matching packing list, and only then release the shipper's letter of instructions. The [chargeable weight guide](/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas) explains why the CBM on that packing list is also a freight number, not only a customs number.",
    ],
    exhibits: commercialInvoiceExhibits[ci.threeDocs],
  },
  {
    heading: ci.hs,
    paragraphs: [
      "Classification depth depends on who is filing. The World Customs Organization Harmonized System shares the first six digits worldwide. That is the practical minimum on an export commercial invoice and the figure security filings such as EU ICS2 commonly expect, together with a description a person can read. A US formal entry is a 10-digit HTSUS code. The European Combined Nomenclature is 8 digits, and TARIC extends it where a measure requires more. Putting only six digits on a US entry is the broker's problem only until the broker asks you what the goods are.",
      "The description and the digits do different work. 19 CFR 141.86(a)(3) wants the name the trade uses, the grade or quality, and the package marks. 'Parts', 'samples', 'gifts', and an internal model code fail that test. A usable line names the object, the material, and the function: a cast-iron hydraulic pump housing for a stated machine, or a 48 V lithium-ion pack for e-bikes. The code proposes a heading. The sentence lets an officer test the heading.",
      "Do not invent a statistical share of holds to justify the habit. The habit is justified because a heading cannot be checked against a blank noun, and because a security filing can reject the data set before the vessel sails. If you are unsure of the destination digits, put the six-digit HS on the invoice and send the broker the spec sheet the same day, not after the exam notice.",
    ],
    exhibits: commercialInvoiceExhibits[ci.hs],
  },
  {
    heading: ci.incoterms,
    paragraphs: [
      "Customs value depends on what the price includes. EXW and FOB prices are usually product only, with freight paid outside the invoice. CFR and CPT include international freight. CIF and CIP include freight and insurance. DAP and DDP push more of the move into the seller's price, and DDP also pushes duty. If those amounts are buried in one number, the broker cannot deduct freight for a US entry or confirm that freight is in an EU customs value. 19 CFR 141.86(a)(8) already requires the charges to be itemized by name and amount.",
      "The Incoterms phrase itself has three parts, from ICC practice: the three-letter rule, the named place or port, and the version. 'FOB Ningbo, China, Incoterms 2020' can be valued. 'CIF USA' cannot, because a country is not a port. 'DAP' without a street address hides the delivery point and the risk point. The full comparison of who pays and when risk moves is in the [Incoterms 2020 guide](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide).",
      "Print the phrase and the split in the [commercial invoice generator](/free-tools/commercial-invoice-generator). An illustrative CIF stack (product 8,200, freight 1,500, insurance 300) is there to show why three lines matter. It is not a freight rate. If you ship CIF or CIP, the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) should use the same split, or the duty estimate will not match the entry.",
    ],
    exhibits: commercialInvoiceExhibits[ci.incoterms],
  },
  {
    heading: ci.weights,
    paragraphs: [
      "Package count, quantity, and gross weight are the three fields a terminal can check without a tariff book. They must match on the commercial invoice, the packing list, and the bill of lading or air waybill. Net weight is the product without packaging. Gross weight is net plus packaging, pallets, and dunnage. Gross below net is not a rounding difference. It is an error, and it tells the examiner the rest of the file may be wrong too.",
      "Chargeable weight does not belong in the gross-weight box. A 560 kg shipment that rates at 768 kg on a 5,000 divisor still has a gross weight of 560 kg plus any pallet tare you added. Writing 768 kg as gross creates a false conflict with the weighbridge. Keep volumetric weight in the freight quote and in the [CBM calculator](/free-tools/cbm-dim-weight-calculator). Keep gross weight on the customs documents.",
      "Dimensions on the packing list should be the outer handling unit, after wrap, because that is the cube the carrier will re-measure. If you palletize, the [pallet fit guide](/blog/eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit) is the container plan, and the tare of those decks belongs in gross weight and in the VGM. The matching packing-list handoff exists so these totals are typed once.",
    ],
    exhibits: commercialInvoiceExhibits[ci.weights],
  },
  {
    heading: ci.origin,
    paragraphs: [
      "Country of origin on 141.86(a)(10) is the origin of the merchandise, not the port it sailed from. A transshipment through a third country does not rewrite it. Trade-remedy and marking questions start from that line. If lines have different origins, say so per line. A header that says 'China' on a mixed invoice is how the wrong duty gets filed.",
      "Assists are the tools of production you did not put in the price: dies, molds, tooling, and engineering, when they were not furnished in the United States (the regulation excludes US-furnished goods and services from this disclosure). Discounts are not a private side letter. Paragraph (g) requires every discount from list or base price that has been or may be allowed. Related-party prices do not get a quieter rule.",
      "Samples and warranty parts need a value under (a)(5) or (a)(6). Use the ordinary wholesale price, in the currency of that trade, and state that the goods are not sold, or that the value is declared for customs only. 'No commercial value' as a price of zero is the phrase that gets the invoice returned. The packing list for that sample still needs pieces, marks, and weights.",
    ],
    exhibits: commercialInvoiceExhibits[ci.origin],
  },
  {
    heading: ci.triggers,
    paragraphs: [
      "Eight gaps produce questions often enough to deserve a fixed review order. They are not a ranked study and they are not a percent of exams. The order below is the order a desk should use, because each later check assumes the earlier fact is stable: description, classification, Incoterms and named place, freight and insurance split, weight match across documents, gross at least net, origin, and a non-zero value on non-sales.",
      "Vague descriptions and short classification travel together. A 6-digit code with the word 'parts' still fails 141.86(a)(3). A beautiful description with no code fails the broker's entry. Bare Incoterms and a single rolled-up total travel together too: the broker cannot see the customs value. Weight mismatches travel with a late packing list that was typed from the proforma.",
      "Run the eight against the PDF, not against memory. Then send the set. If any line fails, fix it before the carrier data deadline. A correction after the security filing is a second process, and on an ocean move it can be a demurrage process. The [Incoterms guide](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide) is the reference for the named-place line. The [chargeable weight guide](/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas) is the reference for not confusing gross weight with DIM weight.",
    ],
    exhibits: commercialInvoiceExhibits[ci.triggers],
  },
  {
    heading: ci.handoff,
    paragraphs: [
      "Retyping the consignee is how the invoice and the packing list diverge by one character, and how the carton count changes by one. The commercial invoice generator can hand the exporter, the consignee, the invoice number, and the lines to the packing list generator in the browser. Finish the commercial facts first: parties, Incoterms and named place, currency, descriptions, quantities, and separated charges.",
      "The packing list then adds what the invoice does not own: carton marks, the contents map 141.86(e) requires, net and gross by package, and outer dimensions. Export both PDFs and read the totals aloud. Package count and gross weight must be identical. There is no account upload of the trade data in these tools. The PDF is produced locally. You are still responsible for the truth of the figures.",
      "Use [the commercial invoice generator](/free-tools/commercial-invoice-generator) and [the packing list generator](/free-tools/packing-list-generator) as a pair. If the freight is also a cube problem, the CBM on the packing list should be the same CBM you rated in the chargeable-weight calculator. One manifest, three uses: customs, the carrier, and your own invoice audit.",
    ],
    exhibits: commercialInvoiceExhibits[ci.handoff],
  },
  {
    heading: ci.audit,
    paragraphs: [
      "The pre-submission check is short because it is the same list every time. Every line has a noun and a material, not 'parts' or 'goods'. Every line has at least six HS digits and a country of origin, with the destination's longer code in the broker instruction if it is not on the face. The Incoterms line has a rule, a named place, and 'Incoterms 2020'. Freight and insurance are visible when the rule includes them.",
      "Totals match. Packages, quantities, and gross weight are the same on the invoice, the packing list, and the draft bill of lading or air waybill. Gross is at least net on every row. Samples are not zero. For a US-bound invoice, a named employee sits on the document under 141.86(j), and the text is in English or has a translation under (d).",
      "Identifiers support the header. They do not replace it. A US importer number, an EU EORI, or an Indian IEC belongs on the file when that lane uses it. A shared inbox is not the responsible employee. Sixty seconds on this list is cheaper than a query that arrives after the box is available and free time has started.",
    ],
    exhibits: commercialInvoiceExhibits[ci.audit],
  },
  {
    heading: ci.entry,
    paragraphs: [
      "The broker does not 'send your PDF to customs' as the entry. On a US formal entry the broker builds an entry summary: 10-digit HTSUS, value adjustments, origin, and the charges you itemized. 19 CFR 141.83 is why the commercial invoice is in that set. 19 CFR 142.3 is why the packing list is there when it is appropriate. CBP may release, examine, or ask for a better description or a proof of value. The per-package detail in 141.86(e) is what tells an officer which carton to open.",
      "If the required detail is on an attachment, 141.86(i) allows that, provided the attachment is part of the invoice filing. A spreadsheet that remains in the shipper's mailbox is not an attachment. Number multi-invoice entries as 141.86(h) describes when you are filing paper or the non-electronic case. Electronic invoice data under part 143 has its own path. Ask the broker which path this entry uses instead of assuming the PDF is the legal original in every system.",
      "Other jurisdictions are not copies of Title 19, but they ask the same practical questions: what is it, what did it cost, where was it made, and do the packages match. EU ICS2 adds a security-filing deadline before arrival. Build the commercial set once, to the strictest document in the lane, and you will not maintain two truths. The [Incoterms matrix](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide) tells you which charges must be visible for the value base.",
    ],
    exhibits: commercialInvoiceExhibits[ci.entry],
  },
  {
    heading: ci.hold,
    paragraphs: [
      "When a hold or a query is already open, answer the question that was asked. A description query wants a spec sheet, a photo, and a material line that matches the goods already described, not a new marketing name. A value query wants the purchase order, the contract, and the proof of payment. A second invoice with a different price and no explanation makes the file worse. Origin questions want the certificate or the manufacturer statement you already had, not a document created to improve the story.",
      "Weight mismatches need a choice. Say which document was wrong, attach the weighbridge ticket, and correct the packing list. If the bill of lading gross weight must change, the carrier is part of the correction. Silent edits to only one of the three documents recreate the mismatch. Do not rewrite unrelated lines while you are there. Consistency with the entry already filed matters more than a prettier PDF.",
      "Tell operations the same day if the box is in demurrage or heading toward it. A government exam or a broker query does not, by itself, stop the carrier's clock. The evidence and the timeline are in the [free-time dispute guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide). Rebuild the corrected set in the [invoice](/free-tools/commercial-invoice-generator) and [packing list](/free-tools/packing-list-generator) tools so the resubmission still has one invoice number.",
    ],
    exhibits: commercialInvoiceExhibits[ci.hold],
  },
];

export const demurrageVsDetentionVsPerDiemFreeTimeDisputeGuideFaqs: readonly BlogFaq[] = [
  {
    question: "What is the difference between demurrage and detention?",
    answer:
      "Demurrage is the charge for a full container that stays inside the terminal or rail ramp after free time. Detention is the charge for keeping the carrier's equipment outside the terminal after free time, until the empty (or the full export box) is returned. Per diem is often a synonym for detention. Some tariffs use per diem for both clocks. The contract definition controls, not this sentence.",
  },
  {
    question: "Does the FMC require 4 or 5 free days on dry containers?",
    answer:
      "No. The Federal Maritime Commission does not set a universal free-time length. Four to seven dry days, and a shorter reefer band around two to four days, are typical tariff patterns. What US rules do fix is the invoice: 46 CFR 541.6 lists minimum contents, 541.5 removes the duty to pay if required information is missing, and 541.7 requires issuance within 30 calendar days of the last charge date.",
  },
  {
    question: "Are weekends counted in free time?",
    answer:
      "Read the tariff. A common pattern is that free time runs in working days, excluding weekends and listed port holidays, and that once the last free day has passed the charge runs on calendar days, including Saturdays, Sundays, and holidays. That pattern is not an FMC day-count rule, and rail ramps often use a different table from the marine terminal.",
  },
  {
    question: "Can I be charged demurrage and port storage on the same day?",
    answer:
      "Yes, when they are different invoices. Carrier demurrage prices the line's container inside the terminal. Terminal storage prices the yard slot and is billed by the terminal operator. Some ports collect a combined wharf charge. Others send both bills. Paying one does not automatically satisfy the other.",
  },
  {
    question: "What must a US demurrage or detention invoice contain?",
    answer:
      "46 CFR 541.6 requires identity (bill of lading, container, import port of discharge, and why you are the liable party), timing (invoice date and due date, free-time allowance and start and end, import availability date or export earliest return date, and the dates charged), rate (total, the tariff or contract rule, and the daily rates), a dispute path (contact, a public URL or QR, and timeframes), and certifications that the charges are consistent with FMC rules including 46 CFR 545.5 and that the billing party's performance did not cause the charge.",
  },
  {
    question: "What happens if the invoice is late or missing a required field?",
    answer:
      "Under 46 CFR 541.5, failure to include any required minimum information eliminates the billed party's obligation to pay the charge. Under 46 CFR 541.7(a), if the billing party does not issue the invoice within 30 calendar days from the date the charge was last incurred, the billed party need not pay. An NVOCC has a different clock: 30 calendar days from the date of the invoice it received (541.7(b)).",
  },
  {
    question: "Does a customs exam stop demurrage?",
    answer:
      "Usually the line's tariff keeps the clock running during a government hold, because the hold is not the carrier's equipment choice. You can still dispute days when the terminal did not make the container available for exam, or did not release it after customs clearance. Keep the availability notice. A vague commercial invoice that you can fix the same day is your delay, not a clock stop. See the commercial invoice guide for the document side.",
  },
  {
    question: "How do I dispute detention when the terminal will not take the empty?",
    answer:
      "Save a screenshot of the appointment portal or the carrier's empty-return notice for each day, with the date visible, plus the out-gate and attempted return records. Send them to the contact printed on the invoice. On FMC-regulated invoices, test the facts against the 541.6(e) certification that the billing party's performance did not cause the charge, and against the incentive principle in 46 CFR 545.5. A closed gate you can prove is a different argument from a truck that simply did not move.",
  },
  {
    question: "How much free time should importers try to negotiate?",
    answer:
      "On congested gateways, a commercial target is often 5 to 7 days of dry demurrage and 5 to 7 days of detention, or 10 to 14 days combined from availability to empty return. Those are negotiation ranges, not entitlements. If the days, the clock start, and the equipment type (dry versus reefer) are not on the booking confirmation or the service contract, you do not have them.",
  },
  {
    question: "Does CIF include destination demurrage?",
    answer:
      "No. Under CIF the seller pays ocean freight and minimum insurance to the named destination port. Risk transferred on board at origin. Destination terminal charges, free time, import clearance, and delivery sit with the buyer unless the sales contract adds them. Read the Incoterms 2020 guide before you treat a CIF price as a delivered price.",
  },
  {
    question: "Where should free-time risk sit in a freight comparison?",
    answer:
      "Next to the ocean rate, not in a footnote. A low rate with 4 days of free time and a stepped demurrage tariff can cost more than a higher rate with a written 12-day combined grant. Put a pessimistic dwell case into the landed-cost calculator. LCL cargo in a CFS is a different clock from FCL free time.",
  },
];

export const demurrageVsDetentionVsPerDiemFreeTimeDisputeGuideSections: readonly BlogSection[] = [
  {
    heading: dd.clocks,
    paragraphs: [
      "Demurrage, detention, and per diem are not three words for one fee. They are clocks that start and stop in different places, and storage can be a fourth invoice from the terminal. Demurrage, in the usual ocean sense, is the line's charge when a full container remains inside the terminal or rail ramp after free time. Detention is the line's charge when you keep the carrier's equipment outside after free time. Per diem is frequently the detention charge under another name. Some tariffs use per diem for both the inside and the outside clock. If the contract defines the word, the contract wins.",
      "The Federal Maritime Commission's billing rule speaks of 'demurrage or detention', and it includes per diem in that billing world. It does not pick a single dictionary for every carrier on earth. Outside the United States the same three words appear in tariffs that Part 541 does not govern. Use the US rule when the invoice is the kind Part 541 covers. Use the tariff everywhere, including the United States, for the number of free days.",
      "Before you dispute a dollar, name the clock. Inside, outside, or yard space. Then read the [ocean surcharge guide](/blog/ocean-freight-surcharges-decoded-gri-baf-caf-pss-thc-guide) so terminal handling is not mistaken for demurrage, and the [Incoterms guide](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide) so a CIF shipment is not treated as if the seller still owned destination dwell.",
    ],
    exhibits: demurrageDetentionExhibits[dd.clocks],
  },
  {
    heading: dd.demurrage,
    paragraphs: [
      "Import demurrage starts from availability, not from a photograph of the ship at the quay. 46 CFR 541.6(b)(6) requires the container availability date on a US import invoice because that date is the fact the days are counted from. If the line's system said 'available' while the box was still on the vessel or not grounded, the timing block of the invoice is the first dispute, not the daily rate.",
      "A common dry pattern is several free days, often talked about as four or five, after which a daily rate applies and often steps up. This chapter's timeline uses five free days as an illustration. It is not the text of Part 541. The FMC final rule left free-time length to carriers, terminals, and contracts. Reefer free time is typically shorter because the terminal is supplying power. Your service contract can say something more generous. The tariff in the absence of that contract will not.",
      "Demurrage on that inside clock ends when the full container gates out. That same gate event may start detention if outside free time is a separate grant. Combined free time, if you negotiated it, is one clock from availability to empty return and should say so in the booking. Model a late out-gate in the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) before you call a short free-time offer a discount.",
    ],
    exhibits: demurrageDetentionExhibits[dd.demurrage],
  },
  {
    heading: dd.detention,
    paragraphs: [
      "Detention prices the equipment, not the yard slot. Once the full import container is outside, you are using the line's box and chassis arrangement until the empty is back at the agreed depot. The free days on that outside clock are again a tariff or contract number. Returning the empty on the last free day ends the charge. Missing the depot's receiving window does not.",
      "Exports mirror the logic. You pick up an empty, load it, and must return the full box by the earliest return date plus the allowed free time. 46 CFR 541.6(b)(7) requires that earliest return date on export invoices. If the invoice does not show it, you cannot audit the export detention days, and 541.5 treats a missing required element as the end of the obligation to pay.",
      "Per diem enters the conversation here. If your contract says per diem and means this outside clock, use that word in the dispute so the line can find the rule. If the same word is printed on an inside-terminal invoice, ask which rule number applies before you pay. The [commercial invoice and packing list guide](/blog/commercial-invoice-packing-list-customs-hold-mistakes-guide) matters on the export side because a document error that delays the receiving gate is still your dwell unless the line caused it.",
    ],
    exhibits: demurrageDetentionExhibits[dd.detention],
  },
  {
    heading: dd.freetime,
    paragraphs: [
      "Say 'typical' when you brief a free-time number. Dry import demurrage is often published around four to seven days. Reefer demurrage is often around two to four days. Importers on congested gateways often try to negotiate ten to fourteen days combined, or about seven and seven if the clocks stay split. Those bands are market patterns from Los Angeles and Long Beach, New York and New Jersey, Rotterdam, Felixstowe, Nhava Sheva, and ports like them. They are not 46 CFR text.",
      "The Federal Register preamble to the February 2024 billing rule is explicit that the Commission was regulating invoices, not installing one worldwide free-time table. Citing 'FMC free time of five days' in a claim or a customer email is a factual error. Cite the FMC for 541.5, 541.6, 541.7, and the incentive principle in 545.5. Cite the booking confirmation for the days.",
      "Until the days are written down, use a range in the [landed-cost model](/free-tools/landed-cost-lcl-fcl-calculator). A dwell of eight days against five free days is three chargeable days. The same dwell against a twelve-day combined grant is zero. That spread is why the ocean rate and the free-time grant have to be compared together. The [LCL versus FCL guide](/blog/lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide) covers the different clock that applies when the cargo is in a warehouse consol rather than on a full container.",
    ],
    exhibits: demurrageDetentionExhibits[dd.freetime],
  },
  {
    heading: dd.storage,
    paragraphs: [
      "Carrier demurrage and terminal storage can both be true on the same calendar day. The line charges for the use of its container inside the terminal after free time. The marine terminal charges for the ground slot under its own schedule. In some US terminals the wharf demurrage you pay at the gate is a combined terminal charge. In others the line's demurrage invoice arrives separately from the terminal's storage invoice. Paying the terminal does not, by itself, close the line's invoice.",
      "The practical test is the letterhead and the rule cited. A 541.6 invoice from the ocean carrier should identify the bill of lading, the container, and the demurrage or detention rule. A terminal invoice cites the terminal schedule. If you only budgeted one of them, the landed cost is short. The [surcharge glossary](/blog/ocean-freight-surcharges-decoded-gri-baf-caf-pss-thc-guide) separates terminal handling, which is often a freight-invoice line, from storage, which is a dwell line.",
      "An illustrative split (carrier demurrage 600, terminal storage 250, later detention 400) is there to show three buckets, not to quote a port. Replace it with the two PDFs you actually received before you approve payment. Then check whether the days overlap or whether one of them is a duplicate description of the same charge.",
    ],
    exhibits: demurrageDetentionExhibits[dd.storage],
  },
  {
    heading: dd.invoice,
    paragraphs: [
      "46 CFR 541.6 is a minimum-content rule, and it is specific. The invoice must show the bill of lading numbers, the container numbers, the port of discharge on an import, and the basis on which the billed party is the party in interest. It must show the invoice date, the due date, the allowed free time in days, the start and end of free time, the availability date on an import, the earliest return date on an export, and the specific dates charged. It must show the total, the tariff or service-contract rule that sets the daily rate, and the rates themselves.",
      "The dispute block is not optional politeness. The invoice needs a contact for mitigation, refund, or waiver; a public URL, QR code, or similar pointer to what evidence the line expects; and the timeframes in which you must ask and in which the line will resolve the request. The certification block must state that the charges are consistent with FMC demurrage and detention rules, including 46 CFR 545.5, and that the billing party's own performance did not cause or contribute to the charges.",
      "46 CFR 541.5 then says the consequence in one sentence: failure to include any of the required minimum information eliminates any obligation of the billed party to pay the applicable charge. A missing free-time start, or a missing rule number, is the dispute. You do not need to prove the rate was commercially unfair to raise 541.5. You need to point at the missing element. The section text is on the eCFR link in the sources.",
    ],
    exhibits: demurrageDetentionExhibits[dd.invoice],
  },
  {
    heading: dd.thirty,
    paragraphs: [
      "46 CFR 541.7(a) requires the billing party to issue the demurrage or detention invoice within 30 calendar days from the date the charge was last incurred. If it does not, the billed party is not required to pay. Count calendar days, including weekends. Use the last date in the list of charged dates, not the day you opened the PDF, as the start of that count, and use the invoice date on the face as issuance.",
      "NVOCCs are both customers and carriers. Under 541.7(b), an NVOCC must issue its own invoice within 30 calendar days from the issuance date of the invoice it received, not from the underlying last charge date. If that second invoice is late, its customer need not pay. Under 541.7(c), when the NVOCC tells its upstream billing party that the NVOCC's customer has disputed the charge, the upstream party must allow an additional 30 calendar days. Under 541.7(d), billing the wrong person does not reset the original 30 days: a corrected invoice to the right party still has to be issued within 30 days of the last charge date.",
      "A late invoice and an expensive invoice are different arguments. 541.7 is the late-issuance rule. A timely, complete invoice that you think is too high is a tariff, availability, or 545.5 argument. Do not cite 541.7 for a bill that was issued on day 10 and is merely painful. The preamble in the Federal Register notice of 26 February 2024 (2024-02926) is the narrative version of the same clock.",
    ],
    subsections: [
      {
        heading: "What to write when the invoice is late",
        paragraphs: [
          "State the last date charged, the invoice date, the count of calendar days, and that 46 CFR 541.7 removes the obligation to pay. If you are an NVOCC's customer, ask for the date of the upstream invoice and apply 541.7(b) to that date. Attach the invoice. Do not argue the daily rate in the same paragraph, or the lateness point gets lost.",
        ],
      },
    ],
    exhibits: demurrageDetentionExhibits[dd.thirty],
  },
  {
    heading: dd.weekends,
    paragraphs: [
      "Free time and chargeable time often follow different calendars inside the same tariff. During the free period, many lines skip weekends and published port holidays. After the last free day, the same tariffs charge every calendar day. The holiday rule you relied on while the box was still free does not automatically survive into demurrage. Rail ramps frequently publish a different free-time table from the marine terminal on the same bill of lading.",
      "None of that calendar design is an FMC mandate. Part 541 requires the invoice to state the allowed free time and the start and end dates. It does not require those dates to skip Saturdays. If your dispute assumes a working-day clock, quote the rule number required by 541.6(c). If the rule says calendar days from day one, the weekend screenshot will not help.",
      "Combined free-time deals need the same clarity. 'Twelve days' without 'calendar or working' and without 'from availability until empty return' is not an operable grant. Write it into the recap before peak season, then store the recap with the bill of lading. When you model the [landed cost](/free-tools/landed-cost-lcl-fcl-calculator), use the harsher reading unless the contract text is in the file.",
    ],
    exhibits: demurrageDetentionExhibits[dd.weekends],
  },
  {
    heading: dd.exams,
    paragraphs: [
      "A customs exam feels like a pause. On most line tariffs it is not. The clock keeps running because the government hold is not treated as carrier fault. What you can dispute is a terminal failure: the box was not made available at the exam site, or it was not available after customs released it. Those are availability facts, and availability is a field the US invoice must already show. Keep the line's availability message and any 'not grounded' or hold status with a timestamp.",
      "Empty-return refusals are the detention version of the same problem. If the appointment board says no empties, or the depot notice says returns are closed, screenshot each day with the date visible. 46 CFR 541.6(e)(2) is the certification that the billing party's performance did not cause the charge. 46 CFR 545.5 is the incentive principle the certification points at: demurrage and detention practices are supposed to promote freight fluidity. A charge for a day when the line offered no return is the fact pattern that principle is about. A day when appointments existed and the truck was not sent is not.",
      "Document problems sit on your side of the line unless you can show the terminal could not work the box. Fix the commercial invoice the day the broker asks. The [invoice mistake guide](/blog/commercial-invoice-packing-list-customs-hold-mistakes-guide) is the content checklist. Parallel-path the terminal. Do not wait for a perfect PDF while last free day passes.",
    ],
    exhibits: demurrageDetentionExhibits[dd.exams],
  },
  {
    heading: dd.dispute,
    paragraphs: [
      "Build the dispute so it maps to the invoice rule, one paragraph at a time. Identity under 541.6(a): wrong container, wrong bill of lading, or no statement of why you are the liable party. Timing under (b): free-time start or end missing, availability missing on an import, earliest return missing on an export, or the charged dates do not match the gate tickets. Rate under (c): no total, no rule number, or no daily rate. Dispute path under (d): no contact, no public instructions, no timeframe. Certification under (e): the 545.5 statement and the 'we did not cause this' statement, tested against your evidence. Then 541.5 if any required element is absent, and 541.7 if issuance was outside 30 calendar days.",
      "Pay the undisputed days when that is what gets the cargo or the equipment released, and say in writing that the payment is not a waiver of the contested days. One email per invoice, to the contact printed on the invoice, with the screenshots and gate tickets attached. Use the timeframe the invoice itself states under 541.6(d)(3). A request sent to a general customer-service inbox after that window is a weak request even when the facts are strong.",
      "Escalation differs by trade. On shipments covered by the FMC rule, a charge complaint is the formal path when a valid objection is ignored. It is not a slogan to attach to a foreign-port invoice that Part 541 does not cover. For those invoices, use the contract and the local port practice, and still collect the same evidence. Put any exposure you could not remove into the next [landed-cost](/free-tools/landed-cost-lcl-fcl-calculator) comparison so the lane price includes dwell.",
    ],
    exhibits: demurrageDetentionExhibits[dd.dispute],
  },
  {
    heading: dd.negotiate,
    paragraphs: [
      "Free time is negotiated before the box exists, or it is whatever the tariff says. On a congested import, ask for a dry demurrage grant in a 5 to 7 day band and a detention grant in a similar band, or a combined 10 to 14 days from availability to empty return. Ask separately for reefer. A dry concession does not move a powered box. These are asks, not rights. The line's answer belongs on the booking confirmation or the service contract.",
      "The sentence that works names the equipment, the number, the calendar, and the start and stop events. 'Seven working days of demurrage from availability, then five working days of detention until empty return, dry containers only' can be operated. 'Extra free time as usual' cannot. If you book through an NVOCC, the free time you were promised has to exist in the NVOCC's contract with you, not only in a conversation with the underlying line.",
      "Tie the ask to money you can show. A [landed-cost](/free-tools/landed-cost-lcl-fcl-calculator) case with three extra dwell days at the tariff step is a better negotiation exhibit than a complaint about last quarter's invoice. Under CIF you are still the party who needs the grant. The seller's freight payment did not buy it. See the [Incoterms comparison](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide).",
    ],
    exhibits: demurrageDetentionExhibits[dd.negotiate],
  },
  {
    heading: dd.model,
    paragraphs: [
      "A short illustration shows why the ocean rate is not the dwell rate. Assume, as pedagogy only, five free days and then USD 150 per day, stepping to USD 250 after three chargeable days. Four days of dwell costs nothing in demurrage. Eight days costs USD 450. Twelve days costs USD 1,550 on that step. Storage and detention are extra. Your tariff will not match these dollars. The shape will: the last days are the expensive ones, and they are invisible in a freight-only comparison.",
      "Enter the real ocean rate, the destination fixed fees (terminal handling, documentation, delivery order), and a pessimistic dwell into the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator). Compare LCL and FCL with the right clock on each. A consol box in a CFS does not inherit the FCL free-time grant. If you are comparing Incoterms, remember that CIF still leaves this burn with the buyer.",
      "Keep the model next to the booking recap. When free time is later disputed, the same file should contain the availability notice, the gate tickets, and the invoice tested against 541.6. The calculator does not know the FMC rule. You type the days you actually contracted. That is the point of labeling every free-time number in this guide as typical until the contract says otherwise.",
    ],
    exhibits: demurrageDetentionExhibits[dd.model],
  },
];

export const eurEpalVsGma48x40VsIsoPalletDimensionsContainerFitFaqs: readonly BlogFaq[] = [
  {
    question: "What are the exact EPAL Euro pallet dimensions?",
    answer:
      "EPAL 1 is 800 mm x 1,200 mm x 144 mm. Trade shorthand of 1,200 x 800 mm is the same deck with the axes swapped. Tare is about 25 kg when the timber is dry, and it can sit higher if the wood is wet. The EPAL safe working load is 1,500 kg. On a solid, even surface the datasheet allows a stacked laden load of 5,500 kg on the bottom pallet. Open-beam racking is not that surface.",
  },
  {
    question: "How many EUR or EPAL pallets fit in a 20ft or 40ft container?",
    answer:
      "Plan ranges, not a single integer. A 20ft dry box is often 9 to 11 EPAL pallets on one floor. A 40ft dry box is often 23 to 25. A 40ft high cube has the same floor count. It adds height, not slots. Straight versus pinwheel stow, carton overhang, and the door gap move the count by one or two. Verify the equipment sheet. Use the container and pallet calculator, then keep the range on the booking.",
  },
  {
    question: "How many US GMA 48 x 40 pallets fit in a 40ft container or a 53ft dry van?",
    answer:
      "A 40ft ocean container is often planned at 20 to 21 GMA pallets on one floor, with 21 only when the pinwheel and the door gap both work and the cartons do not overhang. A 53ft US dry van is often 26 to 30, depending on orientation and axle limits. High-cube double stacking, up toward 40 GMA pallets, is a height and payload question, not an automatic doubling.",
  },
  {
    question: "Can I ship EUR pallets into a US grocery or Amazon FBA door?",
    answer:
      "Usually no. Those doors specify the 48 x 40 inch wooden pallet. An 800 x 1,200 mm deck is a refusal or a paid re-pallet, plus the time that adds to detention. Illustrative cross-dock talk of roughly USD 30 to 50 per pallet is a prompt to budget, not a quote. Confirm the live receiving sheet for the building.",
  },
  {
    question: "What is the difference between a EUR pallet and an EPAL pallet?",
    answer:
      "The nominal deck is the same 800 x 1,200 x 144 mm rectangle, with a 1,500 kg working load in the EPAL specification. EPAL is the licensing and inspection system that stamps EPAL on the blocks. A EUR or UIC-style mark is the other pool mark you will see in European exchanges. An unmarked board cut to 'euro size' is only a dimension. It is not exchangeable and it is not automatically ISPM 15 compliant.",
  },
  {
    question: "Does ISPM 15 apply, and does EPAL already include it?",
    answer:
      "Wood packaging in international trade needs an approved treatment and the permanent ISPM 15 mark. New EPAL pallets have been heat treated since 1 January 2010, and methyl bromide is not an EPAL treatment. You still read the stamp on the pallet you are shipping. Repairs, mixed blocks, and one-way decks from outside the pool are a different object. CBP enforces the mark on wood entering the United States. Plastic pallets are outside ISPM 15 and still need a load rating.",
  },
  {
    question: "What is an ISO pallet?",
    answer:
      "ISO 6780 is a family of sizes, not one deck. 1,200 x 1,000 mm and 1,100 x 1,100 mm are common regional members of that conversation. 1,100 x 1,100 mm is frequent in Japan and Korea. Do not write 'ISO pallet' on a booking without the millimetres. The ANSI MH1 family, separately, is where the US 48 x 40 inch grocery size sits.",
  },
  {
    question: "How much weight does the pallet add?",
    answer:
      "Plan about 25 kg for a dry EPAL 1, about 18 to 25 kg for a wooden GMA stringer pallet, and about 6 to 10 kg for a nestable plastic export pallet. Twenty EPAL decks are about 500 kg of tare, which belongs in gross weight and in the VGM. Weigh the actual wood. Do not copy 25 kg into a legal weight from memory if the timber is wet.",
  },
  {
    question: "When should I floor-load instead of using pallets?",
    answer:
      "When the receiver will unload by hand or by a method other than forks, and the cube or the tare is worth more than the extra door time. A wooden deck is lost cube and lost payload. Floor loading can recover on the order of 15 to 20 percent of usable cube on carton freight that stacks to the door, which is a planning band, not a guarantee. The destination then spends hours instead of minutes, and chassis time and lumper fees (an illustrative few hundred dollars) can erase the ocean saving.",
  },
  {
    question: "How tall can a pallet be if I want to double-stack?",
    answer:
      "Use the door opening, not the internal ceiling. A typical 40ft standard door is near 2,280 mm, which plans at about 1,120 mm of laden height per pallet including the deck. A typical high-cube door near 2,580 mm plans closer to 1,270 mm. Actual doors vary by manufacturer. Confirm the box. The cargo also has to bear the stack, and the payload still applies. High cube does not add floor slots.",
  },
  {
    question: "Which tool checks the fit?",
    answer:
      "The container and pallet calculator at /tools/container-pallet-load-calculator. Run straight and pinwheel, keep the range, then check door height and payload against the container dimensions guide. If any of the freight is air, courier, or LCL, the pallet tare and the outer height also belong in the CBM and DIM calculator.",
  },
];

export const eurEpalVsGma48x40VsIsoPalletDimensionsContainerFitSections: readonly BlogSection[] = [
  {
    heading: pf.footprints,
    paragraphs: [
      "Three decks dominate English-language shipping questions, and they do not share a plan. EPAL 1 is 800 x 1,200 mm. The US grocery pallet is 48 x 40 inches, about 1,219 x 1,016 mm. A third group, often mislabeled as 'the ISO pallet', is really several regional sizes, especially 1,200 x 1,000 mm and 1,100 x 1,100 mm. Deck area already differs: an EPAL is 0.96 square metres, a GMA is about 1.24, a 1,200 x 1,000 is 1.20. The container and the rack care about the rectangle, not the nickname.",
      "The destination writes the rule. European pool exchange and EUR racking expect the 800 mm side. US grocery and many marketplace doors expect 48 x 40 inches and a wooden, four-way pallet. A factory that always builds EPAL will create a cross-dock in New Jersey. A factory that always builds GMA will create a racking problem in a European DC. Pick the deck from the receiving sheet, then design the carton, not the other way around.",
      "This guide gives ranges and sources. EPAL figures come from the EPAL datasheet. The 48 x 40 inch size is a dominant entry in the ANSI MH1 family, not a law that every US shipment must use that deck. Container counts depend on stow. Check them in the [container and pallet calculator](/free-tools/container-pallet-load-calculator) and against the [container dimensions guide](/blog/shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide).",
    ],
    exhibits: palletFitExhibits[pf.footprints],
  },
  {
    heading: pf.epal,
    paragraphs: [
      "EPAL prints the Euro pallet as 800 mm x 1,200 mm x 144 mm. The height is the deck, not the laden cargo. Saying 1,200 x 800 mm is the same footprint. Tare is about 25 kg. Treat that as a dry planning figure. Wet timber moves it, sometimes toward 30 kg, and the scale is what belongs on the packing list and the VGM. The safe working load in the EPAL specification is 1,500 kg when the pallet is used as specified.",
      "Stacking has a second number that is easy to abuse. The datasheet allows up to 5,500 kg laden on the bottom pallet of a stack that stands on a solid, even surface. A warehouse beam rack is not a solid floor. Do not quote 5,500 kg as a racking capacity. Do not quote it as a container payload. Container payload is the box's limit, and the bottom deck in a container still has to match the datasheet's assumptions.",
      "New EPAL pallets have been heat treated to ISPM 15 since 1 January 2010. Methyl bromide is not used on EPAL. The logo is not a substitute for the ISPM 15 mark on the block. If you are weighing the deck for air freight, the [chargeable weight guide](/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas) shows why 0.138 CBM and 25 kg both enter the calculation. Plastic is the alternative only when the load rating allows it.",
    ],
    exhibits: palletFitExhibits[pf.epal],
  },
  {
    heading: pf.gma,
    paragraphs: [
      "The grocery footprint is 48 inches by 40 inches, about 1,219 x 1,016 mm. ANSI MH1-2016 is the US size standard whose preview shows that footprint among the sizes the industry standardized. It does not make 48 x 40 the only legal pallet in the United States, and it does not set a tare weight. A wooden stringer pallet in that size is often about 18 to 25 kg (about 40 to 55 lb). Block pallets and wet wood sit outside that sentence. Four-way entry is what most grocery doors mean even when they only write the inches.",
      "Receiving rules do the enforcement that the standard does not. Major US grocery DCs and Amazon US FBA appointments specify 48 x 40 inch wooden pallets of a stated grade. An EPAL deck at that door is a re-pallet or a refusal. Budget the labor and the chassis time. A planning prompt of roughly USD 30 to 50 per pallet for a cross-dock rebuild is illustrative, not a tariff. Read the building's current sheet.",
      "If the freight will also move in a domestic 53ft van, 48 x 40 is the deck that van was planned around, often 26 to 30 pallets depending on orientation. An ocean 40ft is a different count, usually 20 to 21 on one floor. Do not copy the van count onto the bill of lading. Draw it in the [pallet calculator](/free-tools/container-pallet-load-calculator).",
    ],
    exhibits: palletFitExhibits[pf.gma],
  },
  {
    heading: pf.regional,
    paragraphs: [
      "ISO 6780 is the international standard for flat pallet sizes. It is a family. The two sizes shippers mean when they say 'ISO pallet' in Asia-Europe trade are usually 1,200 x 1,000 mm, and in Japan and Korea often 1,100 x 1,100 mm. Write the millimetres on the purchase order. 'ISO pallet' as a booking instruction is how the wrong deck gets built.",
      "1,200 x 1,000 mm is 1.20 square metres, a quarter of a square metre larger than EPAL. You will fit fewer of them on a 40ft floor than EPAL, and the product cube per pallet may still be better if the carton was designed to that deck. 1,100 x 1,100 mm is a square plan. It leaves a strip in a European 800 mm rack and does not become a GMA pallet by being close to 43 inches.",
      "None of these sizes carries an EPAL exchange right or a grocery-door acceptance. If the wood will cross a border, ISPM 15 is a separate question from the footprint. Run the fit in the [calculator](/free-tools/container-pallet-load-calculator) with the actual deck, including carton overhang, not with the nominal timber.",
    ],
    exhibits: palletFitExhibits[pf.regional],
  },
  {
    heading: pf.counts,
    paragraphs: [
      "Publish a range. Internal container widths cluster near 2,350 mm and internal lengths near 5.9 m for a 20ft and 12.0 m for a 40ft, but the CSC plate and the carrier's equipment sheet are the geometry that counts. Against that typical box, one floor of EPAL is often 9 to 11 in a 20ft and 23 to 25 in a 40ft. One floor of GMA 48 x 40 is often 8 to 10 in a 20ft and 20 to 21 in a 40ft. A 1,200 x 1,000 mm deck is in a similar band to GMA, often 8 to 10 and 20 to 22. High cube does not change those floor counts.",
      "The optimistic integer in each range (11 EPAL in a 20ft, 21 GMA in a 40ft, 25 EPAL in a 40ft) depends on a pinwheel or a very tight straight stow, no carton overhang, and a last row that still lets the doors close. If you book 21 and the warehouse builds 20, the leftover pallet is a second cost. Book the range, confirm the pattern, then confirm the number.",
      "A 53ft US domestic dry van is a GMA conversation, often 26 to 30 pallets, and it is not an ISO ocean container. Do not mix the counts in a customer promise. Payload can end the plan before the floor does: a full floor of dense goods hits the container's weight limit with slots still empty. Check both in the [calculator](/free-tools/container-pallet-load-calculator) and the [dimension guide](/blog/shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide).",
    ],
    subsections: [
      {
        heading: "Why the midpoint is not the booking",
        paragraphs: [
          "The bar chart in this chapter uses midpoints (10, 9, 24, 20) so the ranges are visible at a glance. A midpoint is not a stow. The booking number is the count your load drawing closes with, after overhang and door clearance, and it should still be checked against payload.",
        ],
      },
    ],
    exhibits: palletFitExhibits[pf.counts],
  },
  {
    heading: pf.pattern,
    paragraphs: [
      "Straight stow aligns the long side with the container. It is easy to count and often leaves a longitudinal gap you cannot sell. Pinwheel alternates the orientation and can pick up one pallet on a GMA or EUR plan. It can also push the last row into the door. Both patterns are honest. They are why two planners disagree by one or two pallets without either being careless.",
      "Overhang is the pattern that breaks the theory. Cartons past the deck edge consume the gap the count was using and can exceed internal width. Forklift and door hardware need a remainder. A drawing that touches the rear header is a sketch, not a load plan. Photograph a trial row if the count is the one that makes the shipment fit in one box.",
      "The [container and pallet calculator](/free-tools/container-pallet-load-calculator) is the first pass for both patterns. Write '20 to 21 GMA, pinwheel, no overhang' on the booking worksheet. Write a single integer only after the warehouse confirms. If the same goods might floor-load, keep that option open until you have priced destination labor.",
    ],
    exhibits: palletFitExhibits[pf.pattern],
  },
  {
    heading: pf.height,
    paragraphs: [
      "Double-stack limits are door limits. A typical 40ft standard dry container has an internal height near 2,390 mm and a door opening near 2,280 mm. Two laden pallets have to pass through the door, with a gap for forks. That plans at about 1,120 mm each, deck included. A typical high cube is nearer 2,690 mm inside and 2,580 mm at the door, which plans closer to 1,270 mm (about 50 inches) per pallet. These are bands. Manufacturers differ. Read the equipment sheet and the [container dimensions guide](/blog/shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide) before you print a millimetre as a fact.",
      "High cube therefore doubles the count only when each pallet is inside that door band, the goods can carry the upper pallet, and the payload agrees. Forty GMA pallets or something near the high end of a doubled EUR count in one high cube is a lightweight, stackable scenario. It is not the default for liquids, drums, or crushable cartons. A standard-height box does not become a high cube because the cargo is light.",
      "Air freight has a different ceiling, often a lower-deck limit near 160 cm on passenger aircraft, which is an acceptance practice rather than a container door. If the same pallet might move by air, the [chargeable weight guide](/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas) is the height check. Do not use ocean door math on a belly booking.",
    ],
    exhibits: palletFitExhibits[pf.height],
  },
  {
    heading: pf.ispm,
    paragraphs: [
      "ISPM 15 is the international standard for wood packaging material that moves between countries. It requires approved treatment and a permanent mark: the IPPC grain, a country code, a producer code, and a treatment code. Debarking limits sit in the same standard. The mark goes on the wood that ships, including dunnage and crates, not only on the visible deck. Ink that is not permanent is a weak mark.",
      "EPAL's own rule is narrower and stricter than 'wood is probably treated'. New EPAL pallets have been heat treated since 1 January 2010. Methyl bromide is prohibited for EPAL. That history does not bless a pallet that was repaired with unmarked blocks or a one-way deck that happens to measure 1,200 x 800 mm. Read the stamp on the unit in the container.",
      "US Customs and Border Protection enforces this at the agriculture border. The CBP wood packaging page is the import-side statement. Noncompliant wood can be treated, exported, or destroyed. The commercial invoice cannot stand in for the mark. Plastic, metal, and some manufactured wood products fall outside the standard. If you switch to plastic to avoid the stamp, you still have to meet the load, and you still declare the tare. The standard text is the IPPC PDF linked in the sources.",
    ],
    exhibits: palletFitExhibits[pf.ispm],
  },
  {
    heading: pf.pool,
    paragraphs: [
      "EUR and EPAL are not two sizes. They are two marks on one nominal deck: 800 x 1,200 x 144 mm and, in the EPAL specification, a 1,500 kg working load. EPAL is the licensing and inspection body. Its stamp is the quality system. A EUR or UIC-style mark is the other mark long used in the European exchange pool. Where both are genuine pool pallets, many exchanges treat the deck as interchangeable. The pool rules, not the millimetres, decide whether you get a pallet back.",
      "An unmarked 'euro size' pallet is a manufacturing choice. It may fit the container count in this guide. It will not enter the EPAL pool, and it does not prove ISPM 15 treatment. Export one-way decks should be specified as treated and marked, or as plastic, on the purchase order. Do not assume the yard's spare pallets are legal to ship because they look like the ones that are.",
      "If the receiver in Europe expects a pool pallet and the receiver in the United States expects GMA, those are two builds. Mixing them in one container is a stow you should draw, not a compromise that satisfies both doors. The [calculator](/free-tools/container-pallet-load-calculator) will take one deck at a time. Run it twice.",
    ],
    exhibits: palletFitExhibits[pf.pool],
  },
  {
    heading: pf.tare,
    paragraphs: [
      "Tare is freight. Twenty dry EPAL decks at about 25 kg are about 500 kg. Twenty GMA wooden pallets at 18 to 25 kg are about 360 to 500 kg. Twenty nestable plastic decks at 6 to 10 kg are about 120 to 200 kg. That mass is part of gross weight, part of VGM, and, on air or courier, part of chargeable weight together with the deck's own cube. The [chargeable weight formulas](/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas) show the DIM on a single EUR deck: about 23 kg at divisor 6,000 and about 28 kg at divisor 5,000, before the cargo.",
      "Plastic avoids ISPM 15 because it is not regulated wood. A 6 to 9 kg nestable pallet can save more than 15 kg of scale weight against an EPAL deck on a one-way air or light LCL move. It is the wrong tool above the load it is rated for, and it is the wrong tool on an open rack that expects a wooden block pallet. A practical question is whether the dynamic load is under about 1,200 kg. Above that, read the pallet's own spec rather than a generic plastic claim.",
      "Write the tare you weighed, not the tare you remember, into the [packing list](/free-tools/packing-list-generator). If moisture has pushed a wooden deck up, the VGM is wrong by that amount times the number of decks. Twenty pallets times 5 kg is 100 kg. That is enough to matter next to a payload limit.",
    ],
    exhibits: palletFitExhibits[pf.tare],
  },
  {
    heading: pf.floor,
    paragraphs: [
      "Floor loading gives back the deck. On a 40ft plan of about 24 wooden pallets, the timber alone is on the order of 600 kg, and the stow around the decks is lost cube. Where cartons can be stacked to the door, planners often talk about recovering roughly 15 to 20 percent of usable cube. That is a band for freight that actually stacks, not a result you can claim on drums or on cargo with a low crush strength.",
      "The destination pays for the recovery. A forklift off-load is measured in minutes. A floor load is measured in hours, plus lumper or waiting time while the chassis sits. An illustrative lumper band of a few hundred dollars can erase the ocean-freight cube you saved, and the chassis time is detention if you are past free time. Read the [demurrage guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide) before you floor-load into a tight free-time port. Slip sheets are the middle path if the receiver has a push-pull attachment.",
      "Choose with the receiver, not only with the origin warehouse. A US grocery door that requires 48 x 40 will not accept a floor load as a clever substitute. An Asian export DC loading a known floor-unload site will. Put both options in the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) if the choice also changes LCL versus FCL.",
    ],
    exhibits: palletFitExhibits[pf.floor],
  },
  {
    heading: pf.plan,
    paragraphs: [
      "A container plan is six checks before a booking number exists. Name the destination deck, including overhang. Name the box: 20ft, 40ft, 40ft high cube, or 53ft, and remember high cube is height. Draw straight and pinwheel and keep the range. Check the door and the payload before any double stack. Check ISPM 15 on every wooden item, including dunnage. Write the weighed tare into the packing list and the VGM.",
      "Tools in that order: the [container and pallet calculator](/free-tools/container-pallet-load-calculator), the [container dimensions guide](/blog/shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide) for the door you are trusting, the [CBM calculator](/free-tools/cbm-dim-weight-calculator) if any leg is air, courier, or LCL, and the [packing list generator](/free-tools/packing-list-generator) once the pieces exist. The booking confirmation should name the pallet type. '1 x 40ft HC' does not.",
      "If the deck you need and the deck you have are different, the plan includes a re-pallet, not a hope that the destination will make an exception. Price that re-pallet and the free-time risk together. The ranges in this guide are there so the booking does not depend on a single integer that only works on a perfect pinwheel.",
    ],
    exhibits: palletFitExhibits[pf.plan],
  },
];

export const incoterms2020FobVsCifVsDapVsDdpComparisonGuideFaqs: readonly BlogFaq[] = [
  {
    question: "Where does risk transfer under FOB, Incoterms 2020?",
    answer:
      "When the goods are on board the vessel at the named port of shipment. The seller clears export and pays the costs to get the goods on board. The buyer takes ocean freight, insurance if the buyer wants it, and everything at destination. FOB is a sea and inland-waterway rule. It is a poor fit for a container that was handed to the carrier at a terminal hours or days before loading.",
  },
  {
    question: "Why is CIF riskier for the buyer than the freight payment suggests?",
    answer:
      "Because risk still transfers on board at the named port of shipment. The seller pays freight and must buy insurance, but the minimum cover is Institute Cargo Clauses (C), or similar, not all-risks. Clause (C) is a named-peril form. Wet damage, theft, and ordinary handling damage are why buyers who need broader cover either upgrade the contract to Clauses (A), use CIP, or buy their own policy under FOB or FCA.",
  },
  {
    question: "What changed for insurance between Incoterms 2010 and 2020?",
    answer:
      "CIP's default insurance rose to Institute Cargo Clauses (A). CIF stayed at Clauses (C). Parties can still agree a different cover, but the word CIF alone does not buy all-risks. If a letter of credit or a policy still says Incoterms 2010, that version applies only because both sides wrote it. The current set is Incoterms 2020.",
  },
  {
    question: "Who pays duty and VAT under DAP versus DDP?",
    answer:
      "Under DAP the buyer is the importer and pays import clearance, duty, and VAT or GST. The seller delivers, ready for unloading, at the named place, and carries risk to that point. Under DDP the seller clears the import and pays duties and taxes. Unloading stays with the buyer unless you agree otherwise. DDP does not create a tax registration. If the seller cannot be the importer of record, do not write DDP.",
  },
  {
    question: "Does CIF include destination THC, storage, or delivery?",
    answer:
      "No. CIF pays freight and minimum insurance to the named destination port. Destination terminal handling, delivery-order fees, demurrage and detention, import customs, and on-carriage are the buyer's unless the sales contract adds them in words of its own. A CIF price is not a delivered price. Free-time days are not included.",
  },
  {
    question: "Should container shipments use FOB or FCA?",
    answer:
      "ICC guidance for containerized freight points to FCA, CPT, or CIP rather than FOB or CIF. FCA can transfer risk when you hand the container to the carrier at the named place, which is when you actually lose control of it. FOB waits until on board. Incoterms 2020 also lets the parties arrange an on-board bill of lading under FCA when a letter of credit needs one. Many purchase orders still say FOB as shorthand. Shorthand is not the recommendation.",
  },
  {
    question: "How do US and EU customs value differ on a CIF invoice?",
    answer:
      "Usual practice: the United States assesses customs value on a transaction value that excludes identifiable international freight and insurance, which is why 19 CFR 141.86 requires those charges to be itemized. The European Union generally includes transport and insurance to the EU place of introduction in the customs value, and VAT is then computed on a base that includes duty. The same USD 8,200 product plus USD 1,500 freight and USD 300 insurance can produce two different duty bases. Confirm the entry with the broker. Show the split on the invoice either way.",
  },
  {
    question: "How do I write an Incoterms phrase so it is complete?",
    answer:
      "Three parts: the rule, the named place or port, and the version. Examples: 'FOB Ningbo, China, Incoterms 2020', 'CIF Rotterdam, Incoterms 2020', 'DAP 1800 Example Road, Long Beach, CA 90802, USA, Incoterms 2020'. Incomplete: 'FOB', 'CIF USA', 'DDP' with no address. Put the same string on the contract, the commercial invoice, and the forwarder instruction. Freight prepaid or freight collect has to match the rule.",
  },
  {
    question: "Which rule gives the buyer the most control of landed cost?",
    answer:
      "FCA on containers and air, and FOB on true sea shipments where delivery really is on board, if the buyer can appoint the forwarder. You choose the line, the free time, and the insurance. CIF and CIP hand the freight booking to the seller. DAP hands the main carriage to the seller but leaves import with you, which is often what you want for VAT. DDP hands import to the seller and is only as good as the seller's ability to be the importer.",
  },
  {
    question: "Can we still use Incoterms 2010?",
    answer:
      "Yes, if the contract says Incoterms 2010. Silence is not 2010. Incoterms 2020 is the current set, and it is the one banks, insurers, and customs explanations now expect. The insurance split between CIF and CIP is a reason to name the year out loud. Do not mix a 2010 contract with a 2020 invoice.",
  },
  {
    question: "Are the dollar tables in the guide live rates?",
    answer:
      "No. The Rotterdam-style comparison uses example figures (product 8,200, freight 1,500, insurance 300 or a smaller Clause (C) premium, destination 900, an illustrative 5 percent duty) so the columns can be subtracted. Replace every number with your quote in the landed-cost calculator before you choose a rule or a forwarder.",
  },
];

export const incoterms2020FobVsCifVsDapVsDdpComparisonGuideSections: readonly BlogSection[] = [
  {
    heading: ic.split,
    paragraphs: [
      "Every Incoterms 2020 rule has at least two columns, and they do not have to flip in the same place. One column is cost: who pays the next invoice. The other is risk: who bears loss or damage. Insurance is a third column that only CIF and CIP fill with a duty to buy a policy. Treating 'the seller paid the freight' as 'the seller still carries the cargo' is the mistake this guide is about, and it is most expensive under CIF.",
      "The named place is part of the rule. FOB without a port, DAP without an address, and DDP without a place where someone can actually import are incomplete contracts. ICC's own checklist reads mode, then delivery and risk, then costs, then customs. This chapter follows that order. The rules compared here are FOB, CIF, DAP, and DDP, with FCA brought in where a container makes FOB the wrong sea rule.",
      "Worked dollars later in the guide are examples so the columns can be audited. They are not a 2026 rate. The primary sources are the ICC Incoterms pages, the 2020 checklist PDF, and the ICC note on what changed from 2010. Use the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) with your own freight once the columns are clear, and the [commercial invoice guide](/blog/commercial-invoice-packing-list-customs-hold-mistakes-guide) when you print the phrase.",
    ],
    exhibits: incoterms2020Exhibits[ic.split],
  },
  {
    heading: ic.fob,
    paragraphs: [
      "FOB, Free On Board, is a sea and inland-waterway rule. Under Incoterms 2020 the seller delivers, and risk transfers, when the goods are on board the vessel nominated by the buyer at the named port of shipment. The seller clears export. The buyer contracts for the carriage and takes the goods from that on-board point, including ocean freight, destination terminal charges, import clearance, duty, and on-carriage. Neither party is obliged by the rule itself to buy cargo insurance. Buyers who want control buy the policy themselves.",
      "That control is why experienced importers ask for FOB when the operation really is a loading over the ship's side or on board: bulk, break-bulk, and some conventional shipments. You choose the line, you can negotiate free time, and you see destination charges instead of receiving them as a surprise inside a delivered price. Write the port. 'FOB Ningbo, China, Incoterms 2020' is a rule. 'FOB' is a habit.",
      "A full container handed in at a terminal is usually not this operation. The box is already with the carrier before it is on board. ICC points that traffic to FCA, which is a later chapter. If your purchase orders say FOB on every container because the template is old, you are using commercial shorthand, not the ICC recommendation. Fix the template. Until you do, at least name the port and the version, and buy insurance as if risk will pass earlier than the template admits.",
    ],
    exhibits: incoterms2020Exhibits[ic.fob],
  },
  {
    heading: ic.cif,
    paragraphs: [
      "CIF means the seller pays cost, insurance, and freight to the named port of destination. It does not mean the seller carries the cargo until that port. Risk transfers when the goods are on board at the named port of shipment, the same point as FOB. The seller's extra duties are to contract the sea freight and to buy insurance that the buyer can claim on. Destination terminal charges, delivery, import duty, and free time remain the buyer's unless your contract adds sentences Incoterms does not contain.",
      "The insurance duty is a minimum, not a comfort. Incoterms 2020 keeps CIF at Institute Cargo Clauses (C) or any similar clauses, at least 110 percent of the contract value. Clause (C) is named perils. It is not the all-risks form in Clauses (A). Theft, ordinary water damage, and rough handling are the gaps buyers discover after a claim, not before. The next chapter is only about that gap, because it is the one CIF sentence people rewrite from memory.",
      "A CIF invoice that hides freight inside one number also breaks customs valuation. Itemize product, freight, and insurance. The [commercial invoice generator](/free-tools/commercial-invoice-generator) has those lines, and 19 CFR 141.86 requires US invoices to itemize charges. Destination dwell is still yours: the [demurrage guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide) is the clock CIF did not stop.",
    ],
    subsections: [
      {
        heading: "What the buyer should still budget under CIF",
        paragraphs: [
          "Destination THC, documentation and delivery-order fees, demurrage and detention after whatever free time the seller's line actually gave you, import brokerage, duty, and on-carriage. Ask for the free-time grant in writing at booking. The seller's freight payment did not negotiate it for you.",
        ],
      },
    ],
    exhibits: incoterms2020Exhibits[ic.cif],
  },
  {
    heading: ic.insurance,
    paragraphs: [
      "Institute Cargo Clauses (C) cover a short list of major casualties. Institute Cargo Clauses (A) are the all-risks form, still with the standard exclusions, but they respond to the wet cartons and pilferage that (C) is built to leave out. Incoterms 2010 pointed both CIF and CIP at a (C)-level minimum. Incoterms 2020 raised CIP to Clauses (A) and left CIF at Clauses (C). The ICC's own 2020-versus-2010 note is the source. If someone tells you '2020 upgraded everyone's insurance', they have described CIP and called it CIF.",
      "The CIF documents should show the clause, a value of at least 110 percent of the contract price in the contract currency, an assured wording the buyer can claim on, and the voyage between the named ports. A policy in the seller's name only, or a certificate that says (C) when your sale contract required (A), is a documentary discrepancy, not a technicality. Letters of credit will treat it as one.",
      "If the damage you actually fear is water or theft, do not rely on the default. Write 'Institute Cargo Clauses (A)' into the sale contract, or sell CIP, or buy FOB or FCA and insure yourself. CIP is the any-mode rule with the stronger default. CIF remains the sea rule with the weaker one. Saying the names correctly is the entire control.",
    ],
    exhibits: incoterms2020Exhibits[ic.insurance],
  },
  {
    heading: ic.dap,
    paragraphs: [
      "DAP, Delivered At Place, is an any-mode rule. The seller delivers when the goods are placed at the buyer's disposal, ready for unloading, at the named place of destination. Risk stays with the seller until that point, which is the real difference from CIF. The seller organizes the main carriage. The buyer unloads unless you agree otherwise, and the buyer clears the import and pays duty and VAT or GST.",
      "That import split is why DAP is often the right 'delivered' rule. The customs entry and the VAT invoice stay in the buyer's name, which is what a business that recovers VAT usually wants. Name a street address a truck can find. A city is a weak named place. 'DAP 1800 Example Road, Long Beach, CA 90802, USA, Incoterms 2020' can be planned. 'DAP USA' cannot.",
      "DAP is a poor choice when you need to choose the ocean line yourself, negotiate combined free time, or see every destination charge. In that case use FCA or FOB and appoint the forwarder. DAP is a good choice when the seller's freight rate is genuinely better and you still refuse to be anyone's DDP experiment. Model both in the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator).",
    ],
    exhibits: incoterms2020Exhibits[ic.dap],
  },
  {
    heading: ic.ddp,
    paragraphs: [
      "DDP, Delivered Duty Paid, starts from DAP and adds the hard part. The seller clears the import and pays the duties and taxes. Delivery is still 'ready for unloading' at the named place. Risk runs to that place, as under DAP. The buyer is not the importer of record if the rule is performed as written. That last sentence is the problem. Incoterms can allocate the cost of duty. They cannot issue an EIN, an EORI, or an IEC, and they cannot make a foreign seller eligible to be the importer.",
      "Where DDP works, the seller already has a local establishment or a designed importer chain, including some express-parcel programs that say duties paid and name who the importer is. Where it fails, the box arrives, nobody can file the entry, and storage runs while the parties renegotiate toward DAP. VAT that was 'included' by the seller is often VAT the buyer cannot recover, because the import was not in the buyer's name.",
      "Default away from DDP on a first full container. Use DAP if you want the seller to carry the main freight and the risk, and you will pay duty yourself. Use FCA if you want the forwarder. Reserve DDP for the lane where you have checked, in writing, who will be importer of record and how VAT is invoiced. Print that named place on the [commercial invoice](/free-tools/commercial-invoice-generator). A bare DDP line is not a rule.",
    ],
    exhibits: incoterms2020Exhibits[ic.ddp],
  },
  {
    heading: ic.matrix,
    paragraphs: [
      "Read the grid across, not down a single column. FOB and CIF are sea rules. DAP and DDP are any-mode rules. FOB and CIF transfer risk on board at shipment. DAP and DDP transfer risk at the named place, goods ready for unloading. Only CIF, among these four, obliges anyone to insure, and only at Clause (C). Freight is the buyer's under FOB and the seller's under the other three. Import duty is the buyer's under FOB, CIF, and DAP, and the seller's under DDP.",
      "Count the buyer's jobs and you will see why CIF looks easy and is not. The buyer drops the freight invoice and the duty-to-insure, and keeps the sea risk and the destination invoices. DAP drops the sea risk as well, and keeps the import. DDP leaves the buyer with unloading and with whatever cooperation the seller needs to perform an import the seller may not be allowed to perform. FOB leaves the buyer with freight, insurance, destination, and duty, which is a lot of invoices and a clean set of controls.",
      "Use the grid in a contract review. If the draft says CIF but the operations team believes risk moves at the destination port, the draft is wrong or the belief is wrong. Change one of them before the forwarder is booked. Then put the money, not only the labels, through the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator).",
    ],
    exhibits: incoterms2020Exhibits[ic.matrix],
  },
  {
    heading: ic.fca,
    paragraphs: [
      "A container's commercial life changes at the terminal, not at the ship's rail. You deliver the box to the carrier, the terminal has it, and only later is it on board. FOB and CIF still talk about on board. Until that moment, a literal FOB seller is carrying risk for a container the seller cannot see. FCA, Free Carrier, can name the terminal or the CY as the delivery point, so risk transfers when the carrier takes the goods. That is the moment control actually ends.",
      "The ICC 2020 materials say this directly enough that 'everyone still writes FOB' is not a defence. It is a description of templates. FOB remains the right family for cargo that is in fact delivered on board a vessel. Container and air traffic belong on FCA, or on CPT or CIP if the seller is also buying the main carriage. CPT is the any-mode cousin of CFR. CIP is the any-mode cousin of CIF, with Clause (A) insurance after 2020.",
      "Letters of credit are the usual reason people cling to an on-board bill of lading. Incoterms 2020 FCA allows the buyer to instruct the carrier to issue an on-board bill to the seller if the sale needs that document. You can satisfy the bank without pretending the risk point is the crane. Write 'FCA [terminal], Incoterms 2020' and match freight collect or prepaid to who is booking. The [pallet and container guides](/blog/eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit) still govern whether the box you handed over was loaded as planned.",
    ],
    exhibits: incoterms2020Exhibits[ic.fca],
  },
  {
    heading: ic.value,
    paragraphs: [
      "The same commercial numbers become different customs values because jurisdictions build the base differently. Usual US practice is a transaction value that excludes international freight and insurance when those amounts are identifiable, which is why 19 CFR 141.86(a)(8) makes you itemize them and why CBP's Importing into the United States walks importers through invoice charges. Usual EU practice includes transport and insurance up to the EU place of introduction, and VAT then applies to a base that includes duty. India and many other CIF-based systems resemble the EU approach. The broker confirms the entry. The invoice either makes that confirmation possible or it does not.",
      "An illustration, not a rate: product USD 8,200, ocean freight USD 1,500, insurance USD 300. A US-style base near 8,200 and an EU-style base near 10,000, at an illustrative 5 percent duty, is about USD 410 versus USD 500. The gap is the freight and insurance in or out of the base. It is not a recommendation to mis-describe the terms. Hiding freight to chase the lower base is a valuation offence, not a planning tip.",
      "Print three lines. Product, freight, insurance. The [commercial invoice generator](/free-tools/commercial-invoice-generator) is built for that split, and the [invoice mistake guide](/blog/commercial-invoice-packing-list-customs-hold-mistakes-guide) explains the match to the packing list. If you are comparing FOB with CIF for a US import, remember the duty base may look similar once freight is deducted, so the real CIF questions are risk and Clause (C), not a fantasy that CIF lowers US duty.",
    ],
    exhibits: incoterms2020Exhibits[ic.value],
  },
  {
    heading: ic.named,
    paragraphs: [
      "A complete phrase has three parts. The rule. The named place or port. The version. 'FOB Ningbo, China, Incoterms 2020'. 'CIF Rotterdam, Incoterms 2020'. 'DAP' plus a street address and 'Incoterms 2020'. Incomplete phrases are 'FOB' with no port, 'CIF USA' because a country is not a port, and 'DDP' with no address and no importer. If you intend Incoterms 2010, write 2010. If you write nothing, do not assume a court or a bank will pick the year you remember.",
      "Put the same words in the sale contract, on the commercial invoice, and in the instruction to the forwarder. Freight prepaid and freight collect have to match. A CIF sale booked freight collect means the buyer is being asked to pay freight the seller owed, or the rule on the invoice is false. Either way the file is already in dispute before the ship sails. 19 CFR 141.86 will also want the freight amount if it is part of the price you are declaring.",
      "The [commercial invoice generator](/free-tools/commercial-invoice-generator) has a field for the rule and the named place so the PDF cannot silently say 'CIF' with a blank port. Use it. Then read the phrase back against the matrix in this guide once, slowly. If the operations team cannot point to the risk line and the duty line, the phrase is not ready to send.",
    ],
    exhibits: incoterms2020Exhibits[ic.named],
  },
  {
    heading: ic.worked,
    paragraphs: [
      "The comparison table uses one imaginary shipment so the four rules can be subtracted. Product USD 8,200. Ocean freight USD 1,500. Insurance USD 300 if the buyer buys Clause (A), or USD 180 if a CIF seller buys only the Clause (C) minimum in this example. Destination terminal and delivery USD 900. Duty at an illustrative 5 percent on either an 8,200 or a 10,000 base. Every one of those dollars is an example. None of them is a quote for Rotterdam or anywhere else.",
      "Under FOB the buyer funds the full stack: product, freight, insurance, destination, and duty. Under CIF the supplier invoice already contains product, freight, and the small premium, and the buyer still funds destination and duty, and still bears damage at sea. Adding the supplier CIF price back (8,200 + 1,500 + 180 = 9,880) plus destination and EU-style duty (900 + 500) is 11,280, against an FOB stack near 11,400 if the buyer bought a USD 300 Clause (A) policy. The 'saving' is the thinner insurance, not a commercial miracle, and the sea risk never left the buyer.",
      "DAP and DDP move the freight and the destination invoices into the seller's price, which you will only see as a higher product invoice. DAP leaves duty with you. DDP moves duty to the seller and moves the importer problem with it. Retype your own numbers into the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator). If free time is short, add the burn from the [demurrage guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide) on the FOB and CIF columns. CIF did not prepay it.",
    ],
    exhibits: incoterms2020Exhibits[ic.worked],
  },
  {
    heading: ic.choose,
    paragraphs: [
      "Choose from the operation, then from the tax, then from the template you wish you could keep. Containers and air, where you want the forwarder: FCA at the place the carrier takes the goods. Bulk or break-bulk that really passes on board: FOB if you want the line and the insurance, CIF only if you also accept Clause (C) or you upgrade it in the contract. Seller has the better freight rate and you can import: DAP at a street address. Seller can legally import and you truly want duty in their price: DDP, after you have named the importer of record. EXW for a foreign buyer who cannot clear export, including typical setups in China and India, is the rule that strands the cargo at origin. FCA is the safer origin rule.",
      "Do not describe 'most purchase orders still say FOB' as evidence that FOB is correct for containers. It is evidence that templates outlive the ICC chart. Change the template. Keep FOB where the ship's rail is the real delivery. Write the year. Match prepaid or collect. Split freight and insurance on the invoice so valuation is possible in both the US and CIF-based systems.",
      "Then stop debating labels and price the lane. The [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) takes the freight and destination money. The [commercial invoice generator](/free-tools/commercial-invoice-generator) takes the phrase. The [chargeable weight guide](/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas) sits underneath both if the shipment is light enough that cube, not the Incoterm, is the expensive line. The rule allocates the invoice. It does not shrink the carton.",
    ],
    exhibits: incoterms2020Exhibits[ic.choose],
  },
];

export const lclVsFclShippingCbmBreakEvenDestinationFeesGuideFaqs: readonly BlogFaq[] = [
  {
    question: "At how many CBM does a 20ft FCL become cheaper than LCL?",
    answer:
      "There is no universal cubic metre. On the worked rates in this guide (USD 115 per W/M, USD 650 of fixed LCL fees, USD 2,100 all-in for a 20ft) the freight break-even is 12.61 W/M. A 12 to 15 CBM band is a planning range on many Asia to US and Asia to Europe lanes, and it falls toward 9 or 10 CBM when fixed destination minimums are high and the 20ft spot rate is soft. Recompute it on the live quote in the [LCL vs FCL landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator).",
  },
  {
    question: "What does W/M mean on an LCL ocean freight quote?",
    answer:
      "W/M means weight or measure, also called a revenue ton. Consolidators set 1 CBM equal to 1,000 kg and bill whichever is larger. A 4 CBM shipment at 1,800 kg is 4.0 W/M. The same 4 CBM at 6,200 kg is 6.2 W/M. Many co-loaders also apply a 1.0 W/M minimum per shipment. The same rule is walked through in the [chargeable weight guide](/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas).",
  },
  {
    question: "How many usable CBM fit inside a 20ft and a 40ft?",
    answer:
      "Typical geometric internals are about 33.2 CBM for a 20ft dry and 67.7 CBM for a 40ft dry, with about 76.3 CBM for a 40ft high cube. Pallet voids and the door opening usually leave about 25 to 28 CBM usable in a 20ft, 55 to 58 CBM in a standard 40ft, and 64 to 68 CBM in a high cube. Those are carrier nominals, not a promise. Confirm the pattern in the [container and pallet calculator](/free-tools/container-pallet-load-calculator) and the [dimensions guide](/blog/shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide).",
  },
  {
    question: "Why are LCL destination charges so high on CIF shipments from China?",
    answer:
      "A supplier-routed CIF LCL rate can be priced near zero at origin because the origin agent recovers margin at destination. The arrival invoice then carries CFS stripping, a delivery order, and a recovery line sometimes called CISF. That recovery is a commercial charge, not a Chinese government tax. Buying FOB or FCA and nominating your own forwarder puts the destination stack on the quote before you sail. See who pays which line under [Incoterms 2020](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide).",
  },
  {
    question: "Can I ship only 10 CBM in a 20ft FCL?",
    answer:
      "Yes. FCL means you buy the box, not that you must fill it. Shippers book a 20ft for 10 to 14 CBM of fragile, high-value, or time-critical freight to avoid extra CFS touches, co-load exams, and a strip at destination. If the freight math still favours LCL, the operational reasons in this guide are the reason to pay the difference on purpose.",
  },
  {
    question: "How is marine cargo insurance calculated in total landed cost?",
    answer:
      "Trade practice, and the cover Incoterms 2020 describes for CIP, insures 110 percent of CIF so the policy can respond to invoice value plus a margin. Premiums in this guide use an illustrative 0.30 to 0.65 percent of insured value. On the Ningbo to Rotterdam example that is about USD 130. Insurance is part of a CIF duty base. It is not part of US transaction value for ad valorem duty.",
  },
  {
    question: "Does choosing FCL instead of LCL change my import duty?",
    answer:
      "Only where duty is assessed on a value that includes international freight. In the worked CIF-duty example, the 20ft's lower freight reduced duty and VAT by about USD 43 as well as the USD 160 freight gap. The United States generally assesses ad valorem duty on the transaction value of the goods and leaves international freight outside that base. You still plan for the merchandise processing fee, which has a minimum and a maximum, and the 0.125 percent harbor maintenance fee on ocean entries.",
  },
  {
    question: "What is a delivery order fee on an LCL shipment?",
    answer:
      "It is the NVOCC's charge to release the pickup authority for your house bill, often a flat USD 85 to 175 in the illustrative band, not a per-CBM rate. It is easy to miss because it does not scale with the cube that was quoted. Ask for it on the all-in before you compare LCL with a 20ft. [Maersk's surcharge glossary](https://www.maersk.com/support/glossaries/surcharge-definition) is the right place to separate terminal handling from these documentation lines.",
  },
  {
    question: "Is CFS warehouse free time the same as FCL demurrage free time?",
    answer:
      "No. FCL free time is a terminal and carrier clock, often several days and always a contract. LCL cargo usually moves to a bonded CFS, which may allow only a couple of business days after availability and then a daily minimum. Neither number is set by a single global statute. The clocks, and how to dispute a wrong invoice, are in the [demurrage and detention guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide).",
  },
  {
    question: "When should I compare a 40ft instead of a 20ft?",
    answer:
      "When billable cube approaches the usable 20ft (about 25 to 28 CBM), or when a 40ft spot rate is within roughly 1.3 times the 20ft rate and you will use the extra cube. A high cube is often a small premium over a standard 40ft for about 12.7 percent more geometric volume. Dense cargo can still prefer the 20ft because typical CSC payload is higher on the smaller box. Read the plate.",
  },
  {
    question: "Should I book FCL even when LCL is slightly cheaper?",
    answer:
      "Often yes, between about 11 and 13 CBM, if the freight gap is only USD 100 to 200 and the cargo is damage-sensitive, exam-sensitive, or needed on a date. LCL adds a consolidation cutoff, a destination strip, and the risk that someone else's freight in the master container is examined. Price that delay before you take the cheaper freight line.",
  },
];

export const lclVsFclShippingCbmBreakEvenDestinationFeesGuideSections: readonly BlogSection[] = [
  {
    heading: "Why a cheap per-CBM LCL quote fails the landed-cost test",
    paragraphs: [
      "Most LCL versus FCL mistakes start with the wrong comparison. A rate of USD 95 per CBM and a rate of USD 2,100 for a 20ft are not in the same units, and neither number is the amount that will be on the arrival invoice. LCL adds a fixed stack of origin and destination container-freight-station fees, a delivery order, and often a recovery line. FCL adds terminal handling, documentation, and bunker or peak lines unless the forwarder has already rolled them into an all-in.",
      "The shipments that overpay sit in a messy middle, roughly 10 to 18 CBM, where the headline LCL rate still looks sensible and the 20ft looks extravagant. Run both as all-in totals and the 20ft often wins earlier than the cube suggests. Every dollar figure in this guide is an illustrative 2024 to 2026 planning range or a single worked quote, not a carrier tariff. [Maersk's surcharge glossary](https://www.maersk.com/support/glossaries/surcharge-definition) defines terminal handling. It does not publish your CFS minimum.",
      "Measure the palletised outer dimensions in the [CBM and DIM calculator](/free-tools/cbm-dim-weight-calculator) before you ask for either quote. Carton cube understates the footprint the consolidator will re-measure, and a late 1.5 CBM correction can push you across the break-even after the master-container cutoff.",
    ],
    exhibits: lclFclExhibits["Why a cheap per-CBM LCL quote fails the landed-cost test"],
  },
  {
    heading: "The exact LCL versus 20ft FCL break-even formula",
    paragraphs: [
      "The break-even is an identity, not a rule of thumb. LCL freight equals billable W/M times the variable rate, plus the fixed origin and destination fees you will actually pay. The 20ft freight equals the box rate plus any origin or destination THC and documentation that is not already inside the words 'all-in'. Set those two totals equal and solve for volume.",
      "Break-even W/M equals (FCL all-in minus LCL fixed fees) divided by the LCL variable rate per W/M. On this guide's worked card that is (2,100 minus 650) divided by 115, which is 12.61. Below that billable volume the LCL quote is cheaper on freight. Above it the flat 20ft is cheaper, until the cargo no longer fits the usable cube or the payload.",
      "If the forwarder will not list the fixed fees, you do not have a break-even. 'Destination charges as per actuals' is not an input. Put a written cap on CFS, the delivery order, and THC, then put both all-ins into the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator).",
    ],
    exhibits: lclFclExhibits["The exact LCL versus 20ft FCL break-even formula"],
  },
  {
    heading: "W/M revenue tons: when weight, not cubic metres, flips the booking",
    paragraphs: [
      "LCL is not priced on CBM alone. Consolidators bill weight or measure: 1 CBM equals 1 metric tonne, and the invoice uses whichever is greater. A light 8 CBM shipment at 1.8 tonnes is 8 W/M. The same 8 CBM at 14 tonnes is 14 W/M. At the worked rate of USD 115 per W/M plus USD 650 fixed, those two shipments cost USD 1,570 and USD 2,260. Only the dense one is already more expensive than a USD 2,100 20ft.",
      "That is why a steel, tile, resin, or machinery shipment can hit the FCL switch far below the 12 to 15 CBM band people repeat. Cube-out and weight-out are different decisions. The [chargeable weight guide](/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas) uses the same 1 CBM = 1,000 kg ocean rule. A 1.0 W/M minimum per house bill is common, so a 0.4 CBM sample still prices as 1 W/M plus the fixed stack, which is another reason samples belong in a different product.",
    ],
    exhibits: lclFclExhibits["W/M revenue tons: when weight, not cubic metres, flips the booking"],
  },
  {
    heading: "Worked Ningbo to Rotterdam landed cost at 14 CBM",
    paragraphs: [
      "Take 2,000 units, USD 24,000 FOB, packed as 14 CBM and 4,800 kg from Ningbo to Rotterdam. Weight is under 1,000 kg per CBM, so billable LCL is 14 W/M. At USD 115 per W/M the variable ocean line is USD 1,610. Add the illustrative USD 650 fixed stack and LCL freight is USD 2,260. The 20ft all-in is USD 2,100. Freight favours the box by USD 160 before duty.",
      "Insurance at 0.45 percent of 110 percent of CIF is about USD 130 on the LCL side and USD 129 on the 20ft. Using an illustrative 6.5 percent duty and 19 percent VAT on a CIF base, the lower freight also trims duty and VAT. Landed cost is USD 33,445 on LCL and USD 33,241 on the 20ft, or USD 16.72 versus USD 16.62 per unit. A 40ft at an illustrative USD 3,250 all-in is the expensive choice for this cube: USD 17.35 per unit. The 6.5 and 19 percent rates are an example commodity and an example member-state VAT, not a universal EU tariff.",
      "The decision at 14 CBM is not only USD 204 of landed cost. The 20ft also skips the CFS strip. Price your own lane in the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) rather than memorising 12.61.",
    ],
    exhibits: lclFclExhibits["Worked Ningbo to Rotterdam landed cost at 14 CBM"],
  },
  {
    heading: "How destination CFS, CISF, and delivery-order fees move the tipping point",
    paragraphs: [
      "A 6 CBM shipment quoted at USD 55 per CBM is USD 330 of ocean freight and can still arrive with a four-figure destination invoice. The consolidator splits the product. Origin wins the booking with a low variable rate. Destination recovers margin when the cargo is stripped, sorted, and released. The lines that do this are predictable even when the dollars are not: CFS deconsolidation, a flat delivery order per house bill, prorated terminal-to-warehouse charges, and, on supplier-routed CIF, a recovery sometimes labelled CISF.",
      "None of those destination lines is a statute. Illustrative bands used for planning are USD 45 to 95 per W/M for stripping with a minimum around USD 180 to 350, USD 85 to 175 per house bill for the delivery order, USD 35 to 85 per W/M for prorated chassis or congestion, and USD 50 to 120 per W/M for a CIF recovery. Hold the variable rate at USD 115 and the 20ft at USD 2,100, and raising fixed fees from USD 400 to USD 1,200 drops the break-even from about 14.8 CBM to about 7.8 CBM. The fee stack moves the decision more than a small change in the ocean rate.",
      "CFS storage is a second clock. Bonded warehouses often allow only two or three business days after availability, then a daily minimum. That is not the FCL demurrage free time on the terminal. Read both in the [demurrage guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide) before you treat 'free time' as one number.",
    ],
    exhibits: lclFclExhibits["How destination CFS, CISF, and delivery-order fees move the tipping point"],
  },
  {
    heading: "Sensitivity: the same cargo at 8, 12, 16, and 28 CBM",
    paragraphs: [
      "Hold the worked card constant and only the cube changes, with weight staying under 1 tonne per CBM. At 8 CBM, LCL is USD 1,570 against a USD 2,100 20ft. At 12 CBM, LCL is USD 2,030, still USD 70 cheaper. At 14 CBM the 20ft is ahead. At 16 CBM the LCL premium is USD 390. At 20 CBM it is USD 850. The 20ft price does not rise as you add cube. That is the point of buying the box.",
      "At 28 CBM the LCL total is USD 3,870. A 20ft at USD 2,100 still wins if the cargo fits the usable 25 to 28 CBM and the payload. If it does not, the illustrative 40ft at USD 3,250 beats LCL and loses to a 20ft that actually loads. Two 20ft boxes are a different quote. Do not assume a second box costs the same as the first on a peak week.",
      "Change any one input and the table moves. A softer 20ft rate, a higher CFS minimum, or a W/M bill because the cargo is dense will pull the switch to the left. A cheap co-load rate with genuinely capped destination fees will push it to the right. The [calculator](/free-tools/landed-cost-lcl-fcl-calculator) is the sensitivity tool. This chapter is the shape of the curve.",
    ],
    exhibits: lclFclExhibits["Sensitivity: the same cargo at 8, 12, 16, and 28 CBM"],
  },
  {
    heading: "Operational risk: damage, exams, and extra days near break-even",
    paragraphs: [
      "Between about 11 and 13 CBM, LCL can be USD 100 to 200 cheaper on freight and still be the wrong booking. The shared box adds an origin cutoff and a destination strip and sort. Plan on several extra days versus a container that leaves the terminal on your bill. Those days are typical practice, not a service guarantee, and they are long enough to miss a production slot.",
      "Exam risk is shared. If any house bill in the master container is selected, the other cargo in that box waits, and exam costs are often prorated. Damage and pilferage follow the extra forklift touches at build-up and at strip. A bolt seal on an FCL is opened at your dock. None of this needs a fake loss percentage. It needs a decision: if the freight gap is smaller than a day of stockout or a single damage claim, buy the box.",
      "There is a cube benefit in the other direction. Once the 20ft is paid for, extra units up to the usable cube do not add ocean W/M. LCL charges every additional half cubic metre. A promotion that might ship is an argument for the flat box, not for the variable rate.",
    ],
    exhibits: lclFclExhibits["Operational risk: damage, exams, and extra days near break-even"],
  },
  {
    heading: "Who pays destination charges under Incoterms 2020",
    paragraphs: [
      "The break-even only helps the person who pays both sides of it. Under [ICC Incoterms 2020](https://library.iccwbo.org/clp/clp-incoterms.htm?AGENT=ICC_HQ), FOB and FCA leave main carriage and destination charges with the buyer, which is why those rules are when the buyer can actually choose LCL or FCL. Ordinary CIF and CFR put ocean freight on the seller and still leave destination THC, the delivery order, and LCL stripping with the buyer unless the sales contract says the shipment is landed or liner-out.",
      "DAP brings the seller's cost up to the named place and usually leaves import duty with the buyer. DDP, used as written, puts duty and VAT on the seller as well, which is a different commercial product and a poor default for a container of industrial goods. For containers, FCA is the rule that matches the cost split people loosely call FOB. The full matrix is in the [Incoterms comparison](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide).",
      "Write the three letters, the named port or address, and the words Incoterms 2020 on the invoice. 'CIF USA' does not tell anyone who pays Hamburg or Los Angeles THC. The [commercial invoice generator](/free-tools/commercial-invoice-generator) keeps the named place next to the freight lines the broker will need.",
    ],
    exhibits: lclFclExhibits["Who pays destination charges under Incoterms 2020"],
  },
  {
    heading: "Customs valuation: US transaction value versus CIF-duty countries",
    paragraphs: [
      "Freight savings do not land the same way in every customs system. The United States generally duties the transaction value of the goods. International ocean freight and marine insurance sit outside that ad valorem base. You still pay the harbor maintenance fee at 0.125 percent on ocean entries and a merchandise processing fee at 0.3464 percent, subject to the minimum and maximum CBP publishes for the year. Australia is also commonly planned on an FOB-style customs value. Confirm the entry with the broker rather than with this paragraph.",
      "The European Union, the United Kingdom, India, and most CIF-duty systems assess duty on a value that includes international freight and insurance, then assess VAT, GST, or IGST on value plus duty. In the worked Rotterdam numbers, USD 160 of freight saved the importer freight and also a slice of duty and VAT. A USD 500 bunker or peak line on a CIF-duty entry is a taxable USD 500. That is why an all-in quote belongs in the landed-cost model, not only in the freight accrual.",
      "Insure 110 percent of CIF when you follow the usual marine practice. Premiums move with commodity and lane. The 0.45 percent used here is an illustration inside a 0.30 to 0.65 percent band, not a policy.",
    ],
    exhibits: lclFclExhibits["Customs valuation: US transaction value versus CIF-duty countries"],
  },
  {
    heading: "When a 40ft or 40ft High Cube beats both LCL and a 20ft",
    paragraphs: [
      "A 20ft is the first switch from LCL. It is not the last. Typical geometric volume is about 33.2 CBM, and usable load is closer to 25 to 28 CBM once pallets and the door are respected. Past that, compare a standard 40ft (about 67.7 CBM geometric, roughly 55 to 58 usable) and a high cube (about 76.3 CBM geometric, roughly 64 to 68 usable). On many Asia lanes the high cube is only a modest premium, sometimes on the order of USD 100 to 250 in a soft market, for about 12.7 percent more cube. Treat that premium as illustrative and re-quote it.",
      "Payload can reverse the cube logic. A common max gross is 30,480 kg. A 20ft tares less, so typical payload is about 28,200 kg against about 26,700 kg on a 40ft. Dense industrial cargo weight-outs in the smaller box and should not be forced into a 40ft to 'use the cube'. The road at destination may cap both well below the CSC plate. Those limits are in the [dimensions guide](/blog/shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide).",
      "SOLAS verified gross mass applies to the FCL you book. Method 2 is the packing-list total plus the tare on the plate. Accurate CBM still matters if you stay on LCL, because W/M is the invoice. The [packing list generator](/free-tools/packing-list-generator) is the worksheet for both.",
    ],
    exhibits: lclFclExhibits["When a 40ft or 40ft High Cube beats both LCL and a 20ft"],
  },
  {
    heading: "Five booking rules that keep the LCL to FCL switch honest",
    paragraphs: [
      "Five commercial rules stop the break-even from being a slide in a deck. Demand an itemized door-to-door or port-to-CFS quote with dollar caps. Measure pallets, not loose cartons. Price the 20ft, the 40ft, and the high cube on the same day. Check payload before you celebrate cube. And once the lane is regular and above a few cubic metres, buy FOB or FCA so you, not the supplier's consolidator, own the destination invoice.",
      "The third rule is where money hides in plain sight. Shippers compare LCL with a 20ft and forget that a high cube can absorb the growth of the purchase order for a small ocean difference. The fourth rule is where dense cargo hides. An 8 CBM shipment of tile is not an 8 W/M shipment. Run both checks before the booking note says LCL out of habit.",
    ],
    exhibits: lclFclExhibits["Five booking rules that keep the LCL to FCL switch honest"],
  },
  {
    heading: "Pre-booking checklist: measure, demand all-in, then book",
    paragraphs: [
      "The desk sequence is short because the arithmetic is not. Record pallet count, outer centimetres, gross kilograms, and whether anything is non-stackable. Convert that to billable W/M. Collect the LCL variable rate, the LCL fixed fees, and the 20ft and 40ft totals with bunker, peak, THC, and documents either inside the all-in or listed under it. Write the Incoterm with a named place.",
      "Then write the non-dollar line: exam sensitivity, damage history, and the free-time days after release. A cheap LCL rate with two days of CFS storage is not comparable to a 20ft with a week of terminal free time. Book only after those are on the same page. The [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) will take the numbers. It will not know that the cargo is glass unless you do.",
    ],
    exhibits: lclFclExhibits["Pre-booking checklist: measure, demand all-in, then book"],
  },
];

export const ltlAccessorialFeesLiftgateLimitedAccessTonuDetentionGuideFaqs: readonly BlogFaq[] = [
  {
    question: "What does TONU mean in trucking and LTL?",
    answer:
      "TONU means truck ordered not used. It is a cancellation or not-ready charge, illustratively USD 150 to 350, when the carrier has already dispatched a driver or the driver arrives and the freight is not tendered. It is a rules-tariff item, not a federal price. Cancel hours before the carrier's cutoff, and do not treat a same-morning cancellation as free.",
  },
  {
    question: "How much free time do I get before LTL detention starts?",
    answer:
      "There is no national free-time statute for LTL. Major US rules tariffs commonly allow 15 to 30 minutes on smaller shipments, then bill about USD 25 to 45 per 15 minutes. Truckload contracts more often start with about two hours. Write the minutes into the rate confirmation. If the driver arrived outside the appointment, ask for the in and out times before you pay detention.",
  },
  {
    question: "Can a carrier charge both residential and liftgate on the same shipment?",
    answer:
      "Yes, unless your addendum bundles them. Residential (or a residential zone) pays for the route and the street. Liftgate pays for the gate because there is no dock. Illustrative bands of USD 110 to 210 and USD 85 to 175 stack. Hold-at-terminal, where the consignee collects at the service centre, is the usual way to avoid both.",
  },
  {
    question: "What is the difference between inside delivery and white glove?",
    answer:
      "Inside delivery, on a standard LTL tariff, means the driver moves the pallet past the first doorway on the ground floor. It is not stairs, unpacking, or debris removal. White glove is a different product: often two people, placement, unpack, and haul-away, booked with a final-mile carrier. Do not write 'inside' on a BOL and expect white glove, and do not expect inside delivery to be included in a dock-to-dock rate.",
  },
  {
    question: "How do I avoid liftgate and residential fees?",
    answer:
      "Ship to a commercial dock that has a forklift, or select hold at terminal and let the consignee collect. Declaring the fees on the quote is the second-best option: you pay the contracted amount instead of the published tariff after the fact. A satellite photo of the door is how you know which of those you are actually booking.",
  },
  {
    question: "Why did the invoice include a notify-before-delivery fee?",
    answer:
      "A BOL instruction to call ahead, or a consignee who refuses an unscheduled arrival, is an appointment or notification item. Illustrative amounts are USD 35 to 85. If the dock is genuinely open, print the hours (for example Monday to Friday 08:00 to 16:00, no appointment) and delete the call-ahead sentence.",
  },
  {
    question: "Are these accessorial dollar amounts set by federal law?",
    answer:
      "No. Liftgate, limited access, detention, TONU, and reclass dollars live in the carrier rules tariff and your contract. What federal law does set is the time you have to contest the bill: 180 days from receipt under [49 U.S.C. 13710](https://uscode.house.gov/us/usc/119-149/t49/s13710/), with the claim procedure in [49 CFR Part 378](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-378).",
  },
  {
    question: "What is limited access if the address is a business?",
    answer:
      "Limited access is about whether a linehaul trailer can dock and leave safely, not about whether the consignee has a business licence. Strip malls, schools, hospitals, job sites, military gates, farms, and self-storage are commonly listed. A warehouse with a 48-inch dock usually is not. Match the invoice item to the tariff definition before you argue the word 'commercial'.",
  },
  {
    question: "What is the linear-foot or cubic-capacity rule?",
    answer:
      "Even a correct freight class can be set aside when the shipment takes a long run of floor or a large cube at low density. A common pattern is about 10 to 12 linear feet, or about 750 cubic feet under 6 pounds per cubic foot. The carrier then applies a minimum tied to space. At roughly six standard pallets, ask for a volume LTL or partial truckload quote instead of hoping the class tariff holds.",
  },
  {
    question: "How does a reclass fee relate to accessorials?",
    answer:
      "They share an invoice and they are different items. Reclass and weight-and-inspection come from pounds and inches that do not match the BOL. Liftgate and limited access come from the building. Fix density before pickup with the [freight class calculator](/free-tools/freight-class-density-calculator), and read the [NMFC density guide](/blog/nmfc-freight-class-density-chart-ltl-reclassification-guide) for the 13-sub scale. Fix the address on the quote so the service fees are discounted rather than discovered.",
  },
  {
    question: "Can I dispute an accessorial after I paid the invoice?",
    answer:
      "Yes, inside the 180 days from receipt of the bill. Payment is not itself a waiver of a timely overcharge claim. You will still need the POD (to show whether liftgate or inside delivery happened), the appointment log for detention, and the tariff item number. File the written claim under Part 378. Do not wait 180 days for the dimensioner photo. Ask for that in the first month.",
  },
];

export const ltlAccessorialFeesLiftgateLimitedAccessTonuDetentionGuideSections: readonly BlogSection[] = [
  {
    heading: "Why a dock-to-dock LTL quote is not the invoice you pay",
    paragraphs: [
      "A North American LTL base rate assumes a boring shipment. Both ends have a dock or a forklift. Receiving hours are open. The driver is not asked to call ahead. The pallet is a normal size, the weight and class on the bill of lading survive a laser and a floor scale, and nobody waits. The moment any of that is untrue, the rules tariff adds an accessorial.",
      "That is why a USD 320 quote becomes a USD 650 invoice without anyone 'changing the rate'. Liftgate, limited access, residential, an appointment, and a reclass are different products stacked on the linehaul. The dollars in this guide are illustrative 2026 tariff ranges. They are not a federal price list. Your carrier's item number controls the charge. The clock for fighting a wrong one is federal: 180 days from receipt under 49 U.S.C. 13710.",
      "The cheapest prevention on the classification half is to measure the wrapped pallet before tender. Use the [freight class calculator](/free-tools/freight-class-density-calculator) and the [NMFC guide](/blog/nmfc-freight-class-density-chart-ltl-reclassification-guide). The cheapest prevention on the service half is to declare the building honestly on the quote.",
    ],
    exhibits: ltlAccessorialExhibits["Why a dock-to-dock LTL quote is not the invoice you pay"],
  },
  {
    heading: "Master accessorial reference: what each fee actually buys",
    paragraphs: [
      "Read the fee as a definition first and a price second. Liftgate is the hydraulic gate because there is no dock. Limited access is a location the trailer cannot serve like a warehouse. Residential is a home or a residential zone, and it often stacks with the gate. Inside delivery is past the threshold, ground floor, pallet jack, not a furniture installation. An appointment or notify fee is the phone call or the window you required. Detention is minutes after free time. Reclass is the laser disagreeing with the BOL. Overlength is a long piece. Cubic capacity and linear foot are the rules that throw out the class tariff when you occupy too much trailer. Re-delivery is a closed door. TONU is a truck you ordered and did not use. Hazmat is regulated dangerous goods, with a possible limited-quantity exit that you have to confirm, not assume.",
      "Illustrative bands, which you must check against the rules tariff: liftgate USD 85 to 175, limited access USD 95 to 190, residential USD 110 to 210, inside delivery USD 125 to 300 or more, appointment USD 35 to 85, detention on the order of USD 75 to 125 per hour, reclass USD 100 to 400 plus the rate difference, overlength USD 75 to 250 from about 8 feet and higher past 12 feet, re-delivery USD 95 to 225, TONU USD 150 to 350, hazmat USD 45 to 95. Negotiating a cap is rational. Publishing these as if FMCSA set them is not.",
    ],
    exhibits: ltlAccessorialExhibits["Master accessorial reference: what each fee actually buys"],
  },
  {
    heading: "Worked Chicago to Dallas: declared accessorials versus the tariff penalty",
    paragraphs: [
      "A two-pallet shipment from Chicago to Dallas is quoted at USD 340 linehaul. The consignee is a strip-mall storefront with no dock. If liftgate and limited access are on the quote, a contracted pair might be USD 75 and USD 85. The invoice is USD 500. If they are discovered at the door, the carrier can strip the discount and bill the published items: illustratively USD 165 liftgate, USD 175 limited access, USD 65 notification, and USD 45 billing adjustment. The invoice is USD 790. The freight did not change. The disclosure did.",
      "The USD 290 gap is the cost of hoping the driver will not notice a missing dock. Declare the services, keep the contract price, and stop writing call-ahead instructions that create a third fee. This worked pair is a teaching invoice, not Old Dominion's or XPO's current page. Pull the item from the tariff named in your pricing agreement before you accuse anyone of a specific dollar.",
    ],
    exhibits: ltlAccessorialExhibits["Worked Chicago to Dallas: declared accessorials versus the tariff penalty"],
  },
  {
    heading: "Limited access: why a commercial address can still be billed",
    paragraphs: [
      "Shippers lose this argument because they define commercial as 'we invoiced a company'. The rules tariff defines it as a place a 53-foot combination can enter, turn, and dock without an escort or a special approach. Strip malls, downtown retail, construction sites, schools, churches, hospitals, farms, airports, prisons, military bases, self-storage, and many home-zoned offices fail that test. Trade shows and hotels often add an exhibition item on top.",
      "Before the quote, look at the door. If there is no dock and no paved apron a trailer can use, declare limited access. If there is also no forklift, declare liftgate. Declared fees keep the discount. Discovered fees reprice at the tariff. A Street View image of a real dock is also the exhibit you will want if the carrier codes a warehouse as residential by ZIP code habit.",
    ],
    exhibits: ltlAccessorialExhibits["Limited access: why a commercial address can still be billed"],
  },
  {
    heading: "Liftgate weight, platform depth, and the refusal trap",
    paragraphs: [
      "Paying for a liftgate does not make the pallet fit the gate. Standard LTL gates commonly rate around 2,500 to 3,000 pounds per handling unit. Some heavy-duty rail gates reach about 3,500 pounds, and only if that equipment was what you ordered. Platforms are often 48 to 60 inches deep. A crate longer than about 72 to 84 inches overhangs, and the driver can refuse it.",
      "Refusal is the expensive outcome. You then buy re-delivery, storage, and a different asset, which can be a straight truck or a flatbed. Check the longest side and the gross weight in the [freight class calculator](/free-tools/freight-class-density-calculator) before the BOL is cut. If the piece is both long and heavy, the right product may be volume LTL or a partial truckload, not a pup trailer with a gate.",
    ],
    exhibits: ltlAccessorialExhibits["Liftgate weight, platform depth, and the refusal trap"],
  },
  {
    heading: "Detention clocks: LTL minutes versus truckload hours",
    paragraphs: [
      "LTL free time is short because the network is built on many stops. For shipments under about 5,000 pounds, 15 to 30 minutes is a common tariff window. After that, carriers bill in 15-minute steps, on the order of USD 100 to 180 per hour. A truckload live load more often starts with about two hours. Neither figure is in the United States Code. Both belong in the rate confirmation so the dock supervisor is not surprised.",
      "The dispute is about the clock, not the existence of detention. Ask for arrival and departure from the ELD or the handheld. If the driver missed the window, the wait is not yours. If your team printed the BOL after check-in, the wait is yours. Stage wrapped, labelled freight before the truck is in the yard. Detention is one of the few accessorials the shipper can drive to zero without a contract amendment.",
    ],
    exhibits: ltlAccessorialExhibits["Detention clocks: LTL minutes versus truckload hours"],
  },
  {
    heading: "TONU, redelivery, and notify-before-delivery",
    paragraphs: [
      "Three fees show up when the plan changes and nobody tells the carrier in the way the tariff requires. TONU is the dispatched truck that does not haul. Cancel with the lead time in the rules, often several hours, not when the driver is at the guard shack. Re-delivery is a closed receiver, a refusal, or a missed appointment, plus storage while the freight sits. Notify-before-delivery is created by your own BOL sentence: 'driver must call 24 hours ahead' is an item, illustratively USD 35 to 85, even on a dock-to-dock move.",
      "Write hours that are true, a phone number that a person answers, and no call-ahead language unless you have priced the appointment. If the consignee really will refuse a walk-up, declare the appointment on the quote so it is the contracted fee and not a post-delivery surprise.",
    ],
    exhibits: ltlAccessorialExhibits["TONU, redelivery, and notify-before-delivery"],
  },
  {
    heading: "Inside delivery, white glove, and hold-at-terminal",
    paragraphs: [
      "Inside delivery is a narrow service. The driver brings a pallet jack across the threshold onto the ground floor. It does not include stairs, elevators as a guaranteed product, unpacking, or taking the packaging away. White glove is that larger job and is usually a different carrier. Mixing the words on a BOL is how a shipper pays an inside fee and still has an angry consignee who expected the carton opened in a third-floor office.",
      "Hold at terminal removes the last-mile pair entirely. The consignee collects from the carrier's service centre, where a forklift loads their vehicle. Illustrative residential plus liftgate at the high end of the bands is on the order of USD 195 to 385. If the consignee can make the trip, that avoidance is larger than most class discounts on a two-pallet shipment. Say so when you quote the customer a 'delivered' price.",
    ],
    exhibits: ltlAccessorialExhibits["Inside delivery, white glove, and hold-at-terminal"],
  },
  {
    heading: "Linear foot and cubic capacity: the silent re-rate",
    paragraphs: [
      "A perfect NMFC class does not protect six non-stackable pallets or a light crate that fills the nose of the trailer. Linear-foot and cubic-capacity items let the carrier leave the discounted class rate when you occupy about 10 to 12 linear feet, or about 750 cubic feet at a density under about 6 PCF. The replacement price is a minimum tied to floor, and the illustrative result is several hundred dollars, sometimes past USD 1,000. Thresholds differ by carrier. Read the item. Do not treat 750 cubic feet as a federal tripwire.",
      "The commercial exit is to change product before tender. Around six standard GMA pallets, 10 linear feet, or 5,000 pounds, ask for spot volume LTL or a partial truckload. Those quotes are built on space and weight. They do not depend on surviving a class audit and a capacity rule in sequence. The [accessorial and the density problem](/blog/nmfc-freight-class-density-chart-ltl-reclassification-guide) are related, but volume pricing is how you step off both.",
    ],
    exhibits: ltlAccessorialExhibits["Linear foot and cubic capacity: the silent re-rate"],
  },
  {
    heading: "Overlength handling units and how they stack with freight class",
    paragraphs: [
      "Length is billed as well as density. A handling unit at or beyond about 96 inches (8 feet) commonly triggers an overlength item, illustratively USD 75 to 250, with a sharp step around 12 feet (USD 250 to 550 in the same illustrative band) and another around 16 feet, where you may simply be on the wrong trailer. This 96-inch line is carrier practice. It is not a sentence in NMFC Docket 2025-1. The [density guide](/blog/nmfc-freight-class-density-chart-ltl-reclassification-guide) makes that distinction because shippers keep citing it as if it were the classification.",
      "The invoice order is class, then length, then a capacity rule if several long pieces eat the floor, then liftgate or limited access if the address needs them. Correcting the class does not waive the length item. Breaking a long piece into shorter crates, or moving the lane to volume LTL, is the structural fix. Measure the longest side, not the carton that sits in the middle of the skid.",
    ],
    exhibits: ltlAccessorialExhibits["Overlength handling units and how they stack with freight class"],
  },
  {
    heading: "The 180-day overcharge clock under 49 U.S.C. 13710",
    paragraphs: [
      "The statute that belongs in an LTL audit file is not a price. [49 U.S.C. 13710](https://uscode.house.gov/us/usc/119-149/t49/s13710/) requires a shipper to contest motor-carrier charges within 180 days of receiving the bill. [49 CFR Part 378](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-378) is the overcharge procedure, including acknowledgment and disposition steps. A 15 to 30 day internal target is how you get a credit while the terminal still has the photo. It is not the legal deadline.",
      "Build the file to the fee. Liftgate and inside delivery need a POD that shows the service. If the receipt is silent, the fee is the line to challenge. Detention needs arrival, departure, and the appointment. Residential and limited access need the building, not a speech about zoning words. Reclass needs the dimensioner certificate, your scale ticket, and the packing list. Ask for the tariff item number on every one of them. A fee with no item is an administrative markup.",
    ],
    exhibits: ltlAccessorialExhibits["The 180-day overcharge clock under 49 U.S.C. 13710"],
  },
  {
    heading: "Five-step invoice audit and annual accessorial caps",
    paragraphs: [
      "Audit in a fixed order. Compare every accessorial to the rate confirmation. Read the POD. Demand the dimensioner pack on any reclass. Challenge a residential or limited-access code with a photo of the dock. Then, if you tender real volume, negotiate caps on the three fees you actually incur. Illustrative targets such as liftgate at USD 65, limited access at USD 75, and free time extended from 15 to 30 minutes are negotiation openers, not medians.",
      "Track the leakage monthly: quoted accessorials versus billed accessorials, and reclass dollars versus shipments within half a PCF of a break. The second list is a measuring problem, fixed at the dock with the [freight class calculator](/free-tools/freight-class-density-calculator) and a [packing list](/free-tools/packing-list-generator) that records the inches you will defend. The first list is a quoting problem, fixed by declaring the building before the truck is dispatched.",
    ],
    exhibits: ltlAccessorialExhibits["Five-step invoice audit and annual accessorial caps"],
  },
];

export const nmfcFreightClassDensityChartLtlReclassificationGuideFaqs: readonly BlogFaq[] = [
  {
    question: "What changed under NMFC Docket 2025-1?",
    answer:
      "Effective 19 July 2025, NMFTA Disposition Bulletin 1371 moved a large set of general commodities onto a standard 13-sub density scale, Class 50 through Class 400. Items with special handling, stowability, or liability keep their own classes. The official lookup is ClassIT. The density breaks are published in the [NMFTA 13-sub FAQ](https://help.nmfta.org/hc/en-us/articles/38932132157979-NMFC-Changes-FAQ-Can-you-share-with-us-the-density-and-class-breaks-for-the-new-13-sub-structure) and the [bulletin PDF](https://nmfta.org/wp-content/media/2025/03/Disposition-Bulletin-1371-1.pdf).",
  },
  {
    question: "Do I include the pallet weight and height in PCF?",
    answer:
      "Yes. The carrier weighs and scans the handling unit from the floor to the highest point, including the pallet, the cap, and the wrap. Leaving out a 6-inch pallet or about 45 to 55 pounds of wood produces a PCF the inspection will not confirm. Use outermost inches and gross pounds.",
  },
  {
    question: "What is the cheapest NMFC freight class on the density scale?",
    answer:
      "Class 50, at 50 PCF and above, is the lowest class on the 13-sub scale. Class 400, under 1 PCF, is the highest on that scale. Class 500 and several numbers that are not density subs (including 77.5, 110, 150, and 200) still exist for commodities whose handling or liability is the classification, not the cube.",
  },
  {
    question: "How does FAK pricing work?",
    answer:
      "Freight All Kinds is a contract, not an NMFC item. A carrier or 3PL agrees to bill a band of classes as one class, for example classes 55 through 100 billed as 70. You are protected only inside the band. A reclass to 125 can fall out of the agreement and reprice the line. Read the exhibit before you assume FAK means 'no inspections'.",
  },
  {
    question: "What if two freight classes share one pallet?",
    answer:
      "Under mixed-article practice the carrier may rate the entire weight at the highest class on that handling unit. Put the high-class goods on their own pallet and give them their own weight and dimension line on the BOL. Do not shrink-wrap a Class 175 fixture on top of Class 70 parts and hope for an average.",
  },
  {
    question: "Can I dispute a reclass after I paid the invoice?",
    answer:
      "Yes, within 180 days of receiving the bill under [49 U.S.C. 13710](https://uscode.house.gov/us/usc/119-149/t49/s13710/). The procedure is [49 CFR Part 378](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-378). Send the dimensioner photo request, your scale ticket, and the packing list in the first two to four weeks. The legal window is longer than the practical window for getting the image.",
  },
  {
    question: "Is the 96-inch non-stackable rule part of the NMFC?",
    answer:
      "No. Treating a 'do not stack' pallet as if it were 96 inches tall, or charging a flat non-stackable fee, is carrier tariff practice. Docket 2025-1 does not set that height. On a 48 x 40 x 44 inch pallet at 650 pounds, plugging 96 inches drops density from about 13.3 PCF (Class 85) to about 6.1 PCF (Class 125). Price that risk before you put a cone on the pallet.",
  },
  {
    question: "How do I calculate PCF?",
    answer:
      "Cubic feet for one unit equal length times width times height in inches, divided by 1,728. PCF equals total gross pounds divided by total cubic feet. Combine pallets that are the same NMFC line. Do not combine different commodities and then average them. The [freight class calculator](/free-tools/freight-class-density-calculator) does this and flags a result within about 0.5 PCF of a break.",
  },
  {
    question: "Why did two inches of overhang change the class?",
    answer:
      "In the worked example, two 48 x 40 x 48 inch pallets at 1,300 pounds are 12.19 PCF, Class 85, only 0.19 PCF above the 12.0 floor. A laser at 51 x 43 x 49 inches produces 10.45 PCF, Class 92.5. The illustrative invoice add is a rate difference plus an inspection fee, on the order of USD 240 in the teaching case. The fee itself is the carrier's tariff, not an NMFTA charge.",
  },
  {
    question: "Does density replace the NMFC item number?",
    answer:
      "No. ClassIT still starts with the commodity. Docket 2025-1 changed how many of those items are rated once you know they are full-density items. If handling, stowability, or liability is special, the item's own class can override the PCF sub. The [classification FAQ](https://help.nmfta.org/hc/en-us/articles/32790591446427-NMFC-Classification-FAQs) is the short statement of those four characteristics.",
  },
  {
    question: "What should I do if my PCF is within 0.5 of a break?",
    answer:
      "Do not tender it and hope. Tighten the wrap, remove a loose cap, or restack to recover two or three inches, then re-weigh and re-measure. If you cannot recover the margin, print the next class on purpose. An honest higher class often costs less than a weight-and-inspection admin fee plus the same rate difference after delivery.",
  },
];

export const nmfcFreightClassDensityChartLtlReclassificationGuideSections: readonly BlogSection[] = [
  {
    heading: "What NMFC Docket 2025-1 changed on 19 July 2025",
    paragraphs: [
      "For years, LTL class meant finding an NMFC item and hoping the description matched the carton. Many of those items used an older density grid or a packaging note that a dock could not audit. Docket 2025-1, disposed in NMFTA Bulletin 1371 and effective 19 July 2025, moved general commodities that have no special handling, stowability, or liability characteristic onto one 13-sub density scale. Class 50 is the densest. Class 400 is the lightest on that scale.",
      "The gain is that a full-density item is a measurement, which you can reproduce. The cost is that carriers already owned overhead dimensioners and forklift scales, and a measurement is exactly what those machines invoice. A one-inch miss at your dock is now a different sub, plus a weight-and-inspection fee whose size is the carrier's tariff, not a number NMFTA publishes. The implementation note and ClassIT launch are on the [NMFTA news page](https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/).",
      "This guide rates freight the way the bulletin's density scale rates full-density items. It is not a substitute for looking up the item. If your commodity was not moved to full density, the old item still governs.",
    ],
    exhibits: nmfcDensityExhibits["What NMFC Docket 2025-1 changed on 19 July 2025"],
  },
  {
    heading: "The 13-sub density scale from Class 50 to Class 400",
    paragraphs: [
      "Density is pounds per cubic foot. Higher density, lower class, lower rate per hundredweight, all else equal. The breaks, as published with the 13-sub structure, run: 50 PCF and above is Class 50; 35 to under 50 is Class 55; 30 to under 35 is Class 60; 22.5 to under 30 is Class 65; 15 to under 22.5 is Class 70; 12 to under 15 is Class 85; 10 to under 12 is Class 92.5; 8 to under 10 is Class 100; 6 to under 8 is Class 125; 4 to under 6 is Class 175; 2 to under 4 is Class 250; 1 to under 2 is Class 300; under 1 is Class 400.",
      "The class number is not a linear price. A move from 85 to 92.5 is not '7.5 percent more freight'. It is whatever your tariff says those two classes cost on that lane. Use the table to know which side of a break you are on, then price the class. Commodity examples in the exhibit (steel, canned food, mattresses) are illustrations, not classifications. [Decoding density](https://nmfta.org/news/decoding-density-the-freight-factor-you-cant-afford-to-overlook/) is NMFTA's own short version of why the cube is the rating.",
      "Classes 77.5, 110, 150, 200, and 500 still exist off this ladder for freight whose story is fragility, value, or hazard rather than PCF. Do not force those items through the density calculator and call the result the class.",
    ],
    exhibits: nmfcDensityExhibits["The 13-sub density scale from Class 50 to Class 400"],
  },
  {
    heading: "Density, handling, stowability, and liability still all count",
    paragraphs: [
      "NMFTA's classification still has four characteristics: density, handling, stowability, and liability. Docket 2025-1 made density the scale for items that do not have a special answer on the other three. It did not repeal the other three. A dense crate of fragile optics or a hazardous material can carry a class the PCF table will not predict. The [classification FAQ](https://help.nmfta.org/hc/en-us/articles/32790591446427-NMFC-Classification-FAQs) is the citation for that sentence.",
      "The practical order is: find the item in ClassIT, ask whether handling, stowability, or liability takes it off pure density, and only then compute PCF to pick the sub. After the class exists, the carrier tariff can still add a non-stackable treatment, an overlength item, or an FAK bracket. Those are prices. They are not a second NMFC.",
    ],
    exhibits: nmfcDensityExhibits["Density, handling, stowability, and liability still all count"],
  },
  {
    heading: "The PCF formula a weight-and-inspection desk actually uses",
    paragraphs: [
      "Inspectors do not use the carton print on a spec sheet. They use the outermost inches of the unit as tendered, and the gross pounds on a scale. Cubic feet equal length times width times height in inches, divided by 1,728. PCF equals pounds divided by cubic feet. A 48 x 40 x 48 inch unit is 53.333 cubic feet. Two of them are 106.667. At 1,300 pounds that is 12.19 PCF.",
      "Same-commodity pallets on one BOL line are combined: total pounds over total cubic feet. Different commodities are separate lines. If you mix them on one wrapped pallet, mixed-article practice can rate every pound at the highest class. Include the pallet. A 6-inch deck and 45 to 55 pounds of wood are part of the unit. The [calculator](/free-tools/freight-class-density-calculator) will not deduct them, and neither will the terminal.",
    ],
    exhibits: nmfcDensityExhibits["The PCF formula a weight-and-inspection desk actually uses"],
  },
  {
    heading: "Worked example: two inches of overhang and a class jump",
    paragraphs: [
      "Two GMA pallets, each 48 x 40 x 48 inches and 650 pounds, look like Class 85. Combined density is 12.19 PCF, and Class 85 starts at 12.0. The margin is 0.19 PCF. Cartons then bulge an inch and a half past the pallet on the length and the width, and a cap adds an inch of height. The laser reads 51 x 43 x 49. Cubic feet rise from 106.67 to 124.37. Density falls to 10.45 PCF. Class 92.5 starts at 10.0 and runs to under 12.0. The class changed. The product did not.",
      "An illustrative invoice for that jump is a linehaul difference of about USD 115 plus a USD 125 inspection fee, USD 240 on two pallets. Quote those dollars as a teaching case. Your tariff will not match them, and NMFTA did not set them. What the arithmetic does establish is that a result 0.19 PCF above a floor is not a result you should tender. The calculator's half-PCF warning exists for this shipment.",
    ],
    exhibits: nmfcDensityExhibits["Worked example: two inches of overhang and a class jump"],
  },
  {
    heading: "The non-stackable 96-inch rule is carrier practice, not an NMFTA statute",
    paragraphs: [
      "A 'do not stack' cone, or a pyramid top that cannot take another pallet, is a stowability fact. What some US LTL tariffs do with that fact is a pricing choice: they calculate cube as if the pallet occupied 96 inches of trailer height, or they add a flat fee on the order of USD 125 to 225. Neither approach is a line in Bulletin 1371. Say so when you dispute, and also check whether your own cone invited the item.",
      "The math is severe. A 48 x 40 x 44 inch pallet at 650 pounds is 13.30 PCF, Class 85. Replace 44 with 96 and the same pounds occupy 106.667 cubic feet, which is 6.09 PCF, Class 125. You did not ship foam. You shipped a note that said the space above the freight was unsellable. If the product truly cannot be stacked, price Class 125 or the flat fee in the quote. If it can be stacked, do not mark it otherwise to be careful.",
    ],
    exhibits: nmfcDensityExhibits["The non-stackable 96-inch rule is carrier practice, not an NMFTA statute"],
  },
  {
    heading: "Mixed packaging, overlength, and FAK brackets",
    paragraphs: [
      "Three rules sit beside the density table and confuse people who just learned the 13 subs. Mixed packaging: two classes on one pallet can be billed entirely at the higher class. Split them. Overlength: a piece at about 8 feet often takes an extra item (illustratively USD 75 to 250, more past 12 feet) even when PCF is perfect. That length item is the [accessorial guide's](/blog/ltl-accessorial-fees-liftgate-limited-access-tonu-detention-guide) subject, and it stacks on the class rather than replacing it.",
      "FAK is the one that feels like protection. It is a band. 'Classes 55 through 100 billed as 70' means a reclass inside the band should not reprice you, and a reclass to 125 should. Pull the contract exhibit when the inspection invoice arrives. FAK does not stop the carrier from measuring. It stops some of those measurements from changing the rate.",
    ],
    exhibits: nmfcDensityExhibits["Mixed packaging, overlength, and FAK brackets"],
  },
  {
    heading: "Laser dimensioners and the half-PCF boundary",
    paragraphs: [
      "Terminal dimensioners bill the silhouette. Wrap tails, a bulging carton, pallet overhang, and a loose top cap are all cube. In the worked example the nominal pallet was already only 0.19 PCF above Class 92.5. An inch of cardboard was enough. A practical rule is to treat anything within 0.5 PCF of a break as the next class until you have recovered the inches.",
      "You will not beat the photo with a catalog page. You beat it by tendering a unit whose outermost points match what you declared, and by keeping your own photo of that unit on a scale with a tape in frame. The [packing list](/free-tools/packing-list-generator) should carry the same inches. If the documents disagree with each other, the laser wins by default.",
    ],
    exhibits: nmfcDensityExhibits["Laser dimensioners and the half-PCF boundary"],
  },
  {
    heading: "How to dispute a reclassification bill inside 180 days",
    paragraphs: [
      "Ask for the inspection certificate and the overhead image first. The inches on the invoice are a claim about a physical object. If the carrier cannot produce the image, the cube is unsupported. Then send your dock proof: scale ticket, tape in the photograph, and the packing list with net, gross, and outer size. If an FAK band covers the inspected class, say so with the contract page, not with a general complaint. If two commodities were lumped, show the split that should have been on the BOL.",
      "Do this in writing inside [49 CFR Part 378](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-378). The 180 days in [49 U.S.C. 13710](https://uscode.house.gov/us/usc/119-149/t49/s13710/) run from receipt of the bill, and payment does not by itself end a timely claim. The photograph is the piece that ages out first. Request it in the invoice week. There is no reliable public statistic that 'a quarter of W&I bills are wrong'. Some are wrong, and the ones that are wrong are the ones without a coherent photo. Argue those.",
    ],
    exhibits: nmfcDensityExhibits["How to dispute a reclassification bill inside 180 days"],
  },
  {
    heading: "ClassIT lookup versus a density calculator",
    paragraphs: [
      "ClassIT answers which NMFC item you have and whether Docket 2025-1 made it a full-density item. The [ZAFTYS freight class calculator](/free-tools/freight-class-density-calculator) answers what PCF you will tender and whether you are within half a PCF of a break, including a non-stackable height test. The packing list answers what you will show a billing desk six weeks later. None of the three replaces the other.",
      "Using the calculator as if it were ClassIT will mis-class a special-handling item. Using ClassIT without a tape will mis-class a full-density item. The dock needs both before the driver signs.",
    ],
    exhibits: nmfcDensityExhibits["ClassIT lookup versus a density calculator"],
  },
  {
    heading: "Five checks before the pallet leaves the dock",
    paragraphs: [
      "Match the cartons to the pallet footprint with no overhang. A GMA is 48 by 40 inches. An EUR is 1200 by 800 millimetres. They are not the same plan, which is why the [pallet guide](/blog/eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit) sits next to this one. Strap corners and cut film tails. Weigh the finished unit. Run PCF. If a cone or a pyramid top will invite a 96-inch tariff height, run that case too.",
      "If the result is within 0.5 PCF of a cheaper class below you, change the pallet. Two or three inches of empty headspace is the entire worked example. If you cannot change it, print the class you will actually be billed and skip the inspection admin fee.",
    ],
    exhibits: nmfcDensityExhibits["Five checks before the pallet leaves the dock"],
  },
  {
    heading: "What to do when density sits on a class cliff",
    paragraphs: [
      "A cliff is a choice, not a mystery. Recover inches by restacking or by removing a cap that is not product. Re-weigh, because true gross weight can lift PCF and invented weight will not survive the scale at the terminal. If the cliff remains, accept the next class on the BOL. If the shipment is large and light enough that class rating is the wrong product, price volume LTL before you argue about Sub 7 versus Sub 8.",
      "Then connect the invoice you are trying not to receive. A class jump often arrives beside liftgate or limited access because both problems are 'we did not describe the freight'. The [accessorial guide](/blog/ltl-accessorial-fees-liftgate-limited-access-tonu-detention-guide) is the other half of the same audit. Measure the pallet, declare the building, and the surprise invoice gets thinner from both ends.",
    ],
    exhibits: nmfcDensityExhibits["What to do when density sits on a class cliff"],
  },
];

export const oceanFreightSurchargesDecodedGriBafCafPssThcGuideFaqs: readonly BlogFaq[] = [
  {
    question: "What is a GRI in ocean shipping?",
    answer:
      "A general rate increase is a carrier's announced rise in the base freight rate on a trade, often timed around the 1st or the 15th of a month. It is an asking price. In a weak week it is commonly mitigated or withdrawn. There is no global statute that sets the dollar. Annual service contracts are often written to be exempt from spot GRIs. Confirm that in the contract, not in the announcement.",
  },
  {
    question: "What is the difference between BAF and LSS?",
    answer:
      "BAF, the bunker adjustment factor, tracks marine fuel. LSS, a low sulphur surcharge, was the recovery for burning fuel that meets the IMO sulphur cap. Many lines now fold that cost into a VLSFO-indexed BAF. If both appear on one invoice, ask which cost is in which line. [Maersk's surcharge glossary](https://www.maersk.com/support/glossaries/surcharge-definition) separates the labels. It does not authorise paying synonyms twice.",
  },
  {
    question: "Who pays terminal handling under FOB versus CIF?",
    answer:
      "Under FOB and FCA the seller pays origin THC and the buyer pays ocean freight plus destination THC. Under ordinary CIF or CFR the seller pays origin THC and ocean freight, and the buyer still pays destination THC and the delivery order unless the sales contract says the freight is landed or liner-out. Incoterms allocate the invoice. They do not cap it. The matrix is in the [Incoterms 2020 guide](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide).",
  },
  {
    question: "Can a small shipper negotiate surcharges?",
    answer:
      "You will not move a port's crane tariff or a customs filing fee. You can refuse a second bunker line when BAF already tracks low-sulphur fuel, challenge a document fee with no tariff item, and compare all-in NVOCC quotes so a softened GRI or PSS is captured. A PSS cap or a GRI exemption is a service-contract conversation and needs volume. Spot cargo should not pretend to have one.",
  },
  {
    question: "Why does an ocean quote expire every 14 days?",
    answer:
      "Spot capacity, blank sailings, and bi-monthly announcements move faster than a quarterly contract. Forwarders answer with 14 to 30 day validity. The date that matters is the anchor: gate-in, or on-board / ETD. A quote that does not name the anchor is not comparable to one that does, especially in the last few days of a month when a GRI is dated the 1st.",
  },
  {
    question: "Do ocean surcharges increase import duty?",
    answer:
      "Where duty is on a CIF-style value, yes. Freight, BAF, PSS, LSS, and a GRI that you actually paid become part of the value, and VAT or GST is then assessed on value plus duty. In the United States, ad valorem duty is generally on the transaction value of the goods, so international freight sits outside that base. Harbor maintenance and merchandise processing fees still apply on the ocean entry. Put freight and insurance on separate invoice lines so the broker does not guess.",
  },
  {
    question: "What is THC?",
    answer:
      "Terminal handling is the charge for the crane, the yard, and the gate at origin (OTHC) or destination (DTHC). It is often missing from an 'ocean only' spot quote and then appears on the arrival notice. Illustrative planning bands are about USD 250 to 550 per container per side. The port tariff is a pass-through. A forwarder markup on top of the port tariff is the part to audit.",
  },
  {
    question: "What is the difference between PSS and BAF?",
    answer:
      "PSS is a peak season or disruption surcharge. It prices scarce space. BAF prices fuel. A Cape routing or a holiday peak can produce a PSS while bunker is unchanged. Cap them separately if you sign a contract. Rolling both into one unnamed 'surcharge' is how audits fail.",
  },
  {
    question: "What are AMS, ENS, and ACI?",
    answer:
      "They are advance manifest filings: AMS for US Customs, ENS (including ICS2) for the EU, ACI for Canada. They are typically once per bill of lading, illustratively about USD 30 to 45, not once per container. Three boxes on one bill should not triple the filing fee. ISPS, the port-security recovery, is a different and usually smaller line.",
  },
  {
    question: "Does EU ETS replace BAF?",
    answer:
      "No. ETS is a carbon-allowance pass-through on voyages that touch the EU. BAF is fuel. You can be invoiced for both. Ask for the worksheet behind an ETS line: which tonnes, which allowance price, and which trade factor. A round number with no factors is a markup. The illustrative band in this guide is about USD 45 to 140 per 40ft and will go stale. Re-quote it.",
  },
  {
    question: "How should I compare two forwarders?",
    answer:
      "Add base ocean, BAF, LSS or EBS, PSS, GRI, ETS, both THCs, ISPS, filing, and documentation. Per-container lines multiply by the box count. Per-bill lines do not. The [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) is where that total meets duty. A lower base rate that loses the addition is the worked Shenzhen to Hamburg case in this guide: USD 2,150 became USD 3,690, and the higher all-in was cheaper.",
  },
];

export const oceanFreightSurchargesDecodedGriBafCafPssThcGuideSections: readonly BlogSection[] = [
  {
    heading: "Why a base ocean rate is not an all-in quote",
    paragraphs: [
      "A figure in the subject line of a forwarder's email is the base ocean rate, or sometimes an all-in that is not actually all-in. Carriers unbundle fuel, peak space, currency, terminal lifts, port security, emissions, and paperwork. On a 40ft those lines routinely add a large fraction of the base. There is no single statute that says they must, and no statute that says they must equal any particular dollar. The audit is the addition.",
      "Build every quote as three blocks: the base, the trade surcharges (BAF, LSS, EBS, PSS, GRI, CAF, and ETS where a voyage touches the EU), and the terminal and filing block (origin THC, destination THC, ISPS, AMS or ENS or ACI, VGM admin, documentation, delivery order). If a line is inside the all-in, say so. If it is excluded, price it. Then compare totals. The [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) is the place those totals meet duty and, if you are near the LCL band, the [LCL versus FCL break-even](/blog/lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide).",
      "Every range below is an illustrative 2024 to 2026 market band for teaching the shape of an invoice. Re-price the sailing. Do not paste this page into a customer quotation.",
    ],
    exhibits: oceanSurchargesExhibits["Why a base ocean rate is not an all-in quote"],
  },
  {
    heading: "GRI, PSS, BAF, EBS, LSS, and CAF in plain language",
    paragraphs: [
      "GRI is a general increase in the base rate on a trade. PSS is a temporary charge for peak or disrupted capacity. They are both about the freight rate's level, and they are not fuel. BAF is the bunker adjustment, usually indexed to a marine fuel basket. EBS is an emergency bunker line that appears when someone does not want to wait for the quarterly BAF. LSS is the low-sulphur adder associated with the IMO sulphur cap. CAF is a currency adjustment when the tariff currency moves against the currency you pay.",
      "[Maersk's glossary](https://www.maersk.com/support/glossaries/surcharge-definition) is a clean public definition set for the bunker and terminal words. Chartering glossaries use GRI and CAF in the same plain sense: a general rise in freight, and a currency factor. Amounts differ by trade and by month. Illustrative 40ft bands used only for scale are GRI USD 200 to 1,000, PSS USD 250 to 1,500, BAF USD 180 to 650, EBS USD 100 to 350, LSS USD 50 to 180, and CAF on the order of 2 to 8 percent of base. A contract can exempt a GRI, cap a PSS, and tie BAF to a named index. It should also say that EBS and a separate LSS are not billed on top of a VLSFO BAF that already contains the sulphur cost.",
    ],
    exhibits: oceanSurchargesExhibits["GRI, PSS, BAF, EBS, LSS, and CAF in plain language"],
  },
  {
    heading: "Terminal, security, and filing fees: THC, ISPS, AMS, ENS, and VGM",
    paragraphs: [
      "Terminal handling is the crane, the yard, and the gate. Origin and destination are separate invoices, and spot 'ocean only' quotes leave both out. Illustrative side costs are about USD 250 to 550 per container. ISPS is the small security recovery, often USD 15 to 35. Advance manifest filings (US AMS, EU ENS, Canada ACI) are usually once per bill of lading, about USD 30 to 45. A VGM administration fee of USD 15 to 35 is not the SOLAS duty to declare weight. It is a forwarder's keystroke. Congestion surcharges, when published, are temporary and should name a port and a date.",
      "The port's number is a pass-through. The forwarder's 'documentation' and 'delivery order' lines are where markup hides, illustratively tens to low hundreds of dollars per bill. Ask which of those match a carrier or terminal tariff item and which are the forwarder's own. The [demurrage guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide) starts when this paperwork is late, because free time does not care that the delivery order was slow.",
    ],
    exhibits: oceanSurchargesExhibits["Terminal, security, and filing fees: THC, ISPS, AMS, ENS, and VGM"],
  },
  {
    heading: "Worked Shenzhen to Hamburg quote: low base versus true all-in",
    paragraphs: [
      "Two forwarders, one 40ft high cube, FOB Shenzhen, buyer paying destination. Forwarder A offers USD 2,150 base. Add an illustrative BAF of USD 420, LSS plus ETS of USD 195, PSS of USD 400, Hamburg THC of USD 360, and ISPS, ENS, and documents of USD 165. The buyer pays USD 3,690. Forwarder B offers USD 2,950 all-in including BAF, LSS, and PSS, then USD 340 destination THC and USD 110 of filing and documents. The buyer pays USD 3,400.",
      "The lower headline was USD 290 more expensive. That reversal is the whole point of normalising quotes. Run the winner through duty in the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) before you call it the landed winner. These dollars are a teaching invoice. They are not a Hamburg tariff and not a prediction of next month's PSS.",
    ],
    exhibits: oceanSurchargesExhibits["Worked Shenzhen to Hamburg quote: low base versus true all-in"],
  },
  {
    heading: "How announced GRIs, peak season, and bunker formulas move",
    paragraphs: [
      "Spot quotes die quickly because the inputs move. Carriers often announce GRIs effective on the 1st and the 15th. Treat the announcement as an ask. If the ships are not full, part of it disappears before sailing, and a booking confirmation that still shows the full GRI is what you challenge, not the press release. This guide does not claim that every trade must file the increase with the US Federal Maritime Commission on a 30-day clock. Trades differ. The discipline that does not differ is: no anchor date, no quote.",
      "BAF should name an index, a review calendar, and a rule about emergency add-ons. PSS should name a season or a disruption and an end. A low-sulphur story belongs in one place. If BAF is already on VLSFO, an extra LSS or EBS needs a sentence that explains the cost it covers. 'Standard surcharge' is not that sentence. Validity of 14 to 30 days is normal. Rolling a spot quote for 90 days without a contract is how you discover the next announcement the hard way.",
    ],
    exhibits: oceanSurchargesExhibits["How announced GRIs, peak season, and bunker formulas move"],
  },
  {
    heading: "EU ETS and low-sulphur costs are pass-throughs, not a second base rate",
    paragraphs: [
      "Two regulatory costs show up as line items and get mistaken for commercial GRIs. Low-sulphur fuel is the IMO 2020 context: a global cap and a tighter cap in emission control areas. Carriers recover it inside BAF or as LSS. EU ETS is different. It is an allowance cost on maritime emissions for voyages that touch the European Union, with the covered share phased in across 2024, 2025, and 2026, and with a different treatment of intra-EU voyages versus voyages that only enter or leave. The invoice line is the carrier's allocation of that cost to your box.",
      "Ask for the factors. A transparent ETS line in an illustrative band of about USD 45 to 140 per 40ft can be a real pass-through. The same round number with no tonnes and no allowance price is indistinguishable from margin. Do not net it against BAF in your head. Fuel and carbon are both real, and both belong on the all-in, labelled.",
    ],
    exhibits: oceanSurchargesExhibits["EU ETS and low-sulphur costs are pass-throughs, not a second base rate"],
  },
  {
    heading: "Who pays which surcharge under Incoterms 2020",
    paragraphs: [
      "Surcharge arguments at destination are usually Incoterm arguments. [ICC Incoterms 2020](https://library.iccwbo.org/clp/clp-incoterms.htm?AGENT=ICC_HQ) put origin THC with the seller on FOB, FCA, CIF, and CFR. They put ocean freight, BAF, PSS, GRI, and an ETS line with the buyer on FOB and FCA, and with the seller on CIF and CFR. Destination THC and the delivery order stay with the buyer on ordinary FOB and on ordinary CIF. 'CIF landed' is extra contract language. It is not hiding inside the three letters.",
      "DAP carries the seller's freight cost to the named place and usually leaves duty with the buyer. DDP, used as written, includes duty. For a container, FCA matches the cost split people mean when they say FOB. Write the named port or address and the year of the rules. The [Incoterms guide](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide) is the longer version. The [commercial invoice generator](/free-tools/commercial-invoice-generator) is where the named place should appear so the broker and the forwarder are not guessing.",
    ],
    exhibits: oceanSurchargesExhibits["Who pays which surcharge under Incoterms 2020"],
  },
  {
    heading: "Gate-in date versus on-board date: the rate-validity trap",
    paragraphs: [
      "A quote valid through 31 August and a GRI effective 1 September can produce two invoices for the same container. If the box gates in on 29 August and the vessel sails on 2 September, a gate-in validity holds the August rate. An on-board or ETD validity takes the September increase. An illustrative USD 600 GRI is the entire argument. Nothing in that story requires you to call gate-in an FMC mandate. It is a definition you failed to ask for.",
      "In the last five days of a month, the booking email should ask which anchor applies, and the answer should be in writing. A phone assurance does not survive the arrival notice. Copy the question. Then book.",
    ],
    exhibits: oceanSurchargesExhibits["Gate-in date versus on-board date: the rate-validity trap"],
  },
  {
    heading: "Per-container fees versus per-bill-of-lading fees",
    paragraphs: [
      "Ocean freight, BAF, PSS, and THC are per container. AMS, documentation, and the delivery order are typically per bill of lading. Three 40ft boxes on one master bill should pay three ocean freights and one filing fee. Tripling USD 35, USD 75, and USD 95 of paperwork is a USD 410 error on a single invoice in the illustrative prices used here. It is also an easy error, because the invoice layout looks like every line is per box.",
      "Mark the basis in your comparison sheet before you add. If the forwarder issued three house bills for three boxes that could have moved on one, you may be buying three documentation stacks on purpose. Sometimes that is required by the letters of credit. Often it is not.",
    ],
    exhibits: oceanSurchargesExhibits["Per-container fees versus per-bill-of-lading fees"],
  },
  {
    heading: "Do surcharges increase import duty? It depends on the valuation basis",
    paragraphs: [
      "A PSS dollar is not automatically a duty dollar. In CIF-duty systems, including the EU, the UK, India, and much of Asia-Pacific practice, international freight and insurance enter the customs value, and VAT or GST is charged on value plus duty. BAF, LSS, PSS, and a GRI you paid are freight. They belong in that build. In the United States, ad valorem duty generally follows the transaction value of the goods, and international freight stays outside it. You still plan the 0.125 percent harbor maintenance fee and the merchandise processing fee, with its minimum and maximum.",
      "Separate the lines on the commercial invoice. A single 'CIF amount' with freight buried in the goods price is how a broker either over- or under-declares. The [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) will show the per-unit effect once you tell it which duty base you are in. This chapter will not replace the entry.",
    ],
    exhibits: oceanSurchargesExhibits["Do surcharges increase import duty? It depends on the valuation basis"],
  },
  {
    heading: "Five checks before you accept a forwarder quote",
    paragraphs: [
      "Roll ocean freight, BAF, LSS, PSS, and ETS into one comparable ocean number, and list origin THC, destination THC, and per-bill documents beside it. Mark each local line as per container or per bill. If you have a contract, negotiate GRI treatment and a PSS cap explicitly. Spot volume does not get those clauses by optimism. Check the conversion when destination THC is billed in euros or pounds on a dollar invoice. A few percent of quiet FX sits on top of CAF often enough to matter.",
      "Read free time in the same email. A rate that is USD 150 cheaper and gives four days of demurrage instead of a longer combined free-time bank can lose as soon as the box waits for a truck. The [demurrage guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide) is the clock. This guide is the rate. Book only when both have been read.",
    ],
    exhibits: oceanSurchargesExhibits["Five checks before you accept a forwarder quote"],
  },
  {
    heading: "Pair the rate audit with free time and landed cost",
    paragraphs: [
      "A surcharge glossary is unfinished until it becomes a number you can accept. Normalise the quote. If the cube is small, test LCL against a 20ft, because the destination stack is a different animal and the break-even moves when fixed fees move. Add duty on the correct valuation basis. Then add the cost of time: demurrage inside the terminal, detention outside it, and per diem on the equipment.",
      "That sequence is the international version of reading an invoice before you argue with it. The tools are the [landed-cost calculator](/free-tools/landed-cost-lcl-fcl-calculator) and, for the weight declaration that sits next to these fees, the [packing list generator](/free-tools/packing-list-generator). The sibling posts are the [Incoterms guide](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide) and the [demurrage guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide). Use them as one file, not as four bookmarks.",
    ],
    exhibits: oceanSurchargesExhibits["Pair the rate audit with free time and landed cost"],
  },
];

export const shippingContainerDimensions20ft40ftHc53ftDryVanGuideFaqs: readonly BlogFaq[] = [
  {
    question: "How many pallets fit in a 20ft versus a 40ft container?",
    answer:
      "On a straight single tier, plan about 11 EUR pallets (1200 x 800 mm) or 10 US GMA pallets (48 x 40 in) in a 20ft, and about 23 to 25 EUR or 20 GMA in a 40ft, with a pinwheel sometimes adding one GMA. A 40ft high cube has the same floor and a taller door, so double-stacking is a height question, not a floor question. These are patterns, not guarantees. Model the load in the [container and pallet calculator](/free-tools/container-pallet-load-calculator) and read the [pallet footprint guide](/blog/eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit).",
  },
  {
    question: "Can you double-stack pallets in a 40ft high cube?",
    answer:
      "Often, if each loaded pallet including the wooden deck is about 127 cm (50 in) or less, the goods can take the weight, and the pair still clears a door of about 2.58 m with a margin. A 40ft standard door is about 2.28 m, which stops most double stacks. In the worked 600-carton example, a three-layer pallet was already too tall to double-stack in the high cube, and the win came from a sixth single-tier layer instead.",
  },
  {
    question: "Why does a 53ft dry van hold more pallets than a 40ft?",
    answer:
      "Length and width. A typical 53ft internal is about 16.0 m long and about 2.54 m (100 in) wide, against about 12.03 m and 2.35 m (92.5 in) for a 40ft. Two 48-inch GMA pallets side by side need 96 inches, which fits the van and does not fit the container. Plan 26 GMA straight or about 30 pinwheeled, against about 20 in the ocean box. The 53ft is domestic equipment. It is not an ISO container you can book on a vessel.",
  },
  {
    question: "Why does a 20ft often have a higher payload than a 40ft?",
    answer:
      "Many dry boxes share a maximum gross around 30,480 kg. A 20ft tares less, often near 2,280 kg against near 3,750 kg for a 40ft, so the payload difference is about 1,500 kg (about 28,200 kg versus about 26,700 kg). Those are typical plates. The stainless CSC plate on the left-hand door of the actual box is the number that counts, and the destination road limit may be lower than either plate.",
  },
  {
    question: "What is the maximum legal cargo weight for a 40ft on US highways?",
    answer:
      "The federal gross cap for a standard interstate combination is 80,000 pounds, and axle groups must satisfy the [Federal Bridge Formula](https://ops.fhwa.dot.gov/freight/publications/brdg_frm_wghts/index.htm). After a tractor and a tandem chassis, a common planning cargo weight is about 43,500 to 44,000 pounds (about 19.7 to 20.0 tonnes). That is not the CSC payload. Heavier moves need a different chassis and state permits, or a transload. Do not treat 44,000 pounds as a permit.",
  },
  {
    question: "What is the difference between a 40ft standard and a 40ft high cube?",
    answer:
      "Length and width match, about 12.03 m by 2.35 m. The high cube is about 30 cm taller inside (about 2.69 m versus 2.39 m) and about 30 cm taller at the door (about 2.58 m versus 2.28 m). Geometric volume goes from about 67.7 CBM to about 76.3 CBM. The door, not the extra cube in a brochure, is why tall freight needs the high cube.",
  },
  {
    question: "Are these internal dimensions exact for every container?",
    answer:
      "No. [ISO 668:2020](https://www.iso.org/standard/76912.html) classifies external dimensions and ratings. Internal millimetres are carrier and manufacturer nominals. The figures here follow typical publications such as the [Hapag-Lloyd specification](https://www.hapag-lloyd.com/content/dam/website/downloads/press_and_media/publications/15211_Container_Specification_engl_Gesamt_web.pdf). Expect about a centimetre or two and about 150 kg of tare variation. Read the CSC plate before a heavy load.",
  },
  {
    question: "Why did a crate that fit the ceiling jam in the door?",
    answer:
      "On a typical standard box the ceiling is about 2.39 m and the door opening is about 2.28 m. A crate built to 2.34 m lives under the roof and does not enter. Design to the door, and leave a little height for forklift tilt. High cube moves that door up to about 2.58 m. Width has the same trap: internal width near 2.35 m and door width near 2.34 m do not allow a crate at 2.35 m.",
  },
  {
    question: "What is SOLAS VGM and which method should I use?",
    answer:
      "Verified gross mass is the packed container's weight, required before loading under SOLAS. [MSC.1/Circ.1475](https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/MSC.1%20Circ.1475.pdf) describes Method 1 (weigh the packed container and remove the vehicle tare) and Method 2 (weigh all contents, packaging, and dunnage, and add the container tare). Method 2 is a packing-list exercise. Use the [packing list generator](/free-tools/packing-list-generator) so net, gross, and cube match the declaration. The carrier cutoff is before the crane, not when the truck arrives at the dock.",
  },
  {
    question: "When should I transload a 40ft into a 53ft instead of sending the ocean box inland?",
    answer:
      "When several light high cubes are moving to an inland US point and two domestic vans can absorb three ocean boxes of usable cube, you drop an inland leg and you return the carrier's equipment at the port. Intact rail inland still wins for one or two heavy boxes where transload labour costs more than the dray. If the ocean box is over the US road gross, transload, a tri-axle with a permit, or a split are the options. Price them before sailing. Per-diem consequences are in the [demurrage guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide).",
  },
  {
    question: "Does a 45ft high cube follow the same rules?",
    answer:
      "It is a real ISO-family box with a typical internal length near 13.55 m, the same width as a 40ft, high-cube height, and about 86 CBM geometric. Floor counts rise (about 27 EUR is a planning figure). Many inland terminals and chassis pools will not take it. A booking that confirms a 40ft high cube is not a 45ft. Ask the carrier, then read that box's plate.",
  },
];

export const shippingContainerDimensions20ft40ftHc53ftDryVanGuideSections: readonly BlogSection[] = [
  {
    heading: "Why the nominal 20ft and 40ft names fail at the dock",
    paragraphs: [
      "The number on the booking is an external series name. [ISO 668:2020](https://www.iso.org/standard/76912.html) classifies Series 1 containers by those external dimensions and by their ratings. The freight cares about three different measurements: the internal box, the rear door opening, and the CSC plate. Corrugated walls, a timber floor, corner castings, and the door header consume the difference. Planning a crate to the word '40ft' is how export docks discover a unit that will not enter.",
      "Use carrier nominals to plan, and the plate on the allotted box to finish. The tables in this guide follow typical figures of the kind published in the [Hapag-Lloyd container specification](https://www.hapag-lloyd.com/content/dam/website/downloads/press_and_media/publications/15211_Container_Specification_engl_Gesamt_web.pdf). Another line can differ by a centimetre or two and by roughly 150 kg of tare. That is normal. It is also why a drawing that uses the last millimetre of a brochure is not a load plan.",
    ],
    exhibits: containerDimsExhibits["Why the nominal 20ft and 40ft names fail at the dock"],
  },
  {
    heading: "Typical internal dimensions: ISO 668 ratings versus carrier nominals",
    paragraphs: [
      "For planning, a 20ft dry is about 5.90 x 2.35 x 2.39 m inside, a door near 2.34 x 2.28 m, about 33.2 CBM, tare near 2,280 kg, payload near 28,200 kg. A 40ft dry matches the height and width at about 12.03 m long, about 67.7 CBM, tare near 3,750 kg, payload near 26,700 kg. A 40ft high cube keeps the length and width and raises internal height to about 2.69 m and the door to about 2.58 m, about 76.3 CBM, tare near 3,940 kg, payload near 26,500 kg. A 45ft high cube is about 13.55 m long and about 86 CBM when a carrier actually offers it.",
      "A 53ft US dry van is about 16.00 x 2.54 x 2.79 m and about 113.6 CBM, with a door near 2.50 x 2.74 m. It is not in the ISO ocean series. Its weight limit is a highway limit. Imperial equivalents are in the exhibit for people cutting lumber and crates in inches. Usable cube is lower than geometric cube once pallets and bracing exist. The [pallet calculator](/free-tools/container-pallet-load-calculator) is how you stop using 33.2 and 67.7 as if they were loadable.",
    ],
    exhibits: containerDimsExhibits["Typical internal dimensions: ISO 668 ratings versus carrier nominals"],
  },
  {
    heading: "The rear door opening is lower than the internal ceiling",
    paragraphs: [
      "The usual export failure is a crate designed to the ceiling. On a standard 20ft or 40ft the internal height is about 2.39 m and the door is about 2.28 m. Eleven centimetres of header and locking gear are enough to stop a 2.34 m crate that would have stood under the roof. A practical loaded height, with tilt, is closer to 2.22 m. High cube moves the ceiling to about 2.69 m and the door to about 2.58 m, so a practical loaded height near 2.52 m is what actually changes the product you can ship, including a pair of pallets around 125 cm.",
      "Width has the same shape. Internal width near 2.35 m and door width near 2.34 m mean a single crate should be planned under about 2.28 m if a forklift still has to steer it through corrugated walls. Two pallets side by side is a footprint problem, not a hope. Measure the door you have, not the ceiling you read.",
    ],
    exhibits: containerDimsExhibits["The rear door opening is lower than the internal ceiling"],
  },
  {
    heading: "Pallet floor counts: EUR, GMA, and pinwheel patterns",
    paragraphs: [
      "Straight-in, single tier: about 11 EUR (1200 x 800 mm) or 10 GMA (48 x 40 in) on a 20ft floor, and about 23 to 25 EUR or 20 GMA on a 40ft floor. A pinwheel sometimes makes 21 GMA in the 40ft. The high cube does not add floor positions. It adds the chance to double-stack if each pallet, deck included, is about 127 cm or less and the goods can bear the load. A 53ft, because it is wider, takes two GMA pallets abreast: about 26 straight and about 30 pinwheeled, or about 33 to 34 EUR.",
      "Overhang, dunnage, and bracing delete positions. So does mixing EUR and GMA in one box. The counts are ranges for that reason, which is the correction this guide owes anyone who was told 'exactly 21'. Confirm the pattern in the [calculator](/free-tools/container-pallet-load-calculator) and the footprints in the [EUR and GMA guide](/blog/eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit). If any of this freight might stay LCL, the usable CBM also feeds the [break-even guide](/blog/lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide).",
    ],
    exhibits: containerDimsExhibits["Pallet floor counts: EUR, GMA, and pinwheel patterns"],
  },
  {
    heading: "CSC plate payload versus the weight the road will actually allow",
    paragraphs: [
      "A container can be legal on the ship and illegal on the highway. Typical CSC payloads near 26,500 to 28,200 kg are not US road payloads. The federal gross for a standard interstate combination is 80,000 pounds, and axle groups have to satisfy the [Bridge Formula](https://ops.fhwa.dot.gov/freight/publications/brdg_frm_wghts/index.htm). After tractor and chassis, planners often have about 44,000 pounds (about 20 tonnes) of cargo on a 40ft, and sometimes less on a 20ft unless the chassis is built for it. States issue overweight permits. They are not included in the ocean rate.",
      "Europe's heavy combinations, often discussed around 40 to 44 tonnes gross, can take more of the CSC payload than a US five-axle rig, and the legal gross is national. The exhibit's EU column is a planning band, not a permit. If you are loading ceramic tile or resin toward a US port, do the road test before the factory fills the box. A 25,000 kg 40ft can be on the order of 11,000 pounds over a standard US combination and then needs a tri-axle and a corridor permit, or a split into domestic vans.",
    ],
    exhibits: containerDimsExhibits["CSC plate payload versus the weight the road will actually allow"],
  },
  {
    heading: "Why a 20ft often carries more cargo weight than a 40ft",
    paragraphs: [
      "Start from a shared maximum gross, commonly 30,480 kg (67,200 lb). Subtract tare. A lighter 20ft, often near 2,280 kg empty, keeps about 28,200 kg of payload. A 40ft near 3,750 kg empty keeps about 26,700 kg. The high cube is a little heavier and a little lower on payload. The smaller box wins on weight by about 1,500 kg because there is less steel, not because the ship treats it as a heavier object.",
      "That arithmetic is why dense freight should be offered a 20ft even when the cube looks like a 40ft conversation, and why 'the 40ft is always the better box' is wrong for steel, tile, and machinery. It is also incomplete, because the road limit in the previous chapter can cap the 20ft below its handsome CSC payload. Read MAX GROSS and TARE on the plate of the box you were given. Brochure tare is the plan. The stamp is the limit. Then file VGM from those same numbers.",
    ],
    exhibits: containerDimsExhibits["Why a 20ft often carries more cargo weight than a 40ft"],
  },
  {
    heading: "Worked plan: 600 cartons in a 40ft standard versus a 40ft high cube",
    paragraphs: [
      "Six hundred cartons, each 60 x 40 x 40 cm and 18 kg, are 57.6 CBM and 10,800 kg. On an EUR pallet of 120 x 80 cm you place four cartons per layer. Five layers plus a 14.4 cm pallet are 214.4 cm, which passes a standard door near 228 cm, at 20 cartons per pallet. Twenty-four pallets is the realistic floor. That is 480 cartons. One hundred and twenty cartons stay behind. You cannot double-stack a shorter pallet either: three layers plus the deck are 134.4 cm, and two of those are 268.8 cm, over both the standard door and the high-cube door.",
      "The high cube's door near 258 cm takes six layers on one tier: 254.4 cm, 24 cartons per pallet, 600 cartons on about 25 pallets. Cargo plus pallets is 11,425 kg, about 43 percent of a 26,500 kg payload. This shipment cubes out. It does not weight out. Booking the cheaper standard box does not save money if the leftover 120 cartons need a second move. Model your own carton, including a rotation, in the [pallet calculator](/free-tools/container-pallet-load-calculator) before you accept a standard-cube rate that looks USD 150 cheaper.",
    ],
    exhibits: containerDimsExhibits["Worked plan: 600 cartons in a 40ft standard versus a 40ft high cube"],
  },
  {
    heading: "The 45ft high cube, and when a carrier will not offer it",
    paragraphs: [
      "A 45ft high cube adds length, not a new width and not a taller door than a 40ft high cube. Typical internals near 13.55 x 2.35 x 2.69 m and about 86 CBM support a planning count around 27 EUR pallets. Payload on a typical plate can sit near 27.6 tonnes and is still subject to the road. The catch is availability. Some strings, terminals, and inland chassis pools do not handle 45ft. If the booking confirmation says 40ft high cube, that is the box that will arrive.",
      "Do not draw a 45ft load plan against a 40ft rate. Ask, get the equipment code in writing, then read the plate on the unit. The extra floor is real when the equipment is real.",
    ],
    exhibits: containerDimsExhibits["The 45ft high cube, and when a carrier will not offer it"],
  },
  {
    heading: "The 53ft dry van is North American domestic equipment, not an ISO box",
    paragraphs: [
      "A 53ft dry van does not sail as a substitute for a 40ft. It is the trailer that runs US and Canadian highways after the ocean box has been stripped, or instead of an ocean move entirely on a domestic lane. Typical internals are about 52 feet 6 inches long, about 100 inches wide, and a bit over 9 feet high. The width is the quiet advantage: 48 plus 48 is 96, which fits in 100 and does not fit in a 92.5-inch container. That is why the pallet count jumps.",
      "Its cargo cap is a highway cap. A planning figure of about 45,000 pounds (about 20.4 tonnes) of freight inside an 80,000-pound combination is a sketch, not a statute you can cite against a scale house. Bridge Formula axles still apply. People comparing '53ft versus 40ft ocean rates' are comparing two networks. Use the van in a transload plan. Do not type it into a port booking.",
    ],
    exhibits: containerDimsExhibits["The 53ft dry van is North American domestic equipment, not an ISO box"],
  },
  {
    heading: "Port transload into 53ft vans versus an intact ocean box inland",
    paragraphs: [
      "From a US West Coast port to Chicago, Dallas, or Atlanta you can leave the 40ft on the rail (inland point intermodal) or you can strip it and reload domestic vans. Three high cubes at a usable 68 CBM are about 204 CBM. Two 53ft vans at a usable 100 CBM are about 200 CBM. When the freight is light enough to cube that way, you cut an inland leg and you return the ocean equipment at the port, which stops the per-diem clock. The [demurrage guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide) is what that clock costs if you instead drag the carrier's box inland and miss the return.",
      "Intact inland still wins for one or two heavy containers, where transload labour exceeds the rail dray and the cargo is already road-legal. Overweight ocean boxes are the third case: legal on the ship, not legal on a standard US combination. Transload into two vans, pay for a tri-axle and a state permit near the port, or do not load 25 tonnes into the 40ft in the first place. Decide before the crane date, not when the terminal refuses the chassis.",
    ],
    exhibits: containerDimsExhibits["Port transload into 53ft vans versus an intact ocean box inland"],
  },
  {
    heading: "SOLAS verified gross mass: Method 1 and Method 2",
    paragraphs: [
      "SOLAS requires a verified gross mass before a packed container is loaded. The IMO guidance is [MSC.1/Circ.1475](https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/MSC.1%20Circ.1475.pdf), summarised on the [IMO VGM page](https://www.imo.org/en/ourwork/safety/pages/verification-of-the-gross-mass.aspx). Method 1 weighs the packed container, typically on a chassis, and subtracts the tractor and chassis. Method 2 weighs every package, pallet, and piece of dunnage and adds the tare marked on the container. Both produce the same kind of number: cargo plus packaging plus the box.",
      "Method 2 fails when the packing list is a guess. Net, gross, and cube have to match what you add to the plate tare. The [packing list generator](/free-tools/packing-list-generator) is the worksheet. On the 600-carton high-cube plan, cargo is 10,800 kg and 25 pallets at 25 kg are 625 kg, and dunnage still has to be weighed, and the tare has to be the allotted box rather than the brochure 3,940 kg if they differ. File it before the carrier cutoff. A correct weight after cutoff is a rolled vessel. Also balance the mass. A legal total piled against the doors can still be an illegal axle and a bad lift.",
    ],
    exhibits: containerDimsExhibits["SOLAS verified gross mass: Method 1 and Method 2"],
  },
  {
    heading: "Load-planning checklist before the crane cutoff",
    paragraphs: [
      "Read the CSC plate. Design the tallest piece to the door, not the ceiling. Count pallets for the actual pattern, EUR or GMA, straight or pinwheel. Test weight against the plate and again against the destination road gross and the Bridge Formula. Build the VGM from the packing list plus tare, or from a scale ticket. Only then compare the 20ft, 40ft, and high-cube rates. A standard 40ft that leaves 120 cartons behind is not the cheap rate until you price the leftover.",
      "If the leftover might move as LCL, measure it in the [CBM calculator](/free-tools/cbm-dim-weight-calculator) and run it through the [break-even guide](/blog/lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide). The ocean surcharges on the box you do book belong in the [surcharge guide](/blog/ocean-freight-surcharges-decoded-gri-baf-caf-pss-thc-guide), because a high cube's extra cube is only a bargain after THC and bunker are on both quotes.",
    ],
    exhibits: containerDimsExhibits["Load-planning checklist before the crane cutoff"],
  },
];
