import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

export const generateCareerSimulation = async (career, interests) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-flash-latest",
  });

  const prompt = `
  You are an expert career counselor and simulator.
  Generate a highly detailed and realistic career simulation for the role of "${career}".
  The user's interests/strengths are: ${interests || 'None specified'}.

  CRITICAL INSTRUCTION:
  The simulation MUST cover ALL of the following:
  1. The Career Journey (Education, Exams, Courses).
  2. Skills Breakdown (Technical, Soft, Tools).
  3. Time Investment (Total years, time per stage).
  4. Salary & Growth Expectations.
  5. Life After Becoming (Daily routine).
  6. Challenges & Reality Check (Competition, Failure rate, Stress).
  7. Backup plans if they fail.

  Return the response STRICTLY as a JSON object with NO markdown formatting.
  
  The JSON structure MUST match this exactly:
  {
    "careerName": "string",
    "summary": "Short 2 sentence overview of the journey to become this, and what the job entails.",
    "difficultyLevel": "string (e.g., Hard, Moderate, Extremely Competitive)",
    "timeInvestment": {
      "totalYears": "string (e.g., 6-8 Years)"
    },
    "timeline": [
      {
        "year": "string (e.g., Year 1-4, Year 5)",
        "phase": "string (e.g., Undergrad, Residency)",
        "description": "string (What happens here, including required education, courses)",
        "keyExams": ["string", "string"]
      }
    ],
    "skillsBreakdown": {
      "technical": ["string", "string"],
      "soft": ["string", "string"],
      "tools": ["string", "string"]
    },
    "salaryAndGrowth": {
      "starting": "string (e.g., ₹5LPA - ₹8LPA)",
      "midLevel": "string (e.g., ₹12LPA - ₹20LPA)",
      "topLevel": "string (e.g., ₹30LPA+)",
      "growthPath": "string (Brief description of career progression)"
    },
    "dailyRoutine": {
      "morning": "string",
      "afternoon": "string",
      "evening": "string"
    },
    "realityCheck": {
      "competitionLevel": "string (e.g., Very High)",
      "failureRate": "string (e.g., 60% drop out before completion)",
      "stressLevel": "string (e.g., High pressure during deadlines)",
      "commonMistakes": ["string", "string"]
    },
    "whatIfIFail": [
      {
        "alternativeCareer": "string",
        "reason": "string (Why it makes sense as a pivot)"
      }
    ]
  }
  `;

  try {
    const result = await model.generateContent({
      contents: [{ parts: [{ text: prompt }] }],
    });

    const text = result.response.text();
    
    console.log("Gemini output:", text);
    
    // Clean up potential markdown wrappers
    let cleanText = text.trim();
    if (cleanText.startsWith('```json')) {
      cleanText = cleanText.substring(7);
    } else if (cleanText.startsWith('```')) {
      cleanText = cleanText.substring(3);
    }
    
    if (cleanText.endsWith('```')) {
      cleanText = cleanText.substring(0, cleanText.length - 3);
    }

    return JSON.parse(cleanText.trim());
  } catch (error) {
    console.error("Gemini error:", error);
    console.warn("Using fallback mock data due to API error (Quota/Leaked Key)");
    
    const careerLower = career.toLowerCase();
    
    // Dynamic mock database for common student careers
    const mockDb = {
      "doctor (mbbs/md)": {
        careerName: career,
        summary: "The journey to become a Doctor requires immense dedication, starting with grueling entrance exams and extending through years of residency. The job involves saving lives, diagnosing complex conditions, and continuous medical learning.",
        difficultyLevel: "Extremely Competitive",
        timeInvestment: { totalYears: "10-12 Years" },
        timeline: [
          { year: "Years 1-5", phase: "MBBS Degree", description: "Rigorous study of human anatomy, pharmacology, and clinical rotations.", keyExams: ["NEET (UG)", "University Exams"] },
          { year: "Years 6-9", phase: "MD/MS (Postgrad)", description: "Specialization in fields like Surgery, Medicine, or Pediatrics.", keyExams: ["NEET (PG)"] },
          { year: "Years 10+", phase: "Residency/Fellowship", description: "Hands-on intensive hospital duty to become an attending physician.", keyExams: ["Board Certifications"] }
        ],
        skillsBreakdown: {
          technical: ["Clinical Diagnosis", "Surgical Procedures", "Pharmacology"],
          soft: ["Empathy", "High-stress Decision Making", "Communication"],
          tools: ["Stethoscope", "EMR Software", "Diagnostic Imaging"]
        },
        salaryAndGrowth: {
          starting: "₹60k - ₹80k/month (Resident)",
          midLevel: "₹15LPA - ₹25LPA",
          topLevel: "₹40LPA+",
          growthPath: "Resident -> Attending Physician -> Chief of Surgery / Department Head"
        },
        dailyRoutine: {
          morning: "Early hospital rounds checking on admitted patients, followed by outpatient consultations.",
          afternoon: "Performing surgeries, reviewing lab results, and consulting with other specialists.",
          evening: "Updating patient charts, reading medical journals, and occasionally handling emergency calls."
        },
        realityCheck: {
          competitionLevel: "Brutal (Less than 5% acceptance rate)",
          failureRate: "10-15% drop out during early med school",
          stressLevel: "Extremely High (Life and death situations)",
          commonMistakes: ["Ignoring mental health", "Choosing specialization for money rather than passion", "Poor work-life boundaries"]
        },
        whatIfIFail: [
          { alternativeCareer: "Hospital Administration", reason: "Uses medical knowledge to manage healthcare facilities effectively." },
          { alternativeCareer: "Medical Researcher", reason: "Focuses on developing new treatments without direct patient care pressure." }
        ]
      },
      "software engineer": {
        careerName: career,
        summary: "Software Engineers build the digital world, requiring strong logic and continuous adaptation to new tech. The job involves writing code, system design, and debugging complex applications.",
        difficultyLevel: "Moderate to Hard",
        timeInvestment: { totalYears: "4-5 Years" },
        timeline: [
          { year: "Years 1-4", phase: "B.Tech / B.Sc CS", description: "Learning data structures, algorithms, and core programming languages.", keyExams: ["JEE Main/Adv", "Semester Exams"] },
          { year: "Year 3-4", phase: "Internships", description: "Building real-world projects and preparing for technical interviews.", keyExams: ["Technical Coding Rounds"] }
        ],
        skillsBreakdown: {
          technical: ["Data Structures & Algorithms", "System Design", "Cloud Computing"],
          soft: ["Problem Solving", "Team Collaboration", "Adaptability"],
          tools: ["Git/GitHub", "VS Code", "Docker/Kubernetes"]
        },
        salaryAndGrowth: {
          starting: "₹8LPA - ₹12LPA",
          midLevel: "₹20LPA - ₹35LPA",
          topLevel: "₹50LPA+ (Staff/Principal)",
          growthPath: "Junior Dev -> Senior Engineer -> Staff Engineer / Engineering Manager"
        },
        dailyRoutine: {
          morning: "Daily standup meeting, reviewing pull requests, and focused coding sessions.",
          afternoon: "System design discussions, debugging complex issues, and writing unit tests.",
          evening: "Wrapping up code reviews, updating documentation, and learning new frameworks."
        },
        realityCheck: {
          competitionLevel: "High for Top Tech (FAANG)",
          failureRate: "High attrition rate in first 2 years due to burnout",
          stressLevel: "Moderate (High during production outages)",
          commonMistakes: ["Not learning foundational computer science concepts", "Ignoring soft skills and communication", "Jumping between tutorials without building projects"]
        },
        whatIfIFail: [
          { alternativeCareer: "Product Manager", reason: "Leverages technical understanding to guide product development." },
          { alternativeCareer: "Technical Writer", reason: "Uses coding knowledge to write documentation and tutorials for other developers." }
        ]
      },
      "civil services (upsc)": {
        careerName: career,
        summary: "Civil Services is one of the most prestigious and challenging paths, focusing on nation-building and administration. It requires vast knowledge of multiple subjects and exceptional analytical skills.",
        difficultyLevel: "Extremely Competitive",
        timeInvestment: { totalYears: "3-6 Years" },
        timeline: [
          { year: "Years 1-3", phase: "Undergraduate Degree", description: "Building a foundation in a chosen subject while reading NCERTs and newspapers.", keyExams: ["University Exams"] },
          { year: "Years 4-5+", phase: "Dedicated Preparation", description: "Intensive study of General Studies, Optional subjects, and answer writing practice.", keyExams: ["UPSC Prelims", "UPSC Mains", "Interview"] }
        ],
        skillsBreakdown: {
          technical: ["Public Administration", "Constitutional Law", "Macroeconomics"],
          soft: ["Decision Making", "Diplomacy", "Crisis Management"],
          tools: ["Government Portals", "Policy Frameworks"]
        },
        salaryAndGrowth: {
          starting: "₹56,100 + Allowances (Basic)",
          midLevel: "₹1,44,200 (Director Level)",
          topLevel: "₹2,50,000 (Cabinet Secretary)",
          growthPath: "SDM/Asst. Secretary -> District Magistrate -> Joint Secretary -> Cabinet Secretary"
        },
        dailyRoutine: {
          morning: "Reviewing daily administrative reports, holding public grievance meetings, and coordinating with local officials.",
          afternoon: "Field inspections, inter-departmental meetings, and policy implementation planning.",
          evening: "Clearing extensive paperwork, drafting policy recommendations, and attending official functions."
        },
        realityCheck: {
          competitionLevel: "Insane (<0.1% selection rate)",
          failureRate: "99.9% of candidates do not make the final list",
          stressLevel: "Very High (Political pressure and public expectations)",
          commonMistakes: ["Ignoring answer writing practice", "Over-reading instead of revising", "Not having a solid Plan B"]
        },
        whatIfIFail: [
          { alternativeCareer: "State Civil Services (PCS)", reason: "Slightly lower competition but similar administrative roles." },
          { alternativeCareer: "Think Tank Analyst / Policy Consultant", reason: "Utilizes the deep understanding of government policies and economics acquired during preparation." }
        ]
      }
    };

   
    const genericMock = {
      careerName: career,
      summary: `The journey to become a ${career} is highly challenging but rewarding, requiring years of focused preparation. The actual job involves dynamic problem solving and continuous learning in the field.`,
      difficultyLevel: "Competitive",
      timeInvestment: { totalYears: "4-6 Years" },
      timeline: [
        { year: "Years 1-3", phase: "Foundational Education", description: `Learning the core principles and academic background necessary for ${career}.`, keyExams: ["Entry Exams", "Core Certifications"] },
        { year: "Years 4-5", phase: "Practical Experience", description: "Gaining hands-on experience through internships, projects, or entry-level roles.", keyExams: ["Professional Licensing or Portfolio Review"] }
      ],
      skillsBreakdown: {
        technical: ["Domain specific analysis", "Project Management", "Technical application"],
        soft: ["Problem solving", "Communication", "Critical Thinking"],
        tools: ["Industry standard software", "Collaboration platforms"]
      },
      salaryAndGrowth: {
        starting: "₹4LPA - ₹8LPA",
        midLevel: "₹12LPA - ₹20LPA",
        topLevel: "₹30LPA+",
        growthPath: "Entry level -> Mid-level specialist -> Senior Lead / Management"
      },
      dailyRoutine: {
        morning: `Reviewing schedules, catching up on critical ${career}-related tasks, and planning daily objectives.`,
        afternoon: `Deep work, client/team meetings, and executing core professional tasks.`,
        evening: "Wrapping up reports, continuous learning about new trends, and preparation for the next day."
      },
      realityCheck: {
        competitionLevel: "High",
        failureRate: "Moderate drop-out rate during initial training phases",
        stressLevel: "Variable depending on deadlines and project scopes",
        commonMistakes: ["Ignoring networking opportunities", "Focusing only on theory instead of practical skills", "Failing to adapt to industry changes"]
      },
      whatIfIFail: [
        { alternativeCareer: "Related Consultant / Analyst", reason: "Leverages the same domain knowledge with less direct liability and competitive pressure." },
        { alternativeCareer: "Educator / Trainer", reason: `Allows you to use your extensive theoretical preparation in the ${career} field to guide others.` }
      ]
    };

    for (const key of Object.keys(mockDb)) {
      if (careerLower.includes(key.split(' ')[0])) {
        return mockDb[key];
      }
    }

    return genericMock;
  }
};

