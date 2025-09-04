"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navigationItems = [{ label: "Back to Home", href: "/" }];

const FileUpload = ({ file, setFile }: { file: File | null; setFile: any }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (
        [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ].includes(selectedFile.type) &&
        selectedFile.size <= 20 * 1024 * 1024
      ) {
        setFile(selectedFile);
      } else {
        alert("Invalid file. Only PDF, DOC, DOCX under 20MB allowed.");
      }
    }
  };

  return (
    <section className="w-full py-16 px-4 md:px-16 bg-gray-50">
      <div className="max-w-lg mx-auto text-center">
        <h2 className="text-2xl font-bold mb-6">Upload Files :</h2>
        <label
          htmlFor="fileInput"
          className="w-full flex flex-col items-center justify-center border-2 border-dashed border-gray-400 rounded-lg p-10 cursor-pointer hover:bg-gray-100"
        >
          <span className="text-gray-500 mb-2">📤 Drop files here</span>
          <span className="text-gray-400">or</span>
          <span className="mt-3 px-6 py-2 bg-blue-500 text-white rounded-lg shadow-md">
            Select file to upload
          </span>
          <input
            id="fileInput"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
        <p className="text-sm text-gray-500 mt-4">
          Accepted file formats: PDF, DOC, DOCX <br />
          Maximum file size: 20 MB
        </p>
        {file && (
          <p className="mt-2 text-green-600 font-medium">
            ✅ Selected: {file.name}
          </p>
        )}
      </div>
    </section>
  );
};

const QuestionBox = ({
  answers,
  setAnswers,
}: {
  answers: any;
  setAnswers: any;
}) => {
  const handleChange = (field: string, value: string) => {
    setAnswers((prev: any) => ({ ...prev, [field]: value }));
  };

  const questions = [
    { field: "fullName", label: "Full Name" },
    {
      field: "education",
      label: "What is your current level of Education and Field of Study?",
    },
    {
      field: "interests",
      label:
        "What are your main interests or strengths (technical, creative, management, etc.)?",
    },
    {
      field: "careerGoal",
      label:
        "What is your career goal - higher studies, jobs (private/govt jobs), or business/entrepreneurship?",
    },
    {
      field: "industries",
      label:
        "Which industries or fields are you most curious about? (e.g., IT, Engineering, Healthcare, Business, Arts, etc.)",
    },
  ];

  return (
    <section className="w-full py-16 px-4 md:px-16 bg-white space-y-6">
      {questions.map((q, idx) => (
        <div
          key={idx}
          className="max-w-lg mx-auto border border-gray-300 rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-semibold mb-4">{q.label}</h2>
          <input
            type="text"
            value={answers[q.field]}
            onChange={(e) => handleChange(q.field, e.target.value)}
            placeholder="Write your answer here..."
            className="w-full border-b border-gray-400 focus:border-blue-500 outline-none py-2 px-1 text-gray-700"
          />
        </div>
      ))}
    </section>
  );
};

export default function CareerGuidance() {
  const [file, setFile] = useState<File | null>(null);
  const [answers, setAnswers] = useState({
    fullName: "",
    education: "",
    interests: "",
    careerGoal: "",
    industries: "",
  });

  // Use your actual MongoDB user _id here
  const userObjectId = "64fae29c8f1b7c23f9b91234"; // <-- replace with logged-in user id

  const handleSubmit = async () => {
    if (!file) {
      alert("Please upload a resume before submitting.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("userId", userObjectId); // MongoDB ObjectId
      formData.append("fullName", answers.fullName);
      formData.append("education", answers.education);
      formData.append("interests", answers.interests);
      formData.append("careerGoal", answers.careerGoal);
      formData.append("industries", answers.industries);
      formData.append("resume", file);

      const res = await fetch("/api/resume", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Resume saved successfully!");
        setAnswers({
          fullName: "",
          education: "",
          interests: "",
          careerGoal: "",
          industries: "",
        });
        setFile(null);
      } else {
        alert("❌ Error: " + data.error);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <main className="w-full min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-[#ffffff1a] backdrop-blur-sm border-b border-[#00000033] shadow-md z-50 px-6 py-3">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logs.png"
              alt="Company Logo"
              width={120}
              height={60}
              className="w-[120px] h-auto"
            />
          </Link>
          <ul className="flex gap-4 md:gap-8">
            {navigationItems.map((item, index: number) => (
              <li key={index}>
                <Link
                  href={item.href}
                  className="text-white text-sm md:text-lg hover:opacity-80 transition-opacity"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative w-full min-h-[600px] md:min-h-[700px] text-white pt-24 md:pt-36">
        <Image
          fill
          className="object-cover"
          alt="Hero background"
          src="/rectangle479.png"
        />
      </header>

      {/* Questions + Upload */}
      <QuestionBox answers={answers} setAnswers={setAnswers} />
      <FileUpload file={file} setFile={setFile} />

      {/* Send Button */}
      <div className="text-center my-8">
        <button
          onClick={handleSubmit}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700"
        >
          Send
        </button>
      </div>

      {/* Footer */}
      <footer className="w-full bg-gray-900 text-white py-12 px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-lg">Got career-related questions?</p>
            <p className="text-2xl font-bold">+91 9876543210</p>
            <p className="mt-2">Talk to our experts.</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-xl font-semibold">Contact Us</p>
            <p>9, Stamp colony</p>
            <p>Chennai - 987 002</p>
          </div>
          <div className="flex items-center gap-3 mt-6">
            <Image src="/mail.png" alt="Mail" width={24} height={24} />
            <a href="mailto:stamp@gmail.com" className="underline">
              stamp@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
