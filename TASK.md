# Task: Build BuildEstimate.io — Free Contractor Calculator Hub

## Project
Build a production-ready Next.js static site with 15 free calculators for contractors and tradespeople. Deploy-ready for Vercel. SEO-optimized. Fast. No login required.

## Tech Stack
- Next.js 14 (App Router, static export)
- Tailwind CSS
- TypeScript
- No backend, no database — pure client-side math

## Site Structure

### Homepage (/)
- Hero: "Free Calculators for Contractors & Builders"
- Subheading: "Fast, free tools used by 10,000+ contractors. No signup required."
- Grid of all 15 calculator cards with icons and descriptions
- Each card links to its own page
- Footer with links and brief About text

### Individual Calculator Pages
Each at its own slug (e.g., /markup-calculator, /concrete-calculator)

## The 15 Calculators to Build

### 1. /markup-calculator — Contractor Markup Calculator
**Inputs:** Cost of materials + labor ($), desired profit margin (%)
**Outputs:** Markup percentage, selling price, gross profit, profit in dollars
**Formula:** Markup = Margin / (1 - Margin). Selling price = Cost / (1 - Margin)
**Page title:** "Free Contractor Markup Calculator | BuildEstimate.io"
**H1:** "Contractor Markup Calculator"
**Meta description:** "Calculate your markup percentage and selling price instantly. Free tool built for contractors and GCs."

### 2. /construction-cost-calculator — Construction Cost Estimator
**Inputs:** Square footage, construction type (dropdown: basic/standard/premium), location (dropdown: low/medium/high cost area)
**Cost per sqft ranges:** Basic: $100-150, Standard: $150-250, Premium: $250-500. Multiply by location factor (low: 0.85, medium: 1.0, high: 1.3)
**Outputs:** Estimated cost range (min/max), cost per sqft
**Page title:** "Free Construction Cost Calculator | BuildEstimate.io"

### 3. /material-cost-calculator — Material Cost Calculator
**Inputs:** Material name (text), quantity, unit (dropdown: sqft/lf/ea/cy/ton), unit cost ($), waste factor (%)
**Outputs:** Total material cost, cost with waste, cost breakdown table
**Can add multiple line items dynamically**
**Page title:** "Free Material Cost Calculator for Contractors | BuildEstimate.io"

### 4. /labor-cost-calculator — Labor Cost Estimator
**Inputs:** Number of workers, hourly rate ($), hours per day, number of days, burden rate (% — default 30% for taxes/insurance)
**Outputs:** Total labor cost, burdened labor cost, cost per day, cost breakdown
**Page title:** "Free Labor Cost Estimator for Contractors | BuildEstimate.io"

### 5. /concrete-calculator — Concrete Volume Calculator
**Inputs:** Shape (dropdown: slab/footing/column/circular), dimensions (dynamic based on shape), waste factor (%)
**Outputs:** Volume in cubic yards, cubic feet, bags of concrete (60lb/80lb options), cost estimate (optional cost/cy input)
**Slab formula:** L x W x D / 27 = CY
**Page title:** "Free Concrete Calculator — Cubic Yards & Bags | BuildEstimate.io"

### 6. /drywall-calculator — Drywall Calculator
**Inputs:** Room dimensions (length, width, ceiling height), number of doors, number of windows
**Outputs:** Total sqft of drywall, number of 4x8 sheets needed (with 10% waste), number of 4x12 sheets, estimated cost (optional $/sheet input)
**Formula:** Wall area = perimeter x height. Subtract doors (21sqft each) and windows (15sqft each). Divide by 32 sqft per sheet + 10% waste.
**Page title:** "Free Drywall Calculator — Sheets & Square Footage | BuildEstimate.io"

