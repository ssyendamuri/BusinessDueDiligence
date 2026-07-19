// Blog content for Business Due Diligence
//
// ─────────────────────────────────────────────────────────────────────────────
//  HOW TO ADD A NEW ARTICLE (quick guide)
// ─────────────────────────────────────────────────────────────────────────────
//  1. Copy the POST_TEMPLATE object below and paste it as a NEW item at the TOP
//     of the POSTS array (newest first — the first item becomes the "featured"
//     post on /blog; the rest appear in the grid).
//  2. Fill in every field. Keep `slug` short, lowercase and hyphenated — it
//     becomes the URL: /blog/<slug>  (must be unique).
//  3. Build the article with `content` blocks. Supported block types:
//       { t: "h2",   c: "Section heading" }          -> section heading
//       { t: "p",    c: "A paragraph of text." }      -> paragraph
//       { t: "lead", c: "Intro line before a list:" } -> bold lead-in line
//       { t: "ul",   c: ["Item one", "Item two"] }    -> gold-tick bullet list
//  4. Pick a `cover` image URL (landscape, ~1600px wide works best).
//  5. Add the new URL to /app/frontend/public/sitemap.xml so search engines
//     can find it:  <url><loc>https://businessduediligence.com.au/blog/<slug></loc></url>
//  That's it — the listing page, article page and routing update automatically.
// ─────────────────────────────────────────────────────────────────────────────

