import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Resume from "@/models/Resume";
import fs from "fs";
import path from "path";
import mongoose from "mongoose";

export async function POST(req) {
  try {
    await dbConnect();

    const formData = await req.formData();
    const userId = formData.get("userId"); // should be real ObjectId string from users collection
    const fullName = formData.get("fullName");
    const education = formData.get("education");
    const interests = formData.get("interests");
    const careerGoal = formData.get("careerGoal");
    const industries = formData.get("industries");
    const file = formData.get("resume");

    if (!userId || !mongoose.Types.ObjectId.isValid(userId))
      return NextResponse.json({ error: "Invalid User ID" }, { status: 400 });
    if (!file) return NextResponse.json({ error: "Resume file is required" }, { status: 400 });

    // Ensure uploads folder exists
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Save file
    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${Date.now()}-${file.name}`;
    const filePath = path.join(uploadsDir, fileName);
    fs.writeFileSync(filePath, buffer);

    // Save data in DB
    const newResume = new Resume({
      userId, // this is ObjectId string
      fullName,
      education,
      interests,
      careerGoal,
      industries,
      fileName: file.name,
      fileUrl: `/uploads/${fileName}`,
    });

    await newResume.save();

    return NextResponse.json({ message: "Resume saved successfully!" }, { status: 201 });
  } catch (error) {
    console.error("Error saving resume:", error);
    return NextResponse.json({ error: "Failed to save resume" }, { status: 500 });
  }
}
