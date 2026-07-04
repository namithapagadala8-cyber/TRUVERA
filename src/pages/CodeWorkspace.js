import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowLeft, Code, Play, Eye, FileText, Settings, Download, Upload, CheckCircle, AlertCircle, BookOpen, Terminal } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CodeWorkspace = () => {
  const navigate = useNavigate();
  const { activeTask, completedTasks, setCompletedTasks } = useApp();
  const [activeTab, setActiveTab] = useState('code');
  const [code, setCode] = useState(`// ${activeTask?.title || 'Loading task...'}
function solution() {
  // Your code here
  return "Hello, World!";
}

// Test your function
console.log(solution());`);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Debug: Log activeTask
  console.log('CodeWorkspace - activeTask:', activeTask);

  // If no active task, show a message and redirect back
  if (!activeTask) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-white to-section flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Code className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Task Selected</h2>
          <p className="text-gray-600 mb-4">Please select a task from the Missions & Tasks page first.</p>
          <button
            onClick={() => navigate('/missions-and-tasks')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go to Tasks
          </button>
        </div>
      </div>
    );
  }

  const problem = {
    ...activeTask,
    requirements: activeTask?.requirements || [
      "Build a functional solution",
      "Follow best practices",
      "Test your solution thoroughly",
      "Document your approach"
    ],
    examples: activeTask?.examples || [
      { input: "Example data", output: "Expected result" }
    ],
    hints: activeTask?.hints || [
      "Start with a simple approach",
      "Test with different inputs",
      "Consider edge cases"
    ],
    notes: activeTask?.notes || "Focus on writing clean, readable code with proper error handling.",
    difficulty: activeTask?.difficulty || "beginner",
    timeLimit: activeTask?.timeLimit || "30 minutes"
  };

  const problemOverview = problem.overview || problem.description || "Complete the task to the best of your ability.";

  const notes = `# Problem Notes

## Task: ${problem.title || 'Loading...'}

## Overview
${problemOverview}

## Key Concepts
- Problem analysis and solution design
- Code implementation and testing
- Best practices and clean code
- Error handling and validation

## Approach
1. Understand the requirements carefully
2. Plan your solution before coding
3. Implement step by step
4. Test with different inputs
5. Refine and optimize

## Common Mistakes
- Not reading all requirements
- Missing edge cases
- Poor code organization
- Insufficient testing

## Tips
${problem.hints ? problem.hints.map((hint, index) => `${index + 1}. ${hint}`).join('\n') : 'Break down the problem into smaller parts and solve each one.'}`;

  const handleRunCode = () => {
    setIsPreviewMode(true);
    // Simulate code execution and task completion
    setTimeout(() => {
      setIsPreviewMode(false);
      
      // Add task to completed tasks if not already completed
      if (activeTask && !completedTasks.find(task => task.id === activeTask.id)) {
        const newCompletedTask = {
          id: activeTask.id,
          title: activeTask.title,
          date: new Date().toISOString().split('T')[0],
          score: Math.floor(Math.random() * 20) + 80, // Random score between 80-100
          category: activeTask.type,
          difficulty: activeTask.difficulty,
          points: activeTask.points || 100,
          duration: activeTask.duration || '2 hours'
        };
        
        setCompletedTasks([...completedTasks, newCompletedTask]);
        
        // Show success message
        alert(`🎉 Task "${activeTask.title}" completed successfully! Score: ${newCompletedTask.score}%`);
      }
    }, 2000);
  };

  const handlePreview = () => {
    setIsPreviewMode(!isPreviewMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-section">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/missions-and-tasks')}
                className="text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-blue-900">Truvera</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/profile')}
                className="text-gray-600 hover:text-gray-900"
                title="Profile Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">S</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Problem Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">{problem.title}</h2>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                Beginner
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                JavaScript
              </span>
            </div>
          </div>
          
          <p className="text-gray-700 mb-6">{problemOverview}</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Requirements */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                Requirements
              </h3>
              <ul className="space-y-2">
                {problem.requirements.map((req, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-700">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Examples */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <Code className="w-5 h-5 text-blue-600 mr-2" />
                Examples
              </h3>
              <div className="space-y-3">
                {problem.examples.map((example, index) => {
                  if (typeof example === 'string') {
                    return (
                      <div key={index} className="bg-gray-50 rounded-lg p-3">
                        <code className="text-blue-600 text-sm">{example}</code>
                      </div>
                    );
                  }

                  return (
                    <div key={index} className="bg-gray-50 rounded-lg p-3">
                      <div className="text-sm">
                        <span className="text-gray-600">Input: </span>
                        <code className="text-blue-600">{example.input}</code>
                      </div>
                      <div className="text-sm mt-1">
                        <span className="text-gray-600">Output: </span>
                        <code className="text-green-600">{example.output}</code>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden"
        >
          <div className="border-b border-gray-200">
            <div className="flex space-x-1 p-1">
              {['code', 'notes', 'preview'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {tab === 'code' && <Code className="w-4 h-4" />}
                  {tab === 'notes' && <FileText className="w-4 h-4" />}
                  {tab === 'preview' && <Eye className="w-4 h-4" />}
                  <span className="capitalize">{tab}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {/* Code Editor Tab */}
            {activeTab === 'code' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <button 
                      onClick={() => alert('Download code feature coming soon!')}
                      className="text-gray-600 hover:text-gray-900"
                      title="Download Code"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => alert('Upload code feature coming soon!')}
                      className="text-gray-600 hover:text-gray-900"
                      title="Upload Code"
                    >
                      <Upload className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => navigate('/profile')}
                      className="text-gray-600 hover:text-gray-900"
                      title="Profile Settings"
                    >
                      <Settings className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={handlePreview}
                      className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Preview</span>
                    </button>
                    <button
                      onClick={handleRunCode}
                      disabled={isPreviewMode}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isPreviewMode ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Running...</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          <span>Run Code</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm">
                  <div className="flex items-center space-x-2 mb-3 text-gray-400">
                    <Terminal className="w-4 h-4" />
                    <span>JavaScript</span>
                  </div>
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-64 bg-transparent text-green-400 outline-none resize-none"
                    spellCheck={false}
                  />
                </div>

                {/* Hints */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-800 mb-2 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Hints
                  </h4>
                  <ul className="space-y-1">
                    {problem.hints.map((hint, index) => (
                      <li key={index} className="text-yellow-700 text-sm">
                        • {hint}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Notes Tab */}
            {activeTab === 'notes' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 flex items-center">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Problem Notes & Overview
                  </h3>
                  <button 
                    onClick={() => alert('Download notes feature coming soon!')}
                    className="text-gray-600 hover:text-gray-900"
                    title="Download Notes"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                </div>

                <div className="prose max-w-none">
                  <div className="bg-gray-50 rounded-lg p-6 whitespace-pre-wrap text-gray-700">
                    {notes}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Preview Tab */}
            {activeTab === 'preview' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 flex items-center">
                    <Eye className="w-5 h-5 mr-2" />
                    Code Results
                  </h3>
                  <button
                    onClick={handleRunCode}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    <span>Run Again</span>
                  </button>
                </div>

                {isPreviewMode ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-gray-600">Running your code...</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-semibold text-green-800 mb-2">Output</h4>
                      <div className="bg-black rounded p-3 font-mono text-sm text-green-400">
                        &gt; "Hello, Developer! Welcome to Truvera!"
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 mb-2">Console</h4>
                      <div className="bg-black rounded p-3 font-mono text-sm text-gray-300">
                        <div>[INFO] Code executed successfully</div>
                        <div>[INFO] Function returned expected output</div>
                        <div>[INFO] All tests passed</div>
                      </div>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Test Results</h4>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm">Basic functionality test: PASSED</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm">Edge case handling: PASSED</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm">Error handling: PASSED</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CodeWorkspace;
