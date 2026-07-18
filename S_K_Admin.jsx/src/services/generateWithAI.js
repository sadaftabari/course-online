// Services/generateWithAI.js
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY; // یا از .env بگیر

export const generateCourseDescription = async (title, mode = "full") => {
    console.log("Title:", title);
    
const prompt = mode === "mini"
  ? `Role: Senior Programming Instructor. 
     Task: Write a precise, 20-word description for a course titled "${title}". 
     Constraint: Focus strictly on programming/tech benefits. No intro, no filler, output only in Persian.`
  : `Role: Senior Software Engineering Instructor.
     Task: Write a high-quality, professional course description for "${title}".
     
     Context & Logic:
     - The topic is strictly related to Software Development and Programming.
     - If the title is ambiguous, prioritize the Programming/Tech interpretation.
     - Eliminate any references to gaming, physics, chemistry, or non-tech metaphors.
     
     Formatting & Length:
     - Length: 50 to 70 words.
     - Tone: Professional, pedagogical, and concise.
     - Start directly with the core value of the course (No "In this course", no "Welcome to").
     - Output: Only the Persian description.`;

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "meta-llama/llama-3.1-8b-instruct",
      messages: [{ role: "user", content: prompt }]
    })
  });

  if (!response.ok) {
    throw new Error("خطا در ارتباط با سرور هوش مصنوعی");
  }

  const data = await response.json();
  return data.choices[0].message.content.trim();
};