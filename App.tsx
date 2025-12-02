import React, { useState, useEffect } from 'react';
// FIX: Import Transition type from framer-motion to resolve type error.
import { motion, AnimatePresence, Transition } from 'framer-motion';
import { FEATURES, FeatureId } from './constants';
import ChatView from './components/ChatView';
import ImageView from './components/ImageView';
import VideoView from './components/VideoView';
import DesignView from './components/DesignView';
import TextEnhanceView from './components/TextEnhanceView';
import VideoStructureView from './components/VideoStructureView';
import HashtagView from './components/HashtagView';
import VideoIdeaView from './components/VideoIdeaView';
import PromptGeneratorView from './components/PromptGeneratorView';
import AudioView from './components/AudioView';
import WebsiteBuilderView from './components/WebsiteBuilderView';
import { BottomNavBar } from './components/BottomNavBar';

const featureComponents: Record<FeatureId, React.ComponentType> = {
  CHAT: ChatView,
  IMAGE_GEN: ImageView,
  AUDIO_GEN: AudioView,
  VIDEO_GEN: VideoView,
  WEBSITE_BUILDER: WebsiteBuilderView,
  DESIGN_GEN: DesignView,
  PROMPT_GEN: PromptGeneratorView,
  TEXT_ENHANCE: TextEnhanceView,
  VIDEO_STRUCTURE: VideoStructureView,
  HASHTAG_GEN: HashtagView,
  VIDEO_IDEA: VideoIdeaView,
};

const App: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<FeatureId>('CHAT');
  const [theme, setTheme] = useState('dark'); // Default is set by script in index.html

  useEffect(() => {
    // Sync state with the class set by the initial script
    const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    setTheme(currentTheme);
  }, []);


  useEffect(() => {
    const root = window.document.documentElement;
    const favicon = document.getElementById('favicon') as HTMLLinkElement | null;
    const darkLogo = "https://i.imgur.com/LnOJ2tn.png";
    const lightLogo = "https://i.imgur.com/NvwRBDR.png";

    if (theme === 'dark') {
      root.classList.add('dark');
      if (favicon) favicon.href = darkLogo;
    } else {
      root.classList.remove('dark');
      if (favicon) favicon.href = lightLogo;
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const ActiveComponent = featureComponents[activeFeature];

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 },
  };

  // FIX: Explicitly define the type as Transition to prevent TypeScript from inferring 'type' as a generic string.
  const pageTransition: Transition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5,
  };

  return (
    <div className="min-h-screen w-full bg-white dark:bg-black text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300">
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 pb-28">
        <div className="w-full max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature}
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              {/* The feature name and description are removed for a cleaner UI */}
              {ActiveComponent && <ActiveComponent />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <BottomNavBar 
        activeFeature={activeFeature} 
        setActiveFeature={setActiveFeature}
        theme={theme}
        toggleTheme={toggleTheme}
      />
    </div>
  );
};

export default App;
