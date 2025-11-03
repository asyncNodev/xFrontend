import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JwtPayload } from "@/types";

const JWT_SECRET = process.env.JWT_SECRET!;

export async function POST(req: NextRequest) {
  const body: { email: string; password: string; action: "signup" | "login" } =
    await req.json();

  if (body.action === "signup") {
    const hashed = await bcrypt.hash(body.password, 10);
    const user = await prisma.user.create({
      data: { email: body.email, password: hashed },
    });
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, {
      expiresIn: "7d",
    });
    return NextResponse.json({ token });
  }

  if (body.action === "login") {
    const user = await prisma.user.findUnique({ where: { email: body.email } });
    if (!user?.password)
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );

    const match = await bcrypt.compare(body.password, user.password);
    if (!match)
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, {
      expiresIn: "7d",
    });
    return NextResponse.json({ token });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
