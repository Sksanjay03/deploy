import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import nodemailer from "nodemailer";
import User from "@/models/User";
import { dbConnect } from "@/lib/db";

export async function POST(req) {
  try {
    await dbConnect();

    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate token
    const token = crypto.randomBytes(32).toString("hex");

    // Create new user with token
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      verificationToken: token,
    });

    // Send verification email
    const transporter = nodemailer.createTransport({
      service: "Gmail", // or use SMTP settings
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/verify-email?token=${token}`;

    await transporter.sendMail({
      from: `"Career App" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Verify your email",
      html: `<p>Hello ${name},</p>
             <p>Please verify your email by clicking the link below:</p>
             <a href="${verifyUrl}">${verifyUrl}</a>`,
    });

    return NextResponse.json({ message: "User registered successfully. Check your email to verify." }, { status: 201 });
  } catch (error) {
    console.error("❌ Error in register API:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
