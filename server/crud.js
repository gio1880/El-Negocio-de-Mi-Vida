import { z } from "zod";
import { prisma, serialize } from "./db.js";

const emptyToNull = (value) => (value === "" || value === undefined ? null : value);
const nullableString = z.preprocess(emptyToNull, z.string().nullable().optional());
const nullableDate = z.preprocess((value) => {
  if (!value) return null;
  return new Date(value);
}, z.date().nullable().optional());
const decimal = z.preprocess((value) => Number(value || 0), z.number().finite().min(0).optional());
const booleanValue = z.preprocess((value) => value === true || value === "true", z.boolean().optional());

const schemas = {
  tasks: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    category: z.string().min(1),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE", "BLOCKED"]).optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
    dueDate: nullableDate,
    sourceUrl: nullableString,
    notes: nullableString,
    phaseId: z.string().min(1)
  }),
  purchases: z.object({
    item: z.string().min(1),
    category: z.string().min(1),
    priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
    status: z.enum(["RESEARCH", "QUOTED", "ORDERED", "BOUGHT", "SKIPPED"]).optional(),
    estimatedCost: decimal,
    actualCost: decimal,
    vendor: nullableString,
    sourceUrl: nullableString,
    notes: nullableString
  }),
  recipes: z.object({
    name: z.string().min(1),
    category: z.string().min(1),
    ingredients: z.string().min(1),
    steps: z.string().min(1),
    servingSize: z.string().min(1),
    menuPrice: decimal,
    costPerDrink: decimal,
    allergens: nullableString,
    notes: nullableString
  }),
  licenses: z.object({
    title: z.string().min(1),
    agency: z.string().min(1),
    description: z.string().min(1),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE", "BLOCKED"]).optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
    dueDate: nullableDate,
    sourceUrl: nullableString,
    notes: nullableString
  }),
  locations: z.object({
    name: z.string().min(1),
    borough: z.string().min(1),
    contactName: nullableString,
    contactInfo: nullableString,
    locationType: z.string().min(1),
    permissionStatus: z.enum(["TODO", "IN_PROGRESS", "DONE", "BLOCKED"]).optional(),
    rentOrFee: decimal,
    powerAvailable: booleanValue,
    waterAvailable: booleanValue,
    targetDate: nullableDate,
    notes: nullableString
  }),
  notes: z.object({
    title: z.string().min(1),
    body: z.string().min(1),
    tag: z.string().min(1),
    pinned: booleanValue
  })
};

const models = {
  tasks: prisma.task,
  purchases: prisma.purchase,
  recipes: prisma.recipe,
  licenses: prisma.licenseItem,
  locations: prisma.locationLead,
  notes: prisma.note
};

const orderBy = {
  tasks: [{ status: "asc" }, { priority: "desc" }, { createdAt: "asc" }],
  purchases: [{ priority: "desc" }, { createdAt: "asc" }],
  recipes: [{ name: "asc" }],
  licenses: [{ priority: "desc" }, { createdAt: "asc" }],
  locations: [{ createdAt: "desc" }],
  notes: [{ pinned: "desc" }, { updatedAt: "desc" }]
};

function dataFor(resource, body, existing) {
  const parsed = schemas[resource].parse(body);

  if (resource === "tasks") {
    const nextStatus = parsed.status || existing?.status || "TODO";
    return {
      ...parsed,
      completedAt: nextStatus === "DONE" ? existing?.completedAt || new Date() : null
    };
  }

  return parsed;
}

export function registerCrudRoutes(app) {
  for (const resource of Object.keys(models)) {
    app.get(`/api/${resource}`, async (_req, res, next) => {
      try {
        const include = resource === "tasks" ? { phase: true } : undefined;
        const rows = await models[resource].findMany({ orderBy: orderBy[resource], include });
        res.json(serialize(rows));
      } catch (error) {
        next(error);
      }
    });

    app.post(`/api/${resource}`, async (req, res, next) => {
      try {
        const created = await models[resource].create({ data: dataFor(resource, req.body) });
        res.status(201).json(serialize(created));
      } catch (error) {
        next(error);
      }
    });

    app.put(`/api/${resource}/:id`, async (req, res, next) => {
      try {
        const existing = await models[resource].findUnique({ where: { id: req.params.id } });
        if (!existing) return res.status(404).json({ message: "Record not found." });
        const updated = await models[resource].update({
          where: { id: req.params.id },
          data: dataFor(resource, req.body, existing)
        });
        res.json(serialize(updated));
      } catch (error) {
        next(error);
      }
    });

    app.delete(`/api/${resource}/:id`, async (req, res, next) => {
      try {
        await models[resource].delete({ where: { id: req.params.id } });
        res.status(204).end();
      } catch (error) {
        next(error);
      }
    });
  }
}
