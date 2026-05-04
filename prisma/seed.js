import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const phases = [
  {
    title: "Prove the Idea",
    description: "Validate demand before buying the whole dream in one swipe.",
    color: "#2f7d68",
    tasks: [
      ["Pick 3 ideal NYC neighborhoods", "Compare foot traffic, private lots, office density, weekend markets, and competitor cafes.", "Concept validation", "HIGH"],
      ["Run a 25-person drink survey", "Ask about favorite drinks, price comfort, neighborhood habits, and what would make them stop at a trailer cafe.", "Concept validation", "HIGH"],
      ["Plan a tiny sample tasting", "Test 2 lattes, 2 matchas, and 2 seasonal syrups with friends or a pop-up partner.", "Menu testing", "HIGH"],
      ["Define the first customer", "Write one clear target customer profile: commute, taste, budget, and where Jessica will find them.", "Positioning", "MEDIUM"]
    ]
  },
  {
    title: "Brand Foundation",
    description: "Give the cafe a name, look, voice, and first public impression.",
    color: "#9c5a3c",
    tasks: [
      ["Choose 10 brand name candidates", "Check domain, Instagram, TikTok, and NYC business name availability before falling in love.", "Naming", "HIGH"],
      ["Create a basic visual direction", "Pick colors, type style, logo mood, trailer signage feel, and photo style.", "Identity", "MEDIUM"],
      ["Reserve social handles", "Secure Instagram, TikTok, and Gmail once the name is chosen.", "Social media", "MEDIUM"],
      ["Draft the first 9 social posts", "Mix behind-the-scenes, menu testing, trailer inspiration, and launch journey posts.", "Marketing", "LOW"]
    ]
  },
  {
    title: "Legal and Licensing",
    description: "Track official setup without burying Jessica in government tabs.",
    color: "#375f8f",
    tasks: [
      ["Choose business structure", "Decide whether to start as sole proprietor or form an LLC before applying for EIN and bank accounts.", "Business setup", "HIGH", "https://dos.ny.gov/forming-limited-liability-company-new-york"],
      ["Apply for EIN after entity decision", "The IRS says legal entities should be formed before applying for an EIN.", "Federal tax", "HIGH", "https://www.irs.gov/businesses/employer-identification-number"],
      ["Apply for NYS Certificate of Authority", "Needed before taxable sales; NYS says to apply at least 20 days before operating.", "Sales tax", "CRITICAL", "https://www.tax.ny.gov/bus/doingbus/sell.htm"],
      ["Get NYC Mobile Food Vending License", "Individual vendor license; no waiting list, requires in-person application and mobile food protection course.", "NYC food compliance", "CRITICAL", "https://nyc-business.nyc.gov/nycbusiness/description/mobile-food-vending-license/apply"],
      ["Map the permit path", "Private-property restricted-area permits have no waitlist; public street permits are limited and waitlist-driven.", "NYC food compliance", "CRITICAL", "https://www.nyc.gov/site/doh/business/food-operators/mobile-and-temporary-food-vendors.page"],
      ["Research Restricted Area permit partners", "For private lots or Parks property, track lease/contract requirements and inspection timing.", "Private property vending", "HIGH", "https://nyc-business.nyc.gov/nycbusiness/description/restricted-area-permit"],
      ["Check event permit needs", "Some street fairs, markets, or temporary events may require a Temporary Food Service Establishment permit.", "Events", "MEDIUM", "https://nyc-business.nyc.gov/nycbusiness/description/temporary-food-service-establishment-permit/apply"]
    ]
  },
  {
    title: "Trailer and Equipment",
    description: "Choose the unit, power, water, refrigeration, and coffee tools.",
    color: "#6f5b2f",
    tasks: [
      ["Decide trailer vs food truck", "Compare purchase cost, parking, towing, buildout complexity, permitting, and service window layout.", "Vehicle", "CRITICAL"],
      ["Price espresso setup", "Research espresso machine, grinder, water filtration, knock box, tamping tools, and maintenance.", "Coffee equipment", "CRITICAL"],
      ["Plan water and sink requirements", "List fresh water, grey water, hand sink, warewashing needs, and inspection questions.", "Buildout", "HIGH"],
      ["Plan power and cold storage", "Choose generator or shore power strategy, refrigerator/freezer, ice storage, and safe wiring.", "Buildout", "HIGH"],
      ["Create inspection-ready layout", "Sketch where espresso, sinks, refrigeration, dry storage, trash, and service window go.", "Buildout", "MEDIUM"]
    ]
  },
  {
    title: "Menu and Supplies",
    description: "Turn drink ideas into repeatable recipes and a real shopping list.",
    color: "#7d4f82",
    tasks: [
      ["Finalize launch menu", "Start with a small menu: espresso drinks, iced lattes, matcha, chai or seasonal special, and 2-3 syrups.", "Menu", "HIGH"],
      ["Cost every drink", "Calculate espresso, milk, matcha, syrup, cup/lid/straw, ice, and sales tax assumptions.", "Pricing", "HIGH"],
      ["Create opening inventory list", "Cups, lids, sleeves, straws, napkins, beans, matcha, syrups, milks, ice, cleaning supplies, gloves, thermometers.", "Supplies", "HIGH"],
      ["Write opening and closing checklists", "Make daily operations repeatable before the first stressful morning.", "Operations", "MEDIUM"]
    ]
  },
  {
    title: "Launch",
    description: "Book the first real day, capture feedback, and decide the next move.",
    color: "#9b473c",
    tasks: [
      ["Find 10 private location leads", "Track lots, markets, gyms, salons, offices, campuses, and property owner contacts.", "Location scouting", "CRITICAL"],
      ["Pick the first soft launch date", "Choose one low-risk event or private-property pop-up with clear permission.", "Launch", "HIGH"],
      ["Set up payments", "Choose Square or Stripe reader, test checkout, tipping, tax, receipts, and refunds.", "Payments", "HIGH"],
      ["Create launch feedback form", "Collect drink ratings, price reaction, wait time notes, and repeat-interest signals.", "Validation", "MEDIUM"],
      ["Review launch numbers", "Compare cups sold, revenue, cost, profit, best drinks, customer comments, and next booking decision.", "Validation", "HIGH"]
    ]
  }
];

