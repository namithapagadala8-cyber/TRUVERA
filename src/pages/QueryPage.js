import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, CheckCircle, Brain, Target, Users } from 'lucide-react';

const QueryPage = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [userType, setUserType] = useState('');

  const questions = {
    student: [
      {
        id: 1,
        question: "What is your primary learning goal?",
        icon: <Target className="w-6 h-6" />,
        options: [
          "Learn coding from scratch",
          "Improve existing coding skills",
          "Build a portfolio for jobs",
          "Prepare for technical interviews"
        ]
      },
      {
        id: 2,
        question: "Which programming areas interest you most?",
        icon: <Brain className="w-6 h-6" />,
        options: [
          "Web Development (Frontend/Backend)",
          "Mobile App Development",
          "Data Science & AI",
          "Cloud Computing & DevOps"
        ]
      },
      {
        id: 3,
        question: "How much time can you dedicate weekly?",
        icon: <GraduationCap className="w-6 h-6" />,
        options: [
          "Less than 5 hours",
          "5-10 hours",
          "10-20 hours",
          "More than 20 hours"
        ]
      }
    ],
    company: [
      {
        id: 1,
        question: "What type of roles are you looking to fill?",
        icon: <Users className="w-6 h-6" />,
        options: [
          "Junior Developers",
          "Senior Developers",
          "Full-stack Developers",
          "Specialized Roles (AI/ML, Cloud, etc.)"
        ]
      },
      {
        id: 2,
        question: "How quickly do you need to hire?",
        icon: <Target className="w-6 h-6" />,
        options: [
          "Immediately (within 2 weeks)",
          "Soon (within 1 month)",
          "Planning phase (2-3 months)",
          "Just exploring options"
        ]
      },
      {
        id: 3,
        question: "What's your preferred hiring approach?",
        icon: <Brain className="w-6 h-6" />,
        options: [
          "Review completed projects",
          "Technical assessments",
          "Portfolio-based evaluation",
          "Combined approach"
        ]
      }
    ],
    noncoding: [
      {
        id: 1,
        question: "Which non-coding tech role interests you?",
        icon: <Target className="w-6 h-6" />,
        options: [
          "Project Management",
          "Product Management",
          "Tech Sales",
          "DevOps & Infrastructure"
        ]
      },
      {
        id: 2,
        question: "What's your experience level in tech?",
        icon: <Brain className="w-6 h-6" />,
        options: [
          "Complete beginner",
          "Some tech knowledge",
          "Worked in tech before",
          "Tech industry professional"
        ]
      },
      {
        id: 3,
        question: "What's your career timeline?",
        icon: <GraduationCap className="w-6 h-6" />,
        options: [
          "Looking for immediate opportunities",
          "Planning career transition",
          "Exploring future options",
          "Skill enhancement"
        ]
      }
    ]
  };

  const handleUserTypeSelection = (type) => {
    setUserType(type);
    setCurrentQuestion(0);
    setAnswers({});
  };

  const handleAnswer = (answer) => {
    const newAnswers = { ...answers, [currentQuestion]: answer };
    setAnswers(newAnswers);

    if (currentQuestion < questions[userType].length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // All questions answered, proceed to login
      localStorage.setItem('userAnswers', JSON.stringify(newAnswers));
      localStorage.setItem('userType', userType);
      navigate('/login');
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      setUserType('');
      setCurrentQuestion(0);
      setAnswers({});
    }
  };

  if (!userType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-white to-section flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Truvera</h2>
            <p className="text-gray-600 mb-8">
              Let us personalize your experience by understanding your goals
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">I am a:</h3>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleUserTypeSelection('student')}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-xl text-left hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xl font-bold mb-2">Student</h4>
                  <p className="text-blue-100">Learn coding, build projects, and start your tech career</p>
                </div>
                <GraduationCap className="w-8 h-8 text-blue-200" />
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleUserTypeSelection('company')}
              className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white p-6 rounded-xl text-left hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xl font-bold mb-2">Company</h4>
                  <p className="text-gray-300">Find talented developers and build your team</p>
                </div>
                <Users className="w-8 h-8 text-gray-400" />
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleUserTypeSelection('noncoding')}
              className="w-full bg-gradient-to-r from-teal-600 to-teal-700 text-white p-6 rounded-xl text-left hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xl font-bold mb-2">Non-Coding Career</h4>
                  <p className="text-teal-100">Explore tech roles beyond programming</p>
                </div>
                <Target className="w-8 h-8 text-teal-200" />
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  const currentQ = questions[userType][currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-section flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full"
      >
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Question {currentQuestion + 1} of {questions[userType].length}</span>
            <button
              onClick={goBack}
              className="text-gray-500 hover:text-gray-700 text-sm"
            >
              Go Back
            </button>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-blue-600 h-2 rounded-full"
              initial={{ width: `${(currentQuestion / questions[userType].length) * 100}%` }}
              animate={{ width: `${((currentQuestion + 1) / questions[userType].length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            {currentQ.icon}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentQ.question}</h2>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {currentQ.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(option)}
              className="w-full text-left p-4 border-2 border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <span className="text-gray-800">{option}</span>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default QueryPage;
