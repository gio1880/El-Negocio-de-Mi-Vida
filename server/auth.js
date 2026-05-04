import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "./db.js";

const COOKIE_NAME = "cafe_planner_token";

export function cookieOptions() {
  const isProduction = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    sameSite: isProduction ? "none" : "lax",
    secure: isProduction,
    maxAge: 1000 * 60 * 60 * 24 * 7
  };
}

export async function login(req, res) {
  const { email, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminEmail || !adminPasswordHash || !process.env.JWT_SECRET) {
    return res.status(500).json({ message: "Authentication is not configured." });
  }

  const emailMatches = String(email || "").trim().toLowerCase() === adminEmail.trim().toLowerCase();
  const passwordMatches = password ? await bcrypt.compare(password, adminPasswordHash) : false;

  if (!emailMatches || !passwordMatches) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  const user = await prisma.user.upsert({
    where: { email: adminEmail.toLowerCase() },
    update: {},
    create: {
      email: adminEmail.toLowerCase(),
      name: "Jessica"
    }
  });

  const token = jwt.sign({ sub: user.id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });

  res.cookie(COOKIE_NAME, token, cookieOptions());
  return res.json({ user });
}

export function logout(_req, res) {
  res.clearCookie(COOKIE_NAME, cookieOptions());
  return res.json({ ok: true });
}

export async function requireAuth(req, res, next) {
  try {
    const bearer = req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.slice(7)
      : null;
    const token = req.cookies?.[COOKIE_NAME] || bearer;

    if (!token) {
      return res.status(401).json({ message: "Authentication required." });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });

    if (!user) {
      return res.status(401).json({ message: "Authentication required." });
    }

    req.user = user;
    return next();
  } catch (_error) {
    return res.status(401).json({ message: "Authentication required." });
  }
}

export function currentUser(req, res) {
  return res.json({ user: req.user });
}