const purchases = [
  ["Trailer or food truck", "Vehicle", "CRITICAL", 25000],
  ["Espresso machine", "Coffee equipment", "CRITICAL", 6500],
  ["Commercial grinder", "Coffee equipment", "HIGH", 1200],
  ["Water filtration system", "Buildout", "HIGH", 650],
  ["Fresh and grey water tanks", "Buildout", "HIGH", 900],
  ["Refrigeration", "Cold storage", "HIGH", 1800],
  ["Generator or power setup", "Power", "HIGH", 2200],
  ["POS reader and stand", "Payments", "HIGH", 350],
  ["Launch cups, lids, sleeves", "Supplies", "HIGH", 700],
  ["Coffee beans and matcha", "Inventory", "HIGH", 500],
  ["Syrups and milks", "Inventory", "MEDIUM", 400],
  ["Napkins, straws, gloves, cleaning supplies", "Supplies", "MEDIUM", 350],
  ["Logo and signage", "Brand", "MEDIUM", 1200],
  ["Commissary/storage deposit", "Compliance", "HIGH", 1500]
];

const recipes = [
  ["Classic Iced Latte", "Coffee", "Espresso, whole milk or oat milk, ice", "Pull espresso, fill cup with ice, add milk, pour espresso, stir.", "16 oz", 6.5, 1.65, "Milk"],
  ["Vanilla Latte", "Coffee", "Espresso, milk, vanilla syrup", "Add syrup, pull espresso, steam milk, combine and serve.", "12 oz", 6.75, 1.85, "Milk"],
  ["Iced Matcha Latte", "Matcha", "Ceremonial matcha, water, milk, ice, optional vanilla", "Whisk matcha with water, add ice and milk, sweeten if requested.", "16 oz", 7.0, 2.1, "Milk"],
  ["Brown Sugar Oat Latte", "Coffee", "Espresso, oat milk, brown sugar syrup, cinnamon", "Add syrup, pull espresso, add ice and oat milk, finish with cinnamon.", "16 oz", 7.25, 2.05, "Oats"]
];