export const POSTS = [
  {
    slug: "2026-business-acquisition-due-diligence-seven-risks",
    title:
      "2026 Business Acquisition Due Diligence in Australia: Seven Risks Buyers Should Not Ignore",
    date: "2026-07-01",
    readingTime: "9 min read",
    category: "Acquisitions",
    excerpt:
      "Buying an established Australian business gives immediate access to customers, staff and revenue — but also to hidden liabilities. In 2026, due diligence must extend well beyond profit-and-loss statements. Here are seven risks every buyer should investigate before settlement.",
    cover:
      "https://images.unsplash.com/photo-1711097383282-28097ae16b1d?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
    content: [
      { t: "h2", c: "Business acquisition and due diligence" },
      { t: "p", c: "Buying an established Australian business can provide immediate access to customers, employees, systems, supplier relationships and revenue. However, it may also expose the buyer to liabilities and operational problems that are not obvious from the sales memorandum or headline financial figures." },
      { t: "p", c: "In 2026, due diligence should extend well beyond checking profit-and-loss statements. Employment obligations, privacy compliance, technology risks, climate-related reporting, customer concentration and the quality of reported earnings can all materially affect the value and future performance of a business." },
      { t: "p", c: "A structured due diligence investigation helps a buyer verify the seller's representations, identify material risks and negotiate appropriate protections before settlement." },

      { t: "h2", c: "1. Confirm the quality of earnings" },
      { t: "p", c: "A business may report a healthy accounting profit while generating weak cash flow or relying on income that is unlikely to continue after the sale." },
      { t: "lead", c: "Financial due diligence should examine:" },
      { t: "ul", c: ["Historical financial statements and management accounts", "Business activity statements and tax returns", "Bank statements and reconciliations", "Revenue trends and seasonality", "Gross margins and operating expenses", "Accounts receivable and overdue debts", "Accounts payable and undisclosed liabilities", "Inventory valuation and obsolete stock", "Owner-related and non-recurring expenses", "Capital expenditure requirements", "Working capital needs", "Customer refunds, discounts and credit notes"] },
      { t: "p", c: "The buyer should not rely solely on the seller's stated EBITDA. Reported earnings may need to be adjusted for personal expenses, related-party transactions, one-off income, unpaid owner labour, abnormal expenses or costs that will arise under new ownership." },
      { t: "p", c: "The objective is to establish the business's sustainable maintainable earnings, rather than simply accepting its historical accounting profit." },

      { t: "h2", c: "2. Investigate employment liabilities" },
      { t: "p", c: "Employees are often one of the most valuable parts of an acquired business, but they can also create significant liabilities." },
      { t: "p", c: "Where a business changes ownership, Australia's transfer-of-business rules may affect employee service, leave balances, awards, enterprise agreements and other entitlements. In many circumstances, a new employer must recognise an employee's previous service when determining certain entitlements. Different rules may apply to annual leave, redundancy, long-service leave, unfair-dismissal qualifying periods and notice obligations." },
      { t: "lead", c: "Employment due diligence should review:" },
      { t: "ul", c: ["Employment contracts", "Applicable modern awards or enterprise agreements", "Employee classifications", "Ordinary hours and overtime", "Penalty rates and allowances", "Annual and personal leave balances", "Long-service leave liabilities", "Superannuation payments", "Payroll tax obligations", "Contractor arrangements", "Workplace policies", "Workers' compensation claims", "Employee complaints and disputes", "Key-person dependency", "Proposed employee transfers"] },
      { t: "p", c: "Buyers should also determine which employees are essential to business continuity and whether they intend to remain after the transaction." },
      { t: "p", c: "Employment liabilities should be quantified and clearly addressed in the sale agreement, with assistance from qualified employment and legal advisers." },

      { t: "h2", c: "3. Review privacy, data and cybersecurity risks" },
      { t: "p", c: "A buyer may acquire customer databases, employee records, payment information, cloud systems, websites and other digital assets. These assets can be commercially valuable, but they may also carry privacy and cybersecurity exposure." },
      { t: "p", c: "The Australian Privacy Principles regulate how covered organisations collect, use, disclose, secure and provide access to personal information. Although the Privacy Act generally applies to organisations with annual turnover above $3 million, some smaller businesses are also covered because of the nature of their activities." },
      { t: "p", c: "The Office of the Australian Information Commissioner announced that it would conduct a privacy-policy compliance sweep during 2026, demonstrating increased regulatory attention on whether businesses accurately explain their handling of personal information." },
      { t: "lead", c: "Technology and privacy due diligence should consider:" },
      { t: "ul", c: ["Whether the business is covered by the Privacy Act", "Privacy policies and collection notices", "Customer consent arrangements", "Data storage and retention practices", "Access controls and password management", "Cybersecurity policies", "Previous data breaches", "Backup and disaster-recovery systems", "Software licences", "Cloud service agreements", "IT support contracts", "Website and e-commerce security", "Ownership of domains, software and digital content", "The lawful transfer of customer and employee data"] },
      { t: "p", c: "A customer database should not automatically be treated as a transferable asset. The buyer should confirm whether personal information may legally be disclosed and used following the transaction." },

      { t: "h2", c: "4. Examine customer and supplier concentration" },
      { t: "p", c: "A business can appear profitable while depending heavily on one customer, one supplier or the personal relationships of the outgoing owner." },
      { t: "lead", c: "Commercial due diligence should identify:" },
      { t: "ul", c: ["Revenue generated by the largest customers", "Customer retention and cancellation rates", "Contract expiry and termination rights", "Changes in purchasing patterns", "Customer complaints and refunds", "Supplier exclusivity arrangements", "Minimum purchase commitments", "Price-increase provisions", "Foreign-currency exposure", "Alternative supplier availability", "Product shortages and lead times", "Related-party customers or suppliers"] },
      { t: "p", c: "A high level of concentration does not necessarily make the business unsuitable. However, it increases the commercial risk and may justify a lower valuation, deferred consideration, retention amount or earn-out arrangement." },
      { t: "p", c: "The buyer should also confirm whether key contracts require consent before they can be assigned or transferred." },

      { t: "h2", c: "5. Verify assets, inventory and intellectual property" },
      { t: "p", c: "The sale price may include plant, vehicles, equipment, stock, trademarks, websites, telephone numbers, designs, software and other intellectual property." },
      { t: "lead", c: "The buyer should verify:" },
      { t: "ul", c: ["Legal ownership", "Asset condition", "Market value", "Maintenance history", "Finance arrangements and security interests", "Remaining useful life", "Replacement costs", "Inventory quantities", "Damaged, expired or obsolete stock", "Ownership of trademarks and business names", "Domain-name registration", "Software and content ownership", "Intellectual-property licences", "Restrictions on transferring assets"] },
      { t: "p", c: "A physical inspection should be conducted where material assets or inventory form an important part of the transaction." },
      { t: "p", c: "Asset registers should be reconciled against the items located at the premises. Buyers should also conduct appropriate searches to identify registered security interests and confirm whether assets are owned outright, financed or leased." },

      { t: "h2", c: "6. Assess licences, contracts and regulatory compliance" },
      { t: "p", c: "The buyer must determine whether the business has the licences, permits, registrations and approvals required to operate lawfully." },
      { t: "lead", c: "The review may include:" },
      { t: "ul", c: ["ASIC company information", "Business-name registration", "Local council permits", "Industry licences", "Professional registrations", "Food, liquor or health approvals", "Building and planning approvals", "Environmental obligations", "Product certifications", "Insurance policies", "Commercial leases", "Customer and supplier contracts", "Franchise agreements", "Litigation and disputes", "Regulatory correspondence"] },
      { t: "p", c: "A licence held by the seller may not automatically transfer to the buyer. The purchaser may need to lodge a new application, obtain regulatory approval or satisfy qualification and fit-and-proper-person requirements." },
      { t: "lead", c: "Material contracts should also be checked for:" },
      { t: "ul", c: ["Change-of-control clauses", "Assignment restrictions", "Termination rights", "Personal guarantees", "Automatic renewals", "Minimum purchase obligations", "Exclusivity", "Indemnities", "Liability limitations", "Unusual pricing or rebate arrangements"] },
      { t: "p", c: "These matters should be reviewed by an appropriately qualified Australian lawyer." },

      { t: "h2", c: "7. Consider emerging sustainability and supply-chain obligations" },
      { t: "p", c: "Australia's mandatory climate-related financial reporting regime commenced on 1 January 2025 and is being introduced progressively. Group 2 reporting applies to relevant financial years beginning on or after 1 July 2026, followed by Group 3 from 1 July 2027." },
      { t: "p", c: "Many small and medium-sized businesses will not be directly required to prepare mandatory sustainability reports. However, they may still receive information requests from larger customers, lenders and supply-chain partners that are subject to reporting obligations. ASIC has noted that small businesses may increasingly be asked for information about emissions and climate-related practices by larger reporting entities." },
      { t: "lead", c: "Depending on the target business, due diligence may therefore consider:" },
      { t: "ul", c: ["Energy and fuel consumption", "Environmental licences", "Waste-management practices", "Climate-related operational exposure", "Insurance availability and cost", "Supplier sustainability requirements", "Customer reporting requests", "Physical risks affecting premises and supply chains", "The reliability of environmental claims"] },
      { t: "p", c: "This is particularly relevant for businesses operating in manufacturing, logistics, construction, agriculture, energy, property and other asset-intensive sectors." },

      { t: "h2", c: "What should a professional due diligence report provide?" },
      { t: "lead", c: "A useful due diligence report should not merely list documents reviewed. It should clearly explain:" },
      { t: "ul", c: ["What was examined", "What information was unavailable", "Whether the seller's statements were supported", "Which findings are material", "The likely financial or operational consequences", "The priority of each risk", "What further investigation is required", "What protections the buyer should discuss with advisers", "What improvements may be required after settlement"] },
      { t: "p", c: "Findings may be classified as low, moderate, high or critical risk, supported by an explanation of likelihood and potential impact." },

      { t: "h2", c: "Due diligence supports a decision — it does not make the decision" },
      { t: "p", c: "No acquisition is completely free from risk. The purpose of due diligence is to ensure that those risks are identified, understood and appropriately reflected in the transaction." },
      { t: "lead", c: "Depending on the findings, a buyer may decide to:" },
      { t: "ul", c: ["Proceed on the original terms", "Renegotiate the purchase price", "Require specific warranties or indemnities", "Request that liabilities be resolved before settlement", "Retain part of the purchase price", "Introduce an earn-out", "Alter the transaction structure", "Conduct additional specialist investigations", "Withdraw from the transaction"] },
      { t: "p", c: "The cost of professional due diligence is generally small compared with the financial consequences of acquiring undisclosed liabilities, overstated earnings, non-compliant employment arrangements or an unsustainable business model." },
    ],
  },
];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });

