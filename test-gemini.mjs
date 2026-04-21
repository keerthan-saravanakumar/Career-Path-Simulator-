import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = "AIzaSyCQtBduzLtwiDQduT6D2KEqDlFa0VY58K4";
const genAI = new GoogleGenerativeAI(apiKey);

async function test() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent("Hello! Say OK if you can hear me.");
    console.log("Success gemini-2.5-flash:", result.response.text());
  } catch (error) {
    console.error("Error with gemini-2.5-flash:", error.message);
  }
}
test();
