import React, { useState, useEffect } from 'react';
import { Book, Settings, Download, Menu, X, Send, Zap, Heart, User, Plus, LogOut, Moon, Sun } from 'lucide-react';

const PlotForge = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [stories, setStories] = useState([]);
  const [currentStory, setCurrentStory] = useState(null);
  const [storyInput, setStoryInput] = useState('');
  const [plotSummary, setPlotSummary] = useState('');
  const [plotStructure, setPlotStructure] = useState('');
  const [characters, setCharacters] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Sample data for demonstration
  useEffect(() => {
    setStories([
      { id: 1, title: 'The Last Guardian', lastModified: '2 days ago' },
      { id: 2, title: 'Midnight in Paris', lastModified: '1 week ago' },
      { id: 3, title: 'The Quantum Thief', lastModified: '3 weeks ago' }
    ]);
  }, []);

  const plotStructures = [
    'Three-Act Structure',
    "Hero's Journey",
    'Seven-Point Story Structure',
    'Freytag\'s Pyramid',
    'The Fichtean Curve'
  ];

  // Logo Component
  const Logo = ({ size = 32 }) => (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="30" cy="30" r="20" fill="none" stroke="#94a3b8" strokeWidth="3" opacity="0.8"/>
        <circle cx="70" cy="30" r="20" fill="none" stroke="#94a3b8" strokeWidth="3" opacity="0.8"/>
        <circle cx="30" cy="70" r="20" fill="none" stroke="#94a3b8" strokeWidth="3" opacity="0.8"/>
        <circle cx="70" cy="70" r="20" fill="none" stroke="#94a3b8" strokeWidth="3" opacity="0.8"/>
        <circle cx="50" cy="50" r="15" fill="#1e293b" stroke="#94a3b8" strokeWidth="3"/>
        <circle cx="50" cy="50" r="6" fill="#94a3b8"/>
      </svg>
    </div>
  );

  // Story EKG Component
  const StoryEKG = () => {
    const ekgData = [10, 15, 12, 25, 30, 22, 45, 60, 35, 20, 15, 30, 55, 70, 45, 25, 15, 35, 50, 30];
    
    return (
      <div className={`p-6 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}>
        <h3 className="text-lg font-semibold mb-4 text-slate-300">Story Intensity EKG</h3>
        <div className="h-32 relative overflow-hidden">
          <svg viewBox="0 0 400 80" className="w-full h-full">
            <defs>
              <linearGradient id="ekgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="50%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
            </defs>
            <path
              d={`M 0 ${80 - ekgData[0]} ${ekgData.map((point, i) => `L ${(i * 400) / (ekgData.length - 1)} ${80 - point}`).join(' ')}`}
              fill="none"
              stroke="url(#ekgGradient)"
              strokeWidth="2"
              className="animate-pulse"
            />
          </svg>
        </div>
        <div className="mt-2 text-sm text-slate-400">
          <span className="inline-block w-3 h-3 bg-slate-600 rounded mr-2"></span>
          Low Intensity
          <span className="inline-block w-3 h-3 bg-slate-400 rounded mr-2 ml-4"></span>
          High Intensity
        </div>
      </div>
    );
  };

  // Character Card Component
  const CharacterCard = ({ character }) => (
    <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-md`}>
      <div className="flex items-center mb-2">
        <User className="w-5 h-5 text-slate-400 mr-2" />
        <h4 className="font-medium text-slate-200">{character.name}</h4>
      </div>
      <p className="text-sm text-slate-400 mb-2">{character.role}</p>
      <p className="text-sm text-slate-300">{character.description}</p>
    </div>
  );

  // Sidebar Component
  const Sidebar = () => (
    <div className={`fixed left-0 top-0 h-full w-64 ${darkMode ? 'bg-slate-900' : 'bg-gray-50'} shadow-xl z-50 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Logo size={24} />
            <span className="ml-3 text-xl font-bold text-slate-200">PlotForge</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="space-y-2">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className={`w-full text-left p-3 rounded-lg flex items-center transition-colors ${currentView === 'dashboard' ? 'bg-slate-800 text-slate-200' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
          >
            <Book className="w-4 h-4 mr-3" />
            My Stories
          </button>
          <button 
            onClick={() => setCurrentView('settings')}
            className={`w-full text-left p-3 rounded-lg flex items-center transition-colors ${currentView === 'settings' ? 'bg-slate-800 text-slate-200' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
          >
            <Settings className="w-4 h-4 mr-3" />
            Settings
          </button>
        </nav>

        <div className="mt-8">
          <h4 className="text-sm font-medium text-slate-400 mb-3">Recent Stories</h4>
          <div className="space-y-2">
            {stories.map(story => (
              <button 
                key={story.id}
                onClick={() => {
                  setCurrentStory(story);
                  setCurrentView('story');
                  setSidebarOpen(false);
                }}
                className="w-full text-left p-2 rounded text-sm text-slate-300 hover:bg-slate-800 transition-colors"
              >
                <div className="font-medium">{story.title}</div>
                <div className="text-xs text-slate-500">{story.lastModified}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Main Dashboard View
  const DashboardView = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-200">My Stories</h1>
        <button 
          onClick={() => setCurrentView('new-story')}
          className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Story
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map(story => (
          <div key={story.id} className={`p-6 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg hover:shadow-xl transition-shadow cursor-pointer`} onClick={() => {setCurrentStory(story); setCurrentView('story');}}>
            <h3 className="text-lg font-semibold text-slate-200 mb-2">{story.title}</h3>
            <p className="text-sm text-slate-400">Last modified: {story.lastModified}</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-xs text-slate-500">Click to open</span>
              <Download className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // New Story View
  const NewStoryView = () => (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-200 mb-2">Create Your Story</h1>
        <p className="text-slate-400">Enter your story idea and let PlotForge structure it for you</p>
      </div>

      <div className={`p-6 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}>
        <label className="block text-sm font-medium text-slate-300 mb-3">
          Your Story Idea
        </label>
        <textarea
          value={storyInput}
          onChange={(e) => setStoryInput(e.target.value)}
          placeholder="Describe your story idea in detail... characters, setting, conflict, themes, etc."
          className={`w-full h-40 p-4 rounded-lg border ${darkMode ? 'bg-slate-700 border-slate-600 text-slate-200' : 'bg-white border-gray-300 text-gray-900'} focus:ring-2 focus:ring-slate-400 focus:border-transparent resize-none`}
        />
        <button
          onClick={() => {
            setIsProcessing(true);
            // Simulate API call
            setTimeout(() => {
              setPlotSummary("A young orphan discovers they have magical abilities and must embark on a journey to defeat an ancient evil threatening their world.");
              setPlotStructure("Hero's Journey");
              setCharacters([
                { name: "Alex", role: "Protagonist", description: "A brave young person with hidden magical potential" },
                { name: "The Shadow Lord", role: "Antagonist", description: "An ancient evil seeking to plunge the world into darkness" },
                { name: "Mentor Sage", role: "Guide", description: "A wise old wizard who helps Alex understand their powers" }
              ]);
              setIsProcessing(false);
              setCurrentView('story-analysis');
            }, 2000);
          }}
          disabled={!storyInput.trim() || isProcessing}
          className="mt-4 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 text-white px-6 py-3 rounded-lg flex items-center transition-colors"
        >
          <Zap className="w-4 h-4 mr-2" />
          {isProcessing ? 'Generating Plot...' : 'Generate Plot Structure'}
        </button>
      </div>
    </div>
  );

  // Story Analysis View
  const StoryAnalysisView = () => (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-200">Story Analysis</h1>
        <div className="flex space-x-3">
          <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg flex items-center transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Plot Summary */}
      <div className={`p-6 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}>
        <h2 className="text-xl font-semibold text-slate-200 mb-4">Plot Summary</h2>
        <p className="text-slate-300 leading-relaxed">{plotSummary}</p>
      </div>

      {/* Plot Structure */}
      <div className={`p-6 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}>
        <h2 className="text-xl font-semibold text-slate-200 mb-4">Recommended Plot Structure</h2>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-slate-400 rounded-full mr-3"></div>
          <span className="text-lg text-slate-300">{plotStructure}</span>
        </div>
        <p className="mt-3 text-slate-400 text-sm">
          This structure best fits your story's themes and character development arc.
        </p>
      </div>

      {/* Story EKG */}
      <StoryEKG />

      {/* Characters */}
      <div className={`p-6 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}>
        <h2 className="text-xl font-semibold text-slate-200 mb-4">Character Profiles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {characters.map((character, index) => (
            <CharacterCard key={index} character={character} />
          ))}
        </div>
      </div>

      {/* What If Machine */}
      <div className={`p-6 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}>
        <h2 className="text-xl font-semibold text-slate-200 mb-4 flex items-center">
          <Zap className="w-5 h-5 mr-2" />
          What If Machine - Writing Coach
        </h2>
        <div className="space-y-4 max-h-64 overflow-y-auto mb-4">
          {chatMessages.length === 0 ? (
            <p className="text-slate-400 text-center py-8">
              Ask me anything about your story! Try "What if the protagonist had a different motivation?" or "How can I make the antagonist more compelling?"
            </p>
          ) : (
            chatMessages.map((message, index) => (
              <div key={index} className={`p-3 rounded-lg ${message.role === 'user' ? 'bg-slate-700 text-slate-200' : 'bg-slate-600 text-slate-200'}`}>
                <div className="text-xs text-slate-400 mb-1">{message.role === 'user' ? 'You' : 'Writing Coach'}</div>
                <div>{message.content}</div>
              </div>
            ))
          )}
        </div>
        <div className="flex space-x-3">
          <input
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask your writing coach anything..."
            className={`flex-1 p-3 rounded-lg border ${darkMode ? 'bg-slate-700 border-slate-600 text-slate-200' : 'bg-white border-gray-300 text-gray-900'} focus:ring-2 focus:ring-slate-400 focus:border-transparent`}
            onKeyPress={(e) => e.key === 'Enter' && chatInput.trim() && (() => {
              setChatMessages([...chatMessages, { role: 'user', content: chatInput }]);
              setTimeout(() => {
                setChatMessages(prev => [...prev, { role: 'assistant', content: 'That\'s an interesting perspective! Consider how this change might affect your character\'s growth arc and the overall theme of your story.' }]);
              }, 1000);
              setChatInput('');
            })()}
          />
          <button 
            onClick={() => {
              if (chatInput.trim()) {
                setChatMessages([...chatMessages, { role: 'user', content: chatInput }]);
                setTimeout(() => {
                  setChatMessages(prev => [...prev, { role: 'assistant', content: 'That\'s an interesting perspective! Consider how this change might affect your character\'s growth arc and the overall theme of your story.' }]);
                }, 1000);
                setChatInput('');
              }
            }}
            className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  // Settings View
  const SettingsView = () => (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-200">Settings</h1>
      
      <div className={`p-6 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}>
        <h2 className="text-lg font-semibold text-slate-200 mb-4">Appearance</h2>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-slate-300">Theme</div>
            <div className="text-sm text-slate-400">Choose your preferred theme</div>
          </div>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="text-slate-200">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-gray-50'} transition-colors duration-200`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-sm border-b ${darkMode ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <button onClick={() => setSidebarOpen(true)} className="text-slate-400 hover:text-slate-200 mr-4">
                <Menu className="w-5 h-5" />
              </button>
              <Logo size={32} />
              <h1 className="ml-3 text-2xl font-bold text-slate-200">PlotForge</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-slate-400 hover:text-slate-200">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <Sidebar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && <DashboardView />}
        {currentView === 'new-story' && <NewStoryView />}
        {currentView === 'story-analysis' && <StoryAnalysisView />}
        {currentView === 'settings' && <SettingsView />}
      </main>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default PlotForge;