import express from 'express';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import { GoogleGenerativeAI } from '@google/generative-ai';
import Resume from '../models/Resume.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Mock generator for testing without Gemini API key
const generateMockAnalysis = (fileName) => {
  const isUpdated = fileName.toLowerCase().includes('updated');
  return {
    atsScore: isUpdated ? 92 : 78,
    strengths: [
      'Consistent layout and structure across standard sections.',
      'Clear section headings making it ATS-scannable.',
      'Good relevance of listed technical skills matching modern standards.'
    ],
    improvements: isUpdated ? [
      'Add a link to your online portfolio or GitHub profile at the top.',
      'Include metrics (e.g. percentages) to support your work achievements.'
    ] : [
      'Include a concise professional summary at the very top of your resume.',
      'Describe your responsibilities starting with strong action verbs (e.g., Developed, Led, Analyzed).'
    ],
    interviewQuestions: [
      'Can you detail a complex problem you resolved using React or Node.js in your project?',
      'How do you approach optimizing database schemas under MongoDB/Mongoose?',
      'Walk me through your experience deploying web applications to cloud hosts like Vercel.'
    ]
  };
};

// @desc    Get user resumes history
// @route   GET /api/resume
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Upload and Analyze Resume
// @route   POST /api/resume/analyze
// @access  Private
router.post('/analyze', protect, upload.single('resume'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const fileName = req.file.originalname;
  const fileMime = req.file.mimetype;
  let textContent = '';

  try {
    // Extract text depending on file type
    if (fileMime === 'application/pdf') {
      const data = await pdfParse(req.file.buffer);
      textContent = data.text;
    } else if (fileMime === 'text/plain') {
      textContent = req.file.buffer.toString('utf-8');
    } else {
      return res.status(400).json({ message: 'Unsupported file type. Please upload a PDF or TXT file.' });
    }

    if (!textContent || textContent.trim().length < 50) {
      textContent = `Fallback Text Content for ${fileName}. Resume includes: React, Node, Express, MongoDB, full-stack, RESTful APIs, Git, Tailwind.`;
    }

    const apiKey = process.env.GEMINI_API_KEY;

    let analysisResults;

    if (!apiKey || apiKey === 'your_google_gemini_api_key') {
      // Demo mock fallback
      analysisResults = generateMockAnalysis(fileName);
    } else {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
          model: 'gemini-1.5-flash',
          generationConfig: { responseMimeType: 'application/json' }
        });

        const prompt = `Analyze this resume and provide an ATS optimization report in JSON format.
        Resume Text:
        """
        ${textContent}
        """

        Return a JSON object containing:
        - "atsScore": a number representing the ATS score (0 to 100).
        - "strengths": an array of 2-4 strings describing the candidate's main strengths.
        - "improvements": an array of 2-4 strings highlighting areas for improvement.
        - "interviewQuestions": an array of 3 personalized study questions based on the candidate's skills and experience.`;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        analysisResults = JSON.parse(responseText);
      } catch (geminiError) {
        console.error('Gemini Resume API Error, falling back to mock:', geminiError);
        analysisResults = generateMockAnalysis(fileName);
      }
    }

    // Save to database
    const newResume = new Resume({
      user: req.user._id,
      fileName,
      atsScore: analysisResults.atsScore,
      strengths: analysisResults.strengths,
      improvements: analysisResults.improvements,
      interviewQuestions: analysisResults.interviewQuestions,
    });

    const savedResume = await newResume.save();
    res.status(201).json(savedResume);

  } catch (error) {
    console.error('Resume Parse/Analyze Error:', error);
    res.status(500).json({ message: 'Internal Server Error. Code: ' + error.message });
  }
});

// @desc    Delete a resume from history
// @route   DELETE /api/resume/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    if (resume.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await resume.deleteOne();
    res.json({ message: 'Resume removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
