import React, { useState, useEffect } from "react";
import { Menu, X, Upload, Star, Sparkles, ArrowRight, Sun, Moon } from "lucide-react";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";

const heroCards = [
  { 
    img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=300&h=400&fit=crop", 
    label: "Search College",
    gradient: "from-purple-500 to-blue-600"
  },
  { 
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=300&h=400&fit=crop", 
    label: "Internship",
    gradient: "from-pink-500 to-orange-500"
  },
  { 
    img: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=300&h=400&fit=crop", 
    label: "Job",
    gradient: "from-green-500 to-teal-600"
  },
  { 
    img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop", 
    label: "Higher Study",
    gradient: "from-indigo-500 to-purple-600"
  },
];

const assessments = [
  {
    id: 1,
    title: "Career Personality Test",
    desc: "Discover your strengths and suitable career paths through comprehensive analysis.",
    color: "from-blue-500 via-blue-600 to-blue-700",
    icon: "🎯",
  },
  {
    id: 2,
    title: "Aptitude Assessment",
    desc: "Test your logical reasoning, problem-solving, and quantitative skills with precision.",
    color: "from-pink-500 via-pink-600 to-pink-700",
    icon: "🧠",
  },
  {
    id: 3,
    title: "Skill Gap Analysis",
    desc: "Identify the skills you need to improve for jobs and internships success.",
    color: "from-green-500 via-green-600 to-green-700",
    icon: "📊",
  },
  {
    id: 4,
    title: "Higher Studies Readiness",
    desc: "Check your preparedness for pursuing higher education opportunities.",
    color: "from-purple-500 via-purple-600 to-purple-700",
    icon: "🎓",
  },
];

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  // Check localStorage for user on component mount
  useEffect(() => {
    const user = localStorage.getItem("User");
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (selectedFile) {
      alert(`File "${selectedFile.name}" uploaded successfully ✅`);
      setSelectedFile(null);
    } else {
      alert("Please select a file to upload ⚠️");
    }
  };

  const handleGetStarted = () => {
    navigate(isLoggedIn ? "/assessments" : "/SignupPage");
  };

  // <<<--- NEW: LOGOUT HANDLER FUNCTION --- >>>
  const handleLogout = () => {
    localStorage.removeItem("User");
    setIsLoggedIn(false);
    navigate("/"); // Navigate to home to refresh UI and state
  };

  return (
    <div className={`${isDarkMode ? 'dark' : ''} bg-gradient-to-br from-slate-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/20 min-h-screen font-sans relative overflow-hidden transition-colors duration-500`}>
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-400/10 dark:from-blue-400/5 dark:to-purple-400/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -left-32 w-64 h-64 bg-gradient-to-br from-pink-400/10 to-orange-400/10 dark:from-pink-400/5 dark:to-orange-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-br from-green-400/10 to-teal-400/10 dark:from-green-400/5 dark:to-teal-400/5 rounded-full blur-3xl"></div>
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm transition-colors duration-300">
        <div className="container mx-auto px-6 md:px-10 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent tracking-wide flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            ED<span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">PILOT</span>
          </div>

          <ul className="hidden md:flex items-center space-x-8 text-gray-700 dark:text-gray-300 font-medium">

            <li>
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </li>
            <li>
              <Link
                to="/UniLogin"
                className="cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-105"
              >
                Institute Login
              </Link>
            </li>
            <li>
              <Link
                to="/ProfilePage"
                className="cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-105"
              >
                Profile
              </Link>
            </li>

            {isLoggedIn ? (
              <li>
                <button
                  onClick={handleLogout}
                  className="cursor-pointer hover:text-red-600 dark:hover:text-red-400 transition-all duration-300 hover:scale-105"
                >
                  Logout
                </button>
              </li>
            ) : (
              <li>
                <Link
                  to="/LoginPage"
                  className="cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-105"
                >
                  Login
                </Link>
              </li>
            )}

            <li>
              <button
                onClick={handleGetStarted}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-0.5"
              >
                {isLoggedIn ? "Take Assessment" : "GET STARTED"}
              </button>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {/* Mobile Dark/Light Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 text-gray-600 dark:text-gray-400"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* <<<--- MODIFIED: Mobile Dropdown --- >>> */}
        {isMenuOpen && (
          <div className="md:hidden px-6 pb-4 border-t border-gray-200/50 dark:border-gray-700/50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl transition-colors duration-300">
            <ul className="flex flex-col items-center space-y-4 pt-4">
              <li className="cursor-pointer font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Link to="/ProfilePage">Profile</Link>
              </li>

              {isLoggedIn ? (
                <li className="cursor-pointer font-medium text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors">
                  <button onClick={handleLogout}>Logout</button>
                </li>
              ) : (
                <li className="cursor-pointer font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <Link to="/LoginPage">Login</Link>
                </li>
              )}

              <li>
                <button
                  onClick={handleGetStarted}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 mt-2 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {isLoggedIn ? "Take Assessment" : "GET STARTED"}
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Hero */}
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 md:py-24 relative">
        <div className="max-w-xl space-y-8 text-center md:text-left mb-12 md:mb-0 relative z-10">
          <div className="flex items-center justify-center md:justify-start gap-2 text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-wide text-sm">
            <Star className="w-4 h-4 fill-current" />
            <span>Trusted by 3,50,000+ Users</span>
            <Star className="w-4 h-4 fill-current" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 dark:from-gray-100 dark:via-blue-100 dark:to-purple-100 bg-clip-text text-transparent leading-tight">
            Discover Yourself and Your{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Ideal Career Path
            </span>
          </h1>
          
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
            Get expert guidance, counselling and mentorship to explore colleges,
            internships, jobs, and higher studies that match your goals.
          </p>
          
          <button
            onClick={handleGetStarted}
            className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 flex items-center gap-2 mx-auto md:mx-0"
          >
            {isLoggedIn ? "Take Assessment" : "GET STARTED"}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Images */}
        <div className="grid grid-cols-2 gap-6 md:gap-8 relative z-10">
          {heroCards.map((item, index) => (
            <Link to = "/colleges" 
              key={index} 
              className="relative group cursor-pointer"
              style={{
                animationDelay: `${index * 200}ms`,
              }}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-500">
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-[160px] h-[200px] md:w-[320px] md:h-[280px] object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${item.gradient} opacity-0 group-hover:opacity-80 transition-opacity duration-300`}></div>
                
                {/* Label */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm shadow-xl px-4 py-2 rounded-xl text-gray-800 font-semibold text-sm md:text-base group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                  {item.label}
                </div>
              </div>
              
              {/* Floating decoration */}
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
            </Link>
          ))}
        </div>
      </div>

      {/* Assessments Section */}
      <section className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/20 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/10 py-20 relative transition-colors duration-500">
        <div className="container mx-auto px-6 md:px-20 text-center relative z-10">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-gray-900 to-blue-900 dark:from-gray-100 dark:to-blue-100 bg-clip-text text-transparent mb-6">
              Explore Our Assessments
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
            {assessments.map(({ id, title, desc, color, icon }) => (
              <div
                key={id}
                className={`rounded-2xl shadow-xl bg-gradient-to-br ${color} p-8 text-white flex flex-col items-center space-y-6 cursor-pointer hover:scale-105 transform transition-all duration-300`}
              >
                <div className="text-5xl">{icon}</div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-center text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upload Qualification Certificate Section */}
      <section className="container mx-auto px-6 md:px-20 py-16">
        <div className="max-w-xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-gray-100">
            Upload Your Qualification Certificate
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Upload your qualification certificate to verify your credentials and get better career recommendations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <input
              type="file"
              id="certificate-upload"
              onChange={handleFileChange}
              className="hidden"
            />
            <label
              htmlFor="certificate-upload"
              className="cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg font-semibold flex items-center gap-2"
            >
              <Upload className="w-5 h-5" /> Choose File
            </label>
            <button
              onClick={handleUpload}
              className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg font-semibold"
            >
              Upload
            </button>
          </div>
          {selectedFile && (
            <p className="mt-4 text-gray-700 dark:text-gray-300">
              Selected file: <strong>{selectedFile.name}</strong>
            </p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
