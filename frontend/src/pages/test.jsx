import React, { useState } from 'react';

// --- Helper & UI Components ---

const Loader = ({ message }) => (
    <div className="text-center my-8">
        <svg className="animate-spin h-8 w-8 text-indigo-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-2 text-gray-600">{message}</p>
    </div>
);

const ErrorMessage = ({ message }) => (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
        <strong className="font-bold">Error: </strong>
        <span className="block sm:inline">{message}</span>
    </div>
);


const SelectionScreen = ({ onStartTest }) => {
    const [level, setLevel] = useState('10th');
    const [stream, setStream] = useState('PCM');
    const [boardScores, setBoardScores] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onStartTest({ level, stream, boardScores });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">1. Select Your Current Academic Level</label>
                <div className="flex space-x-4">
                    <label className="flex items-center">
                        <input type="radio" name="level" value="10th" checked={level === '10th'} onChange={(e) => setLevel(e.target.value)} className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
                        <span className="ml-2">10th Grade</span>
                    </label>
                    <label className="flex items-center">
                        <input type="radio" name="level" value="12th" checked={level === '12th'} onChange={(e) => setLevel(e.target.value)} className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
                        <span className="ml-2">12th Grade</span>
                    </label>
                </div>
            </div>

            {level === '12th' && (
                <div>
                    <label htmlFor="stream" className="block text-sm font-medium text-gray-700">2. Select Your Stream</label>
                    <select id="stream" name="stream" value={stream} onChange={(e) => setStream(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
                        <option value="PCM">PCM (Physics, Chemistry, Math)</option>
                        <option value="PCB">PCB (Physics, Chemistry, Biology)</option>
                        <option value="Commerce">Commerce</option>
                    </select>
                </div>
            )}

            <div>
                <label htmlFor="board-scores" className="block text-sm font-medium text-gray-700">
                    {level === '10th' ? '2. Enter Your 10th Grade Board Scores' : '3. Enter Your 12th Grade Board Scores'}
                </label>
                <textarea id="board-scores" rows="3" value={boardScores} onChange={(e) => setBoardScores(e.target.value)} className="mt-1 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border border-gray-300 rounded-md p-2" placeholder="Example: Math:92, Science:88, English:95"></textarea>
            </div>

            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Generate My Test
            </button>
        </form>
    );
};

const TestScreen = ({ questions, onSubmitTest }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const userAnswers = [];
        for (let [key, value] of formData.entries()) {
            const id = parseInt(key.split('-')[1]);
            userAnswers.push({ id, answer: value });
        }
        onSubmitTest(userAnswers);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            {questions.map((q, index) => (
                <div key={q.id}>
                    <p className="font-medium text-gray-900">{index + 1}. {q.question_text}</p>
                    <fieldset className="mt-4">
                        <div className="space-y-2">
                            {q.options.map((option, i) => (
                                <div key={i} className="flex items-center">
                                    <input id={`q${q.id}-${i}`} name={`question-${q.id}`} type="radio" value={option} required className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
                                    <label htmlFor={`q${q.id}-${i}`} className="ml-3 block text-sm text-gray-700">{option}</label>
                                </div>
                            ))}
                        </div>
                    </fieldset>
                </div>
            ))}
            <button type="submit" className="w-full mt-8 flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Submit & Get My Report
            </button>
        </form>
    );
};

const ResultsScreen = ({ report, onStartOver }) => (
    <div className="space-y-6">
        <div className="bg-indigo-50 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-gray-800">Your Personalized Summary</h2>
            <p className="mt-2 text-gray-600">{report.summary}</p>
        </div>
        <h2 className="text-xl font-semibold text-gray-800 pt-4">Top Recommendations</h2>
        {report.top_recommendations.map((rec, index) => (
            <div key={index} className="border border-gray-200 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-indigo-700">{rec.recommendation_title}</h3>
                <p className="mt-2 text-sm text-gray-600"><strong>Why it's a good fit:</strong> {rec.reasoning}</p>
                <div className="mt-4">
                    <h4 className="font-semibold text-gray-700">Potential Career Paths:</h4>
                    <ul className="list-disc list-inside mt-2 text-gray-600 space-y-1">
                        {rec.potential_careers.map(career => <li key={career}>{career}</li>)}
                    </ul>
                </div>
            </div>
        ))}
        <button onClick={onStartOver} className="w-full mt-8 flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">
            Start Over
        </button>
    </div>
);