// ─────────────────────────────────────────────────────────────────────────────
//  ARTICLE TEMPLATE — copy this object into the TOP of the POSTS array above
//  and replace the placeholder values. (Kept commented so it never renders.)
// ─────────────────────────────────────────────────────────────────────────────
/*
{
  slug: "your-article-url-slug",                 // unique, lowercase, hyphenated
  title: "Your Article Title Goes Here",
  date: "2026-08-01",                            // YYYY-MM-DD
  readingTime: "6 min read",
  category: "Guides",                            // e.g. Acquisitions, Guides, Risk, Compliance
  excerpt:
    "One or two sentences summarising the article. Shown on the /blog listing card.",
  cover:
    "https://images.unsplash.com/photo-XXXXXXXXXX?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
  content: [
    { t: "h2", c: "First section heading" },
    { t: "p", c: "Opening paragraph introducing the topic." },
    { t: "p", c: "Another paragraph with more detail." },

    { t: "h2", c: "A section that uses a checklist" },
    { t: "lead", c: "Consider the following:" },
    { t: "ul", c: [
      "First checklist item",
      "Second checklist item",
      "Third checklist item",
    ] },
    { t: "p", c: "A closing paragraph for this section." },

    { t: "h2", c: "Conclusion" },
    { t: "p", c: "Wrap up the article here." },
  ],
},
*/

