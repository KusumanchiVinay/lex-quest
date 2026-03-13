import React, { useState, useCallback } from "react";
import AuthPage from "./pages/AuthPage";
import LevelMapPage from "./pages/LevelMapPage";
import MCQGamePage from "./pages/MCQGamePage";
import TheoryGamePage from "./pages/TheoryGamePage";
import DashboardPage from "./pages/DashboardPage";
import { useAuth } from "./hooks/useAuth";
import "./styles/theme.css";

const SCREENS = {
  MAP: "map",
  GAME: "game",
  DASHBOARD: "dashboard",
};

export default function App() {
  const { user, register, login, logout, saveProgress } = useAuth();
  const [screen, setScreen] = useState(SCREENS.MAP);
  const [activeLevel, setActiveLevel] = useState(null);

  // Auth handler (called from AuthPage with mode, username, password, userType)
  const handleAuth = useCallback(
    (mode, username, password, userType) => {
      if (mode === "register") {
        return register(username, password, userType);
      } else {
        return login(username, password);
      }
    },
    [register, login]
  );

  const handleSelectLevel = useCallback((levelData) => {
    setActiveLevel(levelData);
    setScreen(SCREENS.GAME);
    window.scrollTo(0, 0);
  }, []);

  const handleOpenDashboard = useCallback(() => {
    setScreen(SCREENS.DASHBOARD);
    window.scrollTo(0, 0);
  }, []);

  const handleGameComplete = useCallback(
    (stars, score) => {
      if (activeLevel && user) {
        const levelKey = `${user.userType}_level_${activeLevel.level}`;
        saveProgress(levelKey, stars, score);
      }
      setScreen(SCREENS.MAP);
      setActiveLevel(null);
      window.scrollTo(0, 0);
    },
    [activeLevel, user, saveProgress]
  );

  const handleBack = useCallback(() => {
    setScreen(SCREENS.MAP);
    setActiveLevel(null);
    window.scrollTo(0, 0);
  }, []);

  // Not authenticated → show auth screen
  if (!user) {
    return <AuthPage onAuth={handleAuth} />;
  }

  // Game screen
  if (screen === SCREENS.GAME && activeLevel) {
    const isMCQ = user.userType === "citizen";

    return isMCQ ? (
      <MCQGamePage
        levelData={activeLevel}
        onComplete={handleGameComplete}
        onBack={handleBack}
      />
    ) : (
      <TheoryGamePage
        levelData={activeLevel}
        userType={user.userType}
        onComplete={handleGameComplete}
        onBack={handleBack}
      />
    );
  }

  // Dashboard screen
  if (screen === SCREENS.DASHBOARD) {
    return <DashboardPage user={user} onBack={handleBack} />;
  }

  // Map screen
  return (
    <LevelMapPage
      user={user}
      onSelectLevel={handleSelectLevel}
      onLogout={logout}
      onOpenDashboard={handleOpenDashboard}
    />
  );
}