// --- Main App Component ---

export default function Test() {
    const [screen, setScreen] = useState('selection'); // 'selection', 'test', 'results'
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [error, setError] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [report, setReport] = useState(null);
    const [studentProfile, setStudentProfile] = useState({});

    const API_BASE_URL = `${import.meta.env.VITE_API_URL}api/guidance`;

    const parseBoardScores = (scoreString) => {
        if (!scoreString) return null;
        try {
            const scores = scoreString.split(',').reduce((acc, item) => {
                const [key, value] = item.split(':');
                if (key && value && !isNaN(parseInt(value.trim()))) {
                    acc[key.trim().toLowerCase()] = parseInt(value.trim());
                }
                return acc;
            }, {});
            return Object.keys(scores).length > 0 ? scores : null;
        } catch (e) {
            return null;
        }
    };

    const handleStartTest = async (formData) => {
        setError(null);
        const parsedScores = parseBoardScores(formData.boardScores);
        if (!parsedScores) {
            setError("Please enter board scores in a valid format (e.g., Math:90, Science:85).");
            return;
        }

        const profile = {
            level: formData.level,
            ...(formData.level === '12th' && { stream: formData.stream }),
            boardScores: parsedScores
        };
        setStudentProfile(profile);

        setIsLoading(true);
        setLoadingMessage('Generating your personalized test...');

        try {
            const response = await fetch(`${API_BASE_URL}/generate-test`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ level: profile.level, stream: profile.stream }),
            });
            if (!response.ok) throw new Error(`Server error: ${response.statusText}`);
            const data = await response.json();
            setQuestions(data.questions);
            setScreen('test');
        } catch (err) {
            setError(`Failed to generate test. Make sure the backend server is running. (${err.message})`);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmitTest = async (userAnswers) => {
        if (userAnswers.length < questions.length) {
            setError("Please answer all questions before submitting.");
            return;
        }
        setError(null);
        setIsLoading(true);
        setLoadingMessage('Analyzing your results...');

        const payload = { ...studentProfile, userAnswers, originalQuestions: questions };

        try {
            const response = await fetch(`${API_BASE_URL}/submit-test`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error(`Server error: ${response.statusText}`);
            const data = await response.json();
            setReport(data.analysis_report);
            setScreen('results');
        } catch (err) {
            setError(`Failed to get recommendations. (${err.message})`);
        } finally {
            setIsLoading(false);
        }
    };

    const handleStartOver = () => {
        setScreen('selection');
        setQuestions([]);
        setReport(null);
        setError(null);
        setStudentProfile({});
    };

    const renderContent = () => {
        if (isLoading) return <Loader message={loadingMessage} />;

        switch (screen) {
            case 'test':
                return <TestScreen questions={questions} onSubmitTest={handleSubmitTest} />;
            case 'results':
                return <ResultsScreen report={report} onStartOver={handleStartOver} />;
            case 'selection':
            default:
                return <SelectionScreen onStartTest={handleStartTest} />;
        }
    };

    return (
        <div className="bg-gray-50 text-gray-800 flex items-center justify-center min-h-screen font-sans">
            <main className="container mx-auto p-4 max-w-2xl">
                <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-indigo-600">Career Guidance Test</h1>
                        <p className="text-gray-500 mt-2">Discover the best path for your future.</p>
                    </div>
                    {error && <ErrorMessage message={error} />}
                    {renderContent()}
                </div>
            </main>
        </div>
    );
}
