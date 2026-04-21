import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = "AIzaSyBwnHcWEZTktuTGDObLoTEZJmPieY-yYY0";
const genAI = new GoogleGenerativeAI(apiKey);

async function test() {
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await res.json();
    console.log("Models:", JSON.stringify(data.models?.map(m => m.name), null, 2));
  } catch (error) {
    console.error("Error:", error);
  }
}
test();
