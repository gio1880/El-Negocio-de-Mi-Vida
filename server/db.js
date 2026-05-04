import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

export function serialize(value) {
  return JSON.parse(
    JSON.stringify(value, (_key, innerValue) => {
      if (innerValue && typeof innerValue === "object" && typeof innerValue.toNumber === "function") {
        return innerValue.toNumber();
      }
      return innerValue;
    })
  );
}
