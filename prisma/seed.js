import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const phases = [
  {
    title: "Prove the Idea",
    description: "Validate demand before buying the whole dream in one swipe.",
    color: "#2f7d68",
    tasks: [
      ["Pick 3 ideal NYC neighborhoods", "How to complete: use NYC Planning's Population FactFinder and a walking visit to compare foot traffic, office density, subway access, gyms, salons, parks, weekend markets, and existing cafes. Write the top 3 neighborhoods and why each could work.", "Concept validation", "HIGH", "https://popfactfinder.planning.nyc.gov/"],
      ["Run a 25-person drink survey", "How to complete: make a short Google Form with favorite drinks, price comfort, neighborhood habits, dairy-free needs, and whether they would stop at a trailer cafe. Count clear buy-interest before spending big money.", "Concept validation", "HIGH", "https://forms.google.com/"],
      ["Plan a tiny sample tasting", "How to complete: test 2 lattes, 2 matchas, and 2 seasonal syrups with friends or a pop-up partner. Record ratings, comments, wait time, and whether each person would pay full price.", "Menu testing", "HIGH", "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"],
      ["Define the first customer", "How to complete: write one target customer profile with where they are, what they drink, what they will pay, and what makes Jessica's cafe different. Use this to decide locations, menu, and social content.", "Positioning", "MEDIUM", "https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan"]
    ]
  },
  {
    title: "Brand Foundation",
    description: "Give the cafe a name, look, voice, and first public impression.",
    color: "#9c5a3c",
    tasks: [
      ["Choose 10 brand name candidates", "How to complete: list 10 names, then check Google, domain availability, Instagram/TikTok handles, NY business name availability, and USPTO trademark search before choosing one.", "Naming", "HIGH", "https://apps.dos.ny.gov/publicInquiry/"],
      ["Create a basic visual direction", "How to complete: pick 3 colors, 2 fonts, logo mood, cup/signage references, and photo style. Keep it simple enough to apply to a trailer sign, menu board, Instagram, and cups.", "Identity", "MEDIUM", "https://www.canva.com/brand/"],
      ["Reserve social handles", "How to complete: once the name is chosen, reserve Instagram, TikTok, Gmail, and the domain. Keep the handle identical across platforms if possible.", "Social media", "MEDIUM", "https://domains.google/"],
      ["Draft the first 9 social posts", "How to complete: make a 3x3 Instagram grid: origin story, menu tests, trailer inspiration, matcha test, latte test, location scouting, supply run, brand poll, and launch waitlist.", "Marketing", "LOW", "https://business.instagram.com/getting-started"]
    ]
  },
  {
    title: "Legal and Licensing",
    description: "Track official setup without burying Jessica in government tabs.",
    color: "#375f8f",
    tasks: [
      ["Choose business structure", "How to complete: decide sole proprietor vs LLC. If forming an LLC, use NY Department of State guidance, then keep the filing receipt, operating agreement, and business address details together.", "Business setup", "HIGH", "https://dos.ny.gov/forming-limited-liability-company-new-york"],
      ["Apply for EIN after entity decision", "How to complete: after the entity decision, apply on the IRS site and save the EIN confirmation letter. The IRS notes legal entities should be formed before applying.", "Federal tax", "HIGH", "https://www.irs.gov/businesses/employer-identification-number"],
      ["Apply for NYS Certificate of Authority", "How to complete: register with NYS before collecting taxable sales. NYS says to apply at least 20 days before opening. Save the certificate and calendar filing deadlines.", "Sales tax", "CRITICAL", "https://www.tax.ny.gov/bus/doingbus/sell.htm"],
      ["Get NYC Mobile Food Vending License", "How to complete: apply for the individual vendor license, complete the food protection requirement, and save the license record. NYC states the license has no waiting list.", "NYC food compliance", "CRITICAL", "https://nyc-business.nyc.gov/nycbusiness/description/mobile-food-vending-license/apply"],
      ["Map the permit path", "How to complete: decide whether launch is private-property restricted-area, temporary event, or public street. Public street vending permits are limited; private/property-event validation should come first.", "NYC food compliance", "CRITICAL", "https://www.nyc.gov/site/doh/business/food-operators/mobile-and-temporary-food-vendors.page"],
      ["Research Restricted Area permit partners", "How to complete: list private lots, leased spaces, or Parks/event partners, then note whether the owner can provide the lease/contract required for the restricted-area path.", "Private property vending", "HIGH", "https://nyc-business.nyc.gov/nycbusiness/description/restricted-area-permit"],
      ["Check event permit needs", "How to complete: before any market or street fair, ask the organizer which permit is required. Some events may need a Temporary Food Service Establishment permit if no qualifying mobile permit is available.", "Events", "MEDIUM", "https://nyc-business.nyc.gov/nycbusiness/description/temporary-food-service-establishment-permit/apply"]
    ]
  },
  {
    title: "Trailer and Equipment",
    description: "Choose the unit, power, water, refrigeration, and coffee tools.",
    color: "#6f5b2f",
    tasks: [
      ["Decide trailer vs food truck", "How to complete: compare purchase cost, insurance, parking, towing, buildout, inspection path, service-window layout, and whether Jessica already has access to a tow vehicle.", "Vehicle", "CRITICAL", "https://www.nyc.gov/site/doh/business/food-operators/mobile-and-temporary-food-vendors.page"],
      ["Price espresso setup", "How to complete: price espresso machine, grinder, water filtration, knock box, tamping tools, pitcher rinser, spare parts, and service plan. Add realistic numbers to Budget.", "Coffee equipment", "CRITICAL", "https://sca.coffee/research/protocols-best-practices"],
      ["Plan water and sink requirements", "How to complete: write down fresh water, grey water, hand sink, warewashing, plumbing, and inspection questions. Confirm details with NYC DOHMH before final buildout.", "Buildout", "HIGH", "https://www.nyc.gov/site/doh/business/food-operators/mobile-and-temporary-food-vendors.page"],
      ["Plan power and cold storage", "How to complete: list every electrical load, then choose generator or shore power, refrigerator/freezer, ice storage, and extension/safety needs. Use a qualified electrician for final wiring.", "Buildout", "HIGH", "https://www.osha.gov/electrical"],
      ["Create inspection-ready layout", "How to complete: sketch where espresso, sinks, refrigeration, dry storage, trash, service window, fire safety, and staff movement go. Save a photo or PDF of the layout.", "Buildout", "MEDIUM", "https://www.nyc.gov/site/doh/business/food-operators/mobile-and-temporary-food-vendors.page"]
    ]
  },
  {
    title: "Menu and Supplies",
    description: "Turn drink ideas into repeatable recipes and a real shopping list.",
    color: "#7d4f82",
    tasks: [
      ["Finalize launch menu", "How to complete: choose a small menu: espresso drinks, iced lattes, matcha, one seasonal special, and 2-3 syrups. Avoid too many custom options for the first launch.", "Menu", "HIGH", "https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs"],
      ["Cost every drink", "How to complete: calculate espresso, milk, matcha, syrup, cup/lid/straw, ice, waste, and sales tax assumptions. Add menu price and cost per drink in Recipes.", "Pricing", "HIGH", "https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs"],
      ["Create opening inventory list", "How to complete: list cups, lids, sleeves, straws, napkins, beans, matcha, syrups, milks, ice, cleaning supplies, gloves, sanitizer, thermometers, trash bags, and receipt paper.", "Supplies", "HIGH", "https://www.fda.gov/food/buy-store-serve-safe-food/food-safety-your-kitchen"],
      ["Write opening and closing checklists", "How to complete: write the exact order for setup, handwashing/sanitizing, calibration, cash/POS, drink station, restocking, cleaning, trash, water, and shutdown.", "Operations", "MEDIUM", "https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety"]
    ]
  },
  {
    title: "Launch",
    description: "Book the first real day, capture feedback, and decide the next move.",
    color: "#9b473c",
    tasks: [
      ["Find 10 private location leads", "How to complete: add 10 leads in Locations: private lots, markets, gyms, salons, offices, campuses, and property owners. Track contact, rent, power, water, permission status, and notes.", "Location scouting", "CRITICAL", "https://nyc-business.nyc.gov/nycbusiness/wizard"],
      ["Pick the first soft launch date", "How to complete: choose one low-risk private-property or event pop-up with written permission. Confirm date, address, setup time, power/water, fee, expected foot traffic, and permit expectations.", "Launch", "HIGH", "https://nyc-business.nyc.gov/nycbusiness/description/temporary-food-service-establishment-permit/apply"],
      ["Set up payments", "How to complete: choose Square or Stripe, test card reader, tipping, taxes, receipts, refunds, and offline mode. Do one $1 test transaction before launch day.", "Payments", "HIGH", "https://stripe.com/terminal"],
      ["Create launch feedback form", "How to complete: make a short form for drink rating, price reaction, wait time, favorite item, and whether they would buy again. Put a QR code near the service window.", "Validation", "MEDIUM", "https://forms.google.com/"],
      ["Review launch numbers", "How to complete: after the soft launch, compare cups sold, revenue, costs, profit, best drinks, wait time, customer comments, and whether the same location deserves another date.", "Validation", "HIGH", "https://www.sba.gov/business-guide/manage-your-business"]
    ]
  }
];

