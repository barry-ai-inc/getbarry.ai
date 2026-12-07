/* Demonstration data for the Barry dashboard (v2).
   Synthetic throughout. "Acme Corp" is a placeholder organisation.
   Shapes follow what Barry Monitor captures: app focus, navigation, form and record
   events with app, hashed window title, pseudonymous person, team, time, duration
   and clicks. Everything else (workflows, hours, automations) is derived from those. */
window.BARRY2 = {
  org: { name: "Acme Corp", initials: "AC", seats: 430, pilotDay: 18, pilotDays: 30, rate: 45, currency: "€" },

  // People, observed hours per week, share of those hours in automatable steps, workflows mapped
  teams: [
    { name: "Customer support", people: 118, seats: 122, hours: 3720, auto: 52, workflows: 38 },
    { name: "Finance",          people: 64,  seats: 66,  hours: 2140, auto: 58, workflows: 27 },
    { name: "Operations",       people: 82,  seats: 86,  hours: 2510, auto: 37, workflows: 31 },
    { name: "Sales",            people: 71,  seats: 76,  hours: 2160, auto: 31, workflows: 22 },
    { name: "Marketing",        people: 41,  seats: 42,  hours: 1220, auto: 44, workflows: 15 },
    { name: "Procurement",      people: 36,  seats: 38,  hours: 1050, auto: 40, workflows: 13 }
  ],

  // Each step: [what happens, who can do it (code | agent | person), minutes per run]
  // Minutes per run, automatable share and hours back are all computed from the steps.
  workflows: [
    { id: "tickets", name: "Updating service tickets", team: "Customer support", runs: 1840, people: 74,
      apps: ["Zendesk", "Slack", "Outlook"], status: "eval", build: "AI agent drafts, a person sends",
      steps: [["Open the ticket with the customer record loaded", "code", 0.6], ["Read the thread and pull out what matters", "agent", 1.6],
              ["Draft the status update", "agent", 2.1], ["Copy the fields into the ticket", "code", 0.9], ["Review the draft and send it", "person", 1.0]] },
    { id: "invoices", name: "Matching invoices to purchase orders", team: "Finance", runs: 640, people: 22,
      apps: ["Outlook", "Excel", "SAP"], status: "env", build: "Script, controller signs off",
      steps: [["Download the statement from the AP inbox", "code", 1.2], ["Match lines to purchase orders", "code", 5.4],
              ["Flag mismatches over tolerance", "code", 1.1], ["Explain each exception", "agent", 2.6], ["Controller signs off", "person", 1.5]] },
    { id: "orders", name: "Answering order status questions", team: "Customer support", runs: 2300, people: 61,
      apps: ["Zendesk", "Salesforce", "SAP"], status: "live", build: "AI agent, edge cases to a person",
      steps: [["Find the order in Salesforce", "code", 0.8], ["Check the shipment status in SAP", "code", 0.7],
              ["Write the reply", "agent", 1.1], ["Send, or hand edge cases to a person", "person", 0.5]] },
    { id: "time", name: "Manual time entry", team: "Operations", runs: 1950, people: 70,
      apps: ["Jira", "Outlook", "Workday"], status: "idea", build: "Script with an agent for classification",
      steps: [["Pull hours from the calendar and tickets", "code", 0.9], ["Classify billable and non-billable time", "agent", 0.7],
              ["Type the entries into Workday", "code", 0.6], ["Confirm the week", "person", 0.2]] },
    { id: "quotes", name: "Quote to order", team: "Sales", runs: 210, people: 28,
      apps: ["Salesforce", "DocuSign", "SAP"], status: "idea", build: "AI agent with a deal value checkpoint",
      steps: [["Check the signed quote against the price book", "agent", 3.8], ["Create the order in SAP", "code", 4.6],
              ["Approve deals over the threshold", "person", 3.4], ["Send the confirmation", "code", 1.2], ["Update the opportunity", "code", 1.5]] },
    { id: "report", name: "Weekly performance report", team: "Marketing", runs: 36, people: 9,
      apps: ["HubSpot", "Excel", "Slack"], status: "env", build: "Script, agent drafts the summary",
      steps: [["Export the channel data", "code", 9], ["Merge it into the weekly sheet", "code", 14], ["Build the charts", "code", 11],
              ["Draft the summary", "agent", 8], ["Review and share", "person", 6]] },
    { id: "vendors", name: "Onboarding new vendors", team: "Procurement", runs: 44, people: 8,
      apps: ["Outlook", "DocuSign", "SAP"], status: "idea", build: "AI agent, a person approves",
      steps: [["Read the vendor form", "agent", 4], ["Check tax and bank details", "agent", 7], ["Create the vendor record", "code", 6],
              ["Approve the new vendor", "person", 5], ["Notify the requester", "code", 4]] },
    { id: "escalations", name: "Escalating customer issues", team: "Customer support", runs: 160, people: 19,
      apps: ["Zendesk", "Slack", "Teams"], status: "idea", build: "Keep with a person, script the paperwork",
      steps: [["Gather the case history", "code", 1.6], ["Decide who should handle it", "person", 3.8],
              ["Brief the specialist", "person", 2.6], ["Log the escalation", "code", 1.4]] }
  ],

  // Where people copy between apps by hand: [app A, app B, hours / week, people, what happens, the fix]
  handoffs: [
    ["Zendesk", "Salesforce", 46, 58, "Order numbers are copied from tickets into Salesforce searches.", "Show the order inside the ticket."],
    ["Outlook", "SAP", 31, 18, "Invoice totals are retyped from email into SAP.", "Read the invoice and prefill the posting."],
    ["Jira", "Workday", 27, 64, "Hours are copied from tickets into timesheets.", "Draft the timesheet from the tickets."],
    ["Slack", "Zendesk", 22, 49, "Ticket status is repeated by hand in team chat.", "Post status changes to the channel."],
    ["Excel", "HubSpot", 9, 7, "Campaign numbers are pasted into the weekly sheet.", "Pull the numbers straight from HubSpot."]
  ],

  agents: [
    { name: "Order status agent", workflow: "orders", env: "acme-service-desk", version: "v5", status: "live",
      autonomy: "Acts on its own, edge cases go to a person", runs: 1912, pass: 97, held: 46 },
    { name: "Ticket update agent", workflow: "tickets", env: "acme-service-desk", version: "v4", status: "eval",
      autonomy: "Drafts only, a person sends", runs: 312, pass: 91, held: 0 },
    { name: "Invoice matching", workflow: "invoices", env: "acme-finance-ap", version: "v2", status: "env",
      autonomy: "Script, controller signs off", runs: 120, pass: 86, held: 0 },
    { name: "Weekly report", workflow: "report", env: "acme-marketing", version: "v1", status: "env",
      autonomy: "Drafts the summary for review", runs: 24, pass: 74, held: 0 }
  ],

  // Latest actions of the live agent: [time, what it did, outcome (done | held)]
  trail: [
    ["10:21", "Answered an order status question on ticket 48213. Order SO-77120 found, shipped yesterday.", "done"],
    ["10:19", "Refund request over €500 on ticket 48217. Sent to a person with the order history attached.", "held"],
    ["10:16", "Answered ticket 48209. Delivery date confirmed from the SAP shipment.", "done"],
    ["10:12", "Ticket 48204 asks about two orders. Both found and answered in one reply.", "done"],
    ["10:08", "Customer disputes a delivery on ticket 48198. Sent to a person.", "held"]
  ],

  sources: [
    { name: "Barry Monitor", kind: "Desktop sensor · macOS and Windows", logo: "", status: "live", note: "412 of 430 seats" },
    { name: "Zendesk", kind: "Support", logo: "zendesk", status: "live", note: "Tickets and SLAs" },
    { name: "Salesforce", kind: "CRM", logo: "salesforce", status: "live", note: "Cases and accounts" },
    { name: "SAP", kind: "ERP", logo: "sap", status: "live", note: "AP, GL and vendors" },
    { name: "Microsoft 365", kind: "Email and calendar metadata", logo: "microsoft", status: "live", note: "Subjects hashed" },
    { name: "HubSpot", kind: "Marketing", logo: "hubspot", status: "syncing", note: "Mapping fields, 9 of 14" },
    { name: "Workday", kind: "HR", logo: "workday", status: "paused", note: "Waiting for admin consent" }
  ],

  // Events per hour today, in thousands, from midnight; the last value is the current hour
  eventsPerHour: [2, 1, 1, 0, 0, 1, 4, 22, 61, 118, 152, 164],

  // Event types Barry Monitor records, with the apps they usually come from
  eventKinds: [
    ["app_focus", "Excel"], ["app_focus", "Outlook"], ["navigate", "Chrome"], ["form_submit", "SAP"],
    ["record_open", "Salesforce"], ["app_focus", "Slack"], ["ticket_update", "Zendesk"], ["file_open", "Excel"],
    ["record_save", "Salesforce"], ["app_focus", "Teams"], ["navigate", "Jira"], ["call_join", "Teams"]
  ],

  privacy: [
    { k: "passwords", t: "Never capture password fields", d: "Events from a password input are dropped before anything is written to disk.", on: true, locked: true },
    { k: "pii", t: "Never capture personal information", d: "Content that matches personal data patterns is discarded at capture, not redacted later.", on: true, locked: true },
    { k: "history", t: "Never read existing browser history", d: "Barry Monitor only observes from the moment it is installed.", on: true, locked: true },
    { k: "hours", t: "Drop activity outside working hours", d: "Anything outside 08:00 to 18:00, Monday to Friday, is discarded on the device.", on: true },
    { k: "host", t: "Record the host only for web addresses", d: "A visit is stored as the domain, with the path and query removed.", on: false },
    { k: "names", t: "Pseudonymise people in reports", d: "Reports show patterns of work, not named individuals.", on: true }
  ],
  doNotCapture: [["1Password", "App"], ["Signal", "App"], ["WhatsApp", "App"], ["workday.com/payroll", "Website"], ["Personal browser profile", "Browser"]],

  mcp: { url: "https://mcp.example/acme" }
};
