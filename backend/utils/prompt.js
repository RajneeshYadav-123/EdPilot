const createTestPrompt = (level, stream) => {
  let subjectDetails = '';
  if (level === '10th') {
    subjectDetails = 'The test should have 3 questions on Logical Reasoning, 3 on Numerical Ability, and 3 on Verbal Ability.';
  } else if (level === '12th') {
    switch (stream) {
      case 'PCM':
        subjectDetails = 'The test should be for a PCM (Physics, Chemistry, Math) student. Include 3 questions from Physics, 3 from Chemistry, and 3 from Math based on the 12th-grade curriculum.';
        break;
      case 'PCB':
        subjectDetails = 'The test should be for a PCB (Physics, Chemistry, Biology) student. Include 3 questions from Physics, 3 from Chemistry, and 3 from Biology based on the 12th-grade curriculum.';
        break;
      case 'Commerce':
        subjectDetails = 'The test should be for a Commerce student. Include 3 questions from Accountancy, 3 from Business Studies, and 3 from Economics based on the 12th-grade curriculum.';
        break;
      default:
        subjectDetails = 'The test should be a general aptitude test with 3 questions on Logical Reasoning and 3 on Verbal Ability.';
    }
  }

  return `
    You are an expert psychometrician. Generate a multi-disciplinary test for a student who has just completed class ${level}.
    ${subjectDetails} The difficulty should be moderate.
    IMPORTANT: Provide the output as a single valid JSON object. The JSON object must have a key "questions" which is an array.
    Each element in the array must be an object with keys: "id" (a unique number), "question_text", "options" (an array of 4 strings), and "correct_answer".
    Do not include any text or formatting outside of the JSON object.
  `;
};

const createAnalysisPrompt = (studentProfile) => {
  return `
    You are an expert career counselor AI. Your task is to provide stream and career recommendations for a student based on their academic performance and test scores.
    Analyze the following student profile: ${JSON.stringify(studentProfile)}
    Based on this comprehensive profile, provide a detailed analysis and recommendations.
    IMPORTANT: Provide the output as a single valid JSON object. The root object must have a key "analysis_report". This should contain:
    1. A "summary" (a brief, encouraging paragraph about the student's strengths).
    2. A "top_recommendations" key, which is an array of 2 recommended academic streams/career paths. Each object must have:
       - "recommendation_title" (e.g., "Science - Engineering Focus" or "Bachelor of Technology in Computer Science")
       - "reasoning" (a detailed explanation of why this path is a good fit based on their specific scores)
       - "potential_careers" (an array of 3-4 career paths).
    Do not include any text or formatting outside of the JSON object.
  `;
};

module.exports = { createTestPrompt, createAnalysisPrompt };