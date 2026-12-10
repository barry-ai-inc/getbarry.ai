/* Barry price list: the one source for the website (pricing.js) and the dashboard (billing.js).
   Model: pick a size, add packages at a set monthly price, and use credits for usage.
   - Each package has one monthly price per company size. Intelligence is required.
   - Intelligence includes credits every month. Included credits reset at renewal.
   - AI Automation is a flat $5,000 a month at any size, with no included credits: its usage is paid in credits on top.
   - Credits pay for usage only: MCP prompts, builds, simulations and agent actions.
     One credit is $0.10, with no volume tiers. Bought credits never expire.
   - Above 250 seats (Enterprise), each package costs the Business price for every 250 seats. */
window.BARRY_PRICES = (() => {
  const cur = "$";
  const credit = 0.10;
  const sizes = [
    { k: "team", n: "Team", max: 50, d: "Up to 50 seats" },
    { k: "business", n: "Business", max: 250, d: "Up to 250 seats" },
    { k: "enterprise", n: "Enterprise", max: Infinity, d: "Over 250 seats" }
  ];
  const packages = [
    { k: "intelligence", n: "Intelligence", base: true, price: { team: 500, business: 1250 }, credits: { team: 3000, business: 10000 } },
    { k: "analytics", n: "Analytics", price: { team: 250, business: 600 }, credits: { team: 0, business: 0 } },
    { k: "security", n: "Security", price: { team: 350, business: 900 }, credits: { team: 0, business: 0 } },
    { k: "automation", n: "AI Automation", price: { team: 5000, business: 5000 }, credits: { team: 0, business: 0 }, flat: true }
  ];
  const sizeFor = (seats) => sizes.find((s) => seats <= s.max);
  // Enterprise pays the Business price for every block of 250 seats. Flat packages do not scale.
  const blocks = (seats) => (seats <= 250 ? 1 : Math.ceil(seats / 250));
  const band = (seats) => { const s = sizeFor(seats); return s.k === "enterprise" ? "business" : s.k; };
  const pkg = (k) => packages.find((p) => p.k === k);
  const priceOf = (k, seats) => { const p = pkg(k); return p.price[band(seats)] * (p.flat ? 1 : blocks(seats)); };
  const creditsOf = (k, seats) => { const p = pkg(k); return p.credits[band(seats)] * (p.flat ? 1 : blocks(seats)); };
  const money = (n, dp) => cur + n.toLocaleString("en-US", { minimumFractionDigits: dp || 0, maximumFractionDigits: dp || 0 });
  return {
    cur, credit, sizes, packages, sizeFor, blocks, band, pkg, priceOf, creditsOf, money,
    perDollar: Math.round(1 / credit), // credits for each dollar
    buyOnce: [10, 100, 500, 1000], minBuy: 10,
    // What common actions cost, in credits (kept in step with billing.js RATES).
    examples: [["MCP prompt", 1], ["Map a new process", 60], ["Build an RL environment", 2000], ["Build an agent", 1000]],
    // Each RL environment and each agent has a build cost, charged once when Barry builds it.
    builds: { environment: 2000, agent: 1000 }
  };
})();
