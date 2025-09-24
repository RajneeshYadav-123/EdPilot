require('dotenv').config();
const { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } = require('@google/generative-ai');
const { createTestPrompt, createAnalysisPrompt, createCollegePrompt } = require('../utils/prompt');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: 'gemini-1.5-flash',
  safetySettings: [
    { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH },
    { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH },
  ],
});

const parseJsonResponse = (text) => {
  const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Failed to parse JSON string:", jsonString);
    throw new Error("Invalid JSON response from API.");
  }
};

const fetchFromGemini = async (prompt) => {
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return parseJsonResponse(text);
  } catch (error) {
    console.error('Error fetching from Gemini API:', error);
    throw new Error('Failed to fetch or parse data from Gemini API.');
  }
};

const generateTestQuestions = async (level, stream) => {
  const prompt = createTestPrompt(level, stream);
  return fetchFromGemini(prompt);
};

const getAnalysisReport = async (studentProfile) => {
  const prompt = createAnalysisPrompt(studentProfile);
  return fetchFromGemini(prompt);
};

const findColleges = async (recommendationTitle) => {
  const prompt = createCollegePrompt(recommendationTitle);
  try {
    const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        tools: [{ "google_search": {} }],
    });
    const response = await result.response;
    const text = response.text();
    return parseJsonResponse(text);
  } catch (error) {
    console.error('Error finding colleges from Gemini API:', error);
    throw new Error('Failed to find colleges from Gemini API.');
  }
};

module.exports = { generateTestQuestions, getAnalysisReport, findColleges };