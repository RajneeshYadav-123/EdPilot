const geminiService = require('../services/gemini.service');

const generateTest = async (req, res) => {
  const { level, stream } = req.body; // level = '10th' or '12th', stream = 'PCM', 'PCB', 'Commerce' etc.

  if (!level) {
    return res.status(400).json({ error: 'Student level (10th/12th) is required.' });
  }
  if (level === '12th' && !stream) {
    return res.status(400).json({ error: 'Stream is required for 12th level students.' });
  }

  try {
    const testData = await geminiService.generateTestQuestions(level, stream);
    res.json(testData);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate test.' });
  }
};

const submitTest = async (req, res) => {
  const { level, stream, boardScores, userAnswers, originalQuestions } = req.body;

  if (!level || !boardScores || !userAnswers || !originalQuestions) {
    return res.status(400).json({ error: 'Missing required fields for submission.' });
  }

  try {

    let score = 0;
    userAnswers.forEach((userAnswer) => {
      const question = originalQuestions.find((q) => q.id === userAnswer.id);
      if (question && question.correct_answer === userAnswer.answer) {
        score++;
      }
    });
    const totalQuestions = originalQuestions.length;

    const studentProfile = {
      academicLevel: `Post ${level} Grade`,
      ...(level === '12th' && { stream: stream }),
      boardScores,
      aptitudeTestResult: `${score}/${totalQuestions}`,
    };

    
    const recommendations = await geminiService.getAnalysisReport(studentProfile);
    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to process test submission.' });
  }
};

module.exports = {
  generateTest,
  submitTest,
};
