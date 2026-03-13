import { useState, useCallback } from "react";
import {
  getCurrentUser,
  registerUser,
  loginUser,
  logoutUser,
  saveLevelProgress,
} from "../utils/storage";

/**
 * useAuth — manages user session, auth operations, and progress saving
 */
export function useAuth() {
  const [user, setUser] = useState(() => getCurrentUser());

  const register = useCallback((username, password, userType) => {
    const result = registerUser(username, password, userType);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  }, []);

  const login = useCallback((username, password) => {
    const result = loginUser(username, password);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  }, []);

  const logout = useCallback(() => {
    logoutUser();
    setUser(null);
  }, []);

  const saveProgress = useCallback(
    (levelKey, stars, score) => {
      if (!user) return null;
      const updatedUser = saveLevelProgress(user.username, levelKey, stars, score);
      if (updatedUser) {
        setUser({ ...updatedUser });
      }
      return updatedUser;
    },
    [user]
  );

  return { user, register, login, logout, saveProgress };
}
