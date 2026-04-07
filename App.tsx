import React, { useState } from 'react';

import { mainScreen } from './src/screens/mainScreen';
import { skillScreen } from './src/screens/skillScreen';

const MainScreen = mainScreen;
const SkillScreen = skillScreen;

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'Main' | 'Skills'>('Main');

  return (
    currentScreen === 'Main' ? (
      <MainScreen onNavigateToSkills={() => setCurrentScreen('Skills')} />
    ) : (
      <SkillScreen onGoBack={() => setCurrentScreen('Main')} />
    )
  );
}