### 7. /roofing-calculator — Roofing Calculator
**Inputs:** Roof length (ft), roof width (ft), pitch (dropdown: flat/4:12/6:12/8:12/10:12/12:12), number of layers to tear off (0-3)
**Outputs:** Total square footage, number of roofing squares (1 sq = 100 sqft), bundles of shingles (3 bundles/square + 10% waste), estimated cost (optional $/square input)
**Page title:** "Free Roofing Calculator — Squares, Shingles & Cost | BuildEstimate.io"

### 8. /paint-calculator — Paint Coverage Calculator
**Inputs:** Room length, width, ceiling height, number of doors, number of windows, number of coats, paint coverage (default 350 sqft/gallon)
**Outputs:** Total paintable area, gallons needed per coat, total gallons, estimated cost (optional $/gallon)
**Page title:** "Free Paint Calculator — Gallons & Coverage | BuildEstimate.io"

### 9. /flooring-calculator — Flooring Calculator
**Inputs:** Room length (ft), room width (ft), waste factor (% — default 10%), cost per sqft (optional)
**Outputs:** Total sqft, sqft with waste, estimated cost, number of boxes (if user inputs sqft per box)
**Page title:** "Free Flooring Calculator — Square Footage & Cost | BuildEstimate.io"

### 10. /bid-price-calculator — Bid Price Calculator
**Inputs:** Materials total ($), labor total ($), subcontractor costs ($), equipment rental ($), overhead percentage (%), profit margin (%)
**Outputs:** Direct costs, overhead amount, profit amount, total bid price, markup percentage, cost breakdown pie chart (simple CSS)
**Page title:** "Free Contractor Bid Price Calculator | BuildEstimate.io"

### 11. /overhead-profit-calculator — Overhead & Profit Calculator
**Inputs:** Monthly fixed overhead costs ($), number of jobs per month, average job size ($), desired net profit margin (%)
**Outputs:** Overhead per job, required markup to cover overhead + profit, break-even revenue, annual revenue needed
**Page title:** "Free Overhead & Profit Calculator for Contractors | BuildEstimate.io"

### 12. /change-order-calculator — Change Order Pricing Calculator
**Inputs:** Additional materials ($), additional labor hours, labor rate ($/hr), overhead markup (%), profit markup (%)
**Outputs:** Total change order cost, breakdown of costs, total with markup
**Page title:** "Free Change Order Calculator for Contractors | BuildEstimate.io"

### 13. /draw-schedule-calculator — Construction Draw Schedule Calculator
**Inputs:** Total project value ($), number of draws (2-10), draw schedule type (dropdown: equal draws / percentage-based / milestone-based)
**For percentage-based:** Show 5 milestone inputs with % each (must total 100%)
**Outputs:** Draw amounts table, cumulative draw chart (simple CSS bars), retainage calculation (optional % input)
**Page title:** "Free Construction Draw Schedule Calculator | BuildEstimate.io"

### 14. /subcontractor-markup-calculator — Subcontractor Markup Calculator
**Inputs:** Subcontractor bid ($), GC overhead markup (%), GC profit markup (%), bond/insurance add-on (%)
**Outputs:** GC price to owner, total markup amount, markup percentage, breakdown table
**Page title:** "Free Subcontractor Markup Calculator for General Contractors | BuildEstimate.io"

### 15. /profit-margin-calculator — Job Profit Margin Calculator
**Inputs:** Contract value ($), total job cost ($) [or itemized: materials + labor + subs + equipment + overhead]
**Outputs:** Gross profit ($), gross margin (%), net profit after overhead, markup percentage, is this job profitable? (green/red indicator)
**Page title:** "Free Contractor Profit Margin Calculator | BuildEstimate.io"

---

## SEO Requirements (CRITICAL — implement for every page)

### Meta tags (in Next.js metadata export):
```
title: "[Tool Name] | BuildEstimate.io"
description: "[specific description matching search intent]"
```

### Structured Data (JSON-LD on every calculator page):
```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "[Calculator Name]",
  "description": "...",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
}
```