const licenseItems = [
  ["NYS Certificate of Authority", "NYS Tax Department", "Register before taxable sales. Apply at least 20 days before opening.", "CRITICAL", "https://www.tax.ny.gov/bus/doingbus/sell.htm"],
  ["IRS EIN", "IRS", "Federal tax ID. Apply after forming an LLC or other legal entity if Jessica chooses one.", "HIGH", "https://www.irs.gov/businesses/employer-identification-number"],
  ["NYC Mobile Food Vending License", "NYC DOHMH", "Individual vendor license with no waiting list; requires in-person application and food protection course.", "CRITICAL", "https://nyc-business.nyc.gov/nycbusiness/description/mobile-food-vending-license/apply"],
  ["Mobile Unit Permit / Inspection Decal", "NYC DOHMH", "A truck/cart needs a valid permit and inspection decal before selling food.", "CRITICAL", "https://www.nyc.gov/site/doh/business/food-operators/mobile-and-temporary-food-vendors.page"],
  ["Restricted Area Mobile Food Vending Permit", "NYC DOHMH", "Private-property path with no waitlist; requires owner lease/contract and does not allow public street vending.", "HIGH", "https://nyc-business.nyc.gov/nycbusiness/description/restricted-area-permit"],
  ["Temporary Food Service Establishment Permit", "NYC DOHMH", "May apply for special events if she does not already have a qualifying food service or mobile permit.", "MEDIUM", "https://nyc-business.nyc.gov/nycbusiness/description/temporary-food-service-establishment-permit/apply"]
];

async function main() {
  const phaseCount = await prisma.phase.count();
  if (phaseCount === 0) {
    for (const [index, phase] of phases.entries()) {
      await prisma.phase.create({
        data: {
          title: phase.title,
          description: phase.description,
          color: phase.color,
          sortOrder: index + 1,
          tasks: {
            create: phase.tasks.map(([title, description, category, priority, sourceUrl]) => ({
              title,
              description,
              category,
              priority,
              sourceUrl
            }))
          }
        }
      });
    }
  }

  if ((await prisma.purchase.count()) === 0) {
    await prisma.purchase.createMany({
      data: purchases.map(([item, category, priority, estimatedCost]) => ({
        item,
        category,
        priority,
        estimatedCost
      }))
    });
  }

  if ((await prisma.recipe.count()) === 0) {
    await prisma.recipe.createMany({
      data: recipes.map(([name, category, ingredients, steps, servingSize, menuPrice, costPerDrink, allergens]) => ({
        name,
        category,
        ingredients,
        steps,
        servingSize,
        menuPrice,
        costPerDrink,
        allergens
      }))
    });
  }

  if ((await prisma.licenseItem.count()) === 0) {
    await prisma.licenseItem.createMany({
      data: licenseItems.map(([title, agency, description, priority, sourceUrl]) => ({
        title,
        agency,
        description,
        priority,
        sourceUrl
      }))
    });
  }

  if ((await prisma.locationLead.count()) === 0) {
    await prisma.locationLead.createMany({
      data: [
        {
          name: "Private commercial lot lead",
          borough: "Brooklyn",
          locationType: "Private lot",
          notes: "Find a commercially zoned lot with owner permission, power access, and weekend foot traffic."
        },
        {
          name: "Weekend market lead",
          borough: "Queens",
          locationType: "Market / pop-up",
          notes: "Ask organizer which permit path they require for beverage vendors."
        }
      ]
    });
  }

  if ((await prisma.note.count()) === 0) {
    await prisma.note.createMany({
      data: [
        {
          title: "North star",
          body: "Prove people will leave home, office, gym, or errands to buy Jessica's drinks before buying the full trailer buildout.",
          tag: "Strategy",
          pinned: true
        },
        {
          title: "Legal reminder",
          body: "This planner keeps official links visible, but final requirements should be confirmed with NYC/NYS agencies or a qualified professional.",
          tag: "Compliance",
          pinned: true
        }
      ]
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