const purchases = [
  {
    item: "Trailer or food truck",
    category: "Vehicle",
    priority: "CRITICAL",
    estimatedCost: 25000,
    vendor: "Used concession trailer / local builder",
    sourceUrl: "https://nyc-business.nyc.gov/nycbusiness/wizard",
    notes: "Recommendation: prove the menu and private-location path before buying. Compare used concession trailer, custom trailer build, and food truck. Confirm NYC permit/inspection path, plumbing, power, ventilation, service window, parking, insurance, and whether a tow vehicle is available."
  },
  {
    item: "Espresso machine",
    category: "Coffee equipment",
    priority: "CRITICAL",
    estimatedCost: 6600,
    vendor: "La Marzocco Linea Mini",
    sourceUrl: "https://lamarzoccousa.com/home-products/espresso-machines/linea-mini/",
    notes: "Recommendation: La Marzocco Linea Mini if Jessica wants a premium compact machine that feels credible for a small trailer/pop-up. It is expensive, but durable and compact. Confirm water, power, warranty, service access, and whether expected volume needs a true commercial multi-group machine."
  },
  {
    item: "Espresso machine - higher volume option",
    category: "Coffee equipment",
    priority: "HIGH",
    estimatedCost: 8500,
    vendor: "Nuova Simonelli Appia Life",
    sourceUrl: "https://nuovasimonelli.com/en/machine/appia-life-2/",
    notes: "Recommendation: look at Appia Life if the cafe expects heavier lines or wants a more traditional commercial workflow. Nuova Simonelli describes it as productive, reliable, and designed for consistency. Confirm dimensions, 220V requirements, generator sizing, and local service."
  },
  {
    item: "Commercial grinder",
    category: "Coffee equipment",
    priority: "HIGH",
    estimatedCost: 2500,
    vendor: "Mahlkonig E65S",
    sourceUrl: "https://www.mahlkoenig.us/products/e65s",
    notes: "Recommendation: Mahlkonig E65S for a polished cafe setup. It is built for coffee shops/restaurants and supports multiple programmed recipes. Good if consistency and speed matter more than saving upfront."
  },
  {
    item: "Espresso grinder - value commercial",
    category: "Coffee equipment",
    priority: "HIGH",
    estimatedCost: 1300,
    vendor: "Mazzer Super Jolly V Pro",
    sourceUrl: "https://www.mazzer.com/en/product/super-jolly-v-pro/",
    notes: "Recommendation: Mazzer Super Jolly V Pro is a strong lower-cost commercial grinder to compare. Mazzer positions it for small to medium cafes needing reliability and consistent results. Great research target before buying used."
  },
  {
    item: "Water filtration system",
    category: "Buildout",
    priority: "HIGH",
    estimatedCost: 650,
    vendor: "BWT bestmax",
    sourceUrl: "https://www.bwt-wam.com/en-us/products/filterkerzen/bwt-bestmax/",
    notes: "Recommendation: BWT bestmax or a similar espresso-specific filtration system. Water quality protects the espresso machine from scale and affects flavor. Have water tested before sizing the cartridge."
  },
  {
    item: "Fresh and grey water tanks",
    category: "Buildout",
    priority: "HIGH",
    estimatedCost: 900,
    vendor: "Concession trailer supplier",
    sourceUrl: "https://www.nyc.gov/site/doh/business/food-operators/mobile-and-temporary-food-vendors.page",
    notes: "Recommendation: buy tanks only after confirming NYC mobile unit requirements and the final trailer layout. Track fresh water capacity, grey water capacity, pump, drain access, winterization, and easy cleaning."
  },
  {
    item: "Refrigeration",
    category: "Cold storage",
    priority: "HIGH",
    estimatedCost: 1800,
    vendor: "Avantco 27-36 inch undercounter",
    sourceUrl: "https://www.avantcorefrigeration.com/product/178zuc27rhc/",
    notes: "Recommendation: Avantco front-breathing undercounter refrigerator is a practical budget-friendly commercial option to compare. It has ETL sanitation/electrical certifications and 115V plug. Confirm dimensions, ventilation, and trailer heat load."
  },
  {
    item: "Generator or power setup",
    category: "Power",
    priority: "HIGH",
    estimatedCost: 5000,
    vendor: "Honda EU7000iS",
    sourceUrl: "https://powerequipment.honda.com/generators/models/eu7000is",
    notes: "Recommendation: Honda EU7000iS is expensive but known for quiet inverter power and is rated 7000W 120/240V. Do not buy until every machine's wattage/amps are listed and an electrician confirms generator size, grounding, ventilation, and CO safety."
  },
  {
    item: "POS reader and stand",
    category: "Payments",
    priority: "HIGH",
    estimatedCost: 75,
    vendor: "Square Contactless and Chip Reader",
    sourceUrl: "https://squareup.com/us/en/hardware/contactless-chip-reader",
    notes: "Recommendation: start with Square Reader for contactless/chip if she wants simple mobile payments. Square says it accepts chip cards, contactless cards, Apple Pay, and Google Pay, and supports offline payments for up to 24 hours on current hardware."
  },
  {
    item: "POS reader - advanced option",
    category: "Payments",
    priority: "MEDIUM",
    estimatedCost: 299,
    vendor: "Stripe Reader S700",
    sourceUrl: "https://stripe.com/terminal/s700",
    notes: "Recommendation: Stripe Reader S700 is better if you later want custom checkout software. Stripe lists EMV, contactless, digital wallets, Wi-Fi, offline mode, and on-reader tipping/customer input. Square is easier for day one."
  },
  {
    item: "Launch cups, lids, sleeves",
    category: "Supplies",
    priority: "HIGH",
    estimatedCost: 450,
    vendor: "WebstaurantStore / Choice / EcoChoice",
    sourceUrl: "https://www.webstaurantstore.com/589/paper-hot-cups.html",
    notes: "Recommendation: order a sample kit first. Start with 8 oz, 12 oz, and 16 oz hot cups, matching lids, and sleeves. Test lid fit, cup strength, hand feel, and whether the cup looks good with stickers before buying cases."
  },
  {
    item: "Compostable cup option",
    category: "Supplies",
    priority: "MEDIUM",
    estimatedCost: 700,
    vendor: "World Centric",
    sourceUrl: "https://store.worldcentric.com/store/cups-and-lids/paper-hot-and-cold-cups",
    notes: "Recommendation: World Centric is worth comparing if the brand wants a sustainability angle. Confirm local commercial composting reality and test durability, lid fit, and cost per drink before committing."
  },
  {
    item: "Coffee beans and matcha",
    category: "Inventory",
    priority: "HIGH",
    estimatedCost: 350,
    vendor: "Partners Coffee",
    sourceUrl: "https://www.partnerscoffee.com/",
    notes: "Recommendation: test Partners Coffee first because it is Brooklyn-based and approachable. Try a reliable espresso blend plus one seasonal single-origin. For matcha, compare Kettl and Jade Leaf. Ask about wholesale minimums, training, delivery, and whether they can help dial in espresso."
  },
  {
    item: "Coffee beans - premium local option",
    category: "Inventory",
    priority: "HIGH",
    estimatedCost: 400,
    vendor: "Devocion",
    sourceUrl: "https://www.devocion.com/",
    notes: "Recommendation: Devocion is a strong brand fit if Jessica wants a premium Colombian specialty story. Their site emphasizes fast origin-to-cup freshness. Test espresso performance with milk and iced drinks, not just black coffee."
  },
  {
    item: "Coffee beans - wholesale support option",
    category: "Inventory",
    priority: "MEDIUM",
    estimatedCost: 400,
    vendor: "Stumptown Wholesale",
    sourceUrl: "https://www.stumptowncoffee.com/pages/wholesale",
    notes: "Recommendation: Stumptown is useful to compare because their wholesale program offers coffee-program support and cold brew options. Ask about training, equipment support, cold brew concentrate/kegs, and small-account minimums."
  },
  {
    item: "Coffee beans - cafe program option",
    category: "Inventory",
    priority: "MEDIUM",
    estimatedCost: 400,
    vendor: "La Colombe Wholesale",
    sourceUrl: "https://www.lacolombe.com/pages/wholesale",
    notes: "Recommendation: La Colombe is a recognizable wholesale option with cafe training/support. Compare price, minimum orders, brand fit, and whether Jessica wants a big-name roaster or a more local independent feel."
  },
  {
    item: "Matcha - premium cafe option",
    category: "Inventory",
    priority: "HIGH",
    estimatedCost: 250,
    vendor: "Kettl Tea Wholesale",
    sourceUrl: "https://kettl.co/pages/wholesale",
    notes: "Recommendation: Kettl is a strong premium matcha/tea partner to explore. They offer matcha, tea ware, training, and education for wholesale. Best if matcha becomes a signature drink, not an afterthought."
  },
  {
    item: "Matcha - accessible starter option",
    category: "Inventory",
    priority: "MEDIUM",
    estimatedCost: 150,
    vendor: "Jade Leaf Matcha",
    sourceUrl: "https://www.jadeleafmatcha.com/",
    notes: "Recommendation: Jade Leaf is easier to source for early recipe testing. Use unsweetened matcha for Jessica's real menu tests so she controls sweetness and can compare milk/syrup combinations."
  },
  {
    item: "Syrups and milks",
    category: "Inventory",
    priority: "HIGH",
    estimatedCost: 180,
    vendor: "Monin",
    sourceUrl: "https://www.monin.com/us/",
    notes: "Recommendation: start testing Monin vanilla, caramel, lavender, and seasonal flavors, plus whole milk and oat milk. Monin is a common cafe syrup brand and tends to taste more polished. Track cost per pump and customer favorite flavors."
  },
  {
    item: "Syrups - budget/common option",
    category: "Inventory",
    priority: "MEDIUM",
    estimatedCost: 150,
    vendor: "Torani Puremade",
    sourceUrl: "https://www.torani.com/products/category/puremade-syrups.html",
    notes: "Recommendation: Torani Puremade is easy to buy and has many coffeehouse flavors. Compare against Monin in blind taste tests. Pick only 2-3 launch syrups so the trailer stays fast and simple."
  },
  {
    item: "Syrups - French premium option",
    category: "Inventory",
    priority: "LOW",
    estimatedCost: 180,
    vendor: "1883 Maison Routin",
    sourceUrl: "https://www.1883.com/en/product/1883-coffee-syrup/",
    notes: "Recommendation: 1883 is worth testing for a premium flavor profile or signature drink. Do not overbuy at launch; one standout syrup can make the menu feel special without slowing service."
  },
  {
    item: "Milk and alt-milk launch set",
    category: "Inventory",
    priority: "HIGH",
    estimatedCost: 250,
    vendor: "Local dairy / Oatly / Califia / Minor Figures",
    sourceUrl: "https://www.baristainstitute.com/blog/jori-korhonen/january-2022/test-what-best-plant-based-milk-coffee",
    notes: "Recommendation: test whole milk plus oat milk first. Add almond only if survey demand is strong. Test steaming, iced separation, sweetness, cost, and how each pairs with matcha."
  },
  {
    item: "Food storage containers",
    category: "Supplies",
    priority: "MEDIUM",
    estimatedCost: 180,
    vendor: "Cambro",
    sourceUrl: "https://www.cambro.com/products/food-storage",
    notes: "Recommendation: Cambro containers are a restaurant standard for syrups, powders, backups, and dry goods. Buy a small set of 2 qt, 4 qt, and 6 qt containers with matching lids after the trailer storage layout is known."
  },
  {
    item: "Napkins, straws, gloves, cleaning supplies",
    category: "Supplies",
    priority: "HIGH",
    estimatedCost: 350,
    vendor: "Restaurant supply store",
    sourceUrl: "https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety",
    notes: "Recommendation: include sanitizer test strips, food-safe sanitizer, gloves, paper towels, trash bags, thermometer, espresso machine cleaner, grinder brush, microfiber towels, and labeled spray bottles. Confirm NYC inspection expectations."
  },
  {
    item: "Logo and signage",
    category: "Brand",
    priority: "MEDIUM",
    estimatedCost: 1200,
    vendor: "Local designer / Canva / sign shop",
    sourceUrl: "https://www.canva.com/brand/",
    notes: "Recommendation: keep first branding simple: logo, colors, menu board, trailer sign, cup stickers, and Instagram templates. Do not spend heavily until the name and menu are validated."
  },
  {
    item: "Commissary/storage deposit",
    category: "Compliance",
    priority: "HIGH",
    estimatedCost: 1500,
    vendor: "NYC commissary / shared commercial kitchen",
    sourceUrl: "https://www.nyc.gov/site/doh/business/food-operators/mobile-and-temporary-food-vendors.page",
    notes: "Recommendation: research commissaries or shared commercial kitchens early. Ask about mobile unit support, storage, water fill/grey water disposal, overnight parking, documentation, and monthly cost."
  }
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

async function upsertByFirst(model, where, data) {
  const existing = await model.findFirst({ where });
  if (existing) {
    return model.update({
      where: { id: existing.id },
      data
    });
  }
  return model.create({ data });
}

async function main() {
  for (const [index, phase] of phases.entries()) {
    const savedPhase = await upsertByFirst(
      prisma.phase,
      { title: phase.title },
      {
        title: phase.title,
        description: phase.description,
        color: phase.color,
        sortOrder: index + 1
      }
    );

    for (const [title, description, category, priority, sourceUrl] of phase.tasks) {
      await upsertByFirst(
        prisma.task,
        { title },
        {
          title,
          description,
          category,
          priority,
          sourceUrl,
          phaseId: savedPhase.id
        }
      );
    }
  }

  for (const purchase of purchases) {
    await upsertByFirst(
      prisma.purchase,
      { item: purchase.item },
      {
        item: purchase.item,
        category: purchase.category,
        priority: purchase.priority,
        estimatedCost: purchase.estimatedCost,
        vendor: purchase.vendor,
        sourceUrl: purchase.sourceUrl,
        notes: purchase.notes
      }
    );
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

  for (const [title, agency, description, priority, sourceUrl] of licenseItems) {
    await upsertByFirst(
      prisma.licenseItem,
      { title },
      {
        title,
        agency,
        description,
        priority,
        sourceUrl
      }
    );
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