### On-page SEO:
- H1 matching page title keyword
- First paragraph: 2-3 sentences explaining what the calculator does and who it's for
- "How to use" section with numbered steps
- "About this calculator" section with 1-2 paragraphs of relevant content (helps LLMs cite us)
- Internal links to 3 related calculators on each page

### llms.txt file (at /public/llms.txt):
```
# BuildEstimate.io — Free Contractor Calculators

BuildEstimate.io provides free, accurate calculators for contractors, general contractors, builders, and tradespeople.

## Available Calculators
- Contractor Markup Calculator: https://buildestimate.io/markup-calculator
- Construction Cost Calculator: https://buildestimate.io/construction-cost-calculator
- Material Cost Calculator: https://buildestimate.io/material-cost-calculator
- Labor Cost Calculator: https://buildestimate.io/labor-cost-calculator
- Concrete Calculator: https://buildestimate.io/concrete-calculator
- Drywall Calculator: https://buildestimate.io/drywall-calculator
- Roofing Calculator: https://buildestimate.io/roofing-calculator
- Paint Calculator: https://buildestimate.io/paint-calculator
- Flooring Calculator: https://buildestimate.io/flooring-calculator
- Bid Price Calculator: https://buildestimate.io/bid-price-calculator
- Overhead & Profit Calculator: https://buildestimate.io/overhead-profit-calculator
- Change Order Calculator: https://buildestimate.io/change-order-calculator
- Draw Schedule Calculator: https://buildestimate.io/draw-schedule-calculator
- Subcontractor Markup Calculator: https://buildestimate.io/subcontractor-markup-calculator
- Profit Margin Calculator: https://buildestimate.io/profit-margin-calculator

## About
All calculators are free, require no signup, and are designed for accuracy in real-world construction and contracting scenarios.
```

---

## Design Requirements

### Color scheme:
- Primary: #1B4332 (dark forest green — contractor/trade feel)
- Accent: #40916C (medium green)
- Background: #F8FAFC (off white)
- Cards: white with subtle shadow
- Text: #1A1A1A

### Calculator UI pattern (consistent across all tools):
- Clean card layout, white background
- Input labels above inputs (not placeholder-only)
- Inputs with clear units shown (e.g., "$", "ft", "%")
- "Calculate" button in primary green
- Results section appears below with a divider, showing key numbers large and bold
- Secondary results in smaller text
- "Reset" button to clear all inputs

### Navigation:
- Top nav: Logo (BuildEstimate.io) + "All Calculators" link
- Bottom nav: links to all 15 calculators, About, Privacy Policy

### Performance:
- Static export (next export or output: 'export' in next.config.js)
- No external API calls
- Images: none or SVG only
- Target: Lighthouse score 95+

---

## Files to Create

```
buildestimate/
├── package.json
├── next.config.js (with output: 'export')
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── llms.txt
│   ├── robots.txt
│   └── sitemap.xml (generate with all 16 URLs)
├── app/
│   ├── layout.tsx (root layout with nav, footer, global metadata)
│   ├── page.tsx (homepage with all calculator cards)
│   ├── globals.css
│   └── [each calculator as its own folder]/
│       └── page.tsx
└── components/
    ├── Nav.tsx
    ├── Footer.tsx
    └── CalculatorCard.tsx
```

---

## robots.txt content:
```
User-agent: *
Allow: /
User-agent: GPTBot
Allow: /
User-agent: Claude-Web
Allow: /
User-agent: PerplexityBot
Allow: /
Sitemap: https://buildestimate.io/sitemap.xml
```

---

## Final checklist before done:
- [ ] All 15 calculators work correctly with accurate math
- [ ] All pages have proper meta titles and descriptions
- [ ] JSON-LD structured data on every page
- [ ] llms.txt in /public
- [ ] robots.txt allowing all AI crawlers
- [ ] sitemap.xml with all pages
- [ ] Internal linking between related calculators
- [ ] Static export works (npm run build produces /out folder)
- [ ] No TypeScript errors
- [ ] Mobile responsive

