/**
 * LEXQUEST — Storage Utility
 * Wraps localStorage with JSON serialization and error handling
 */

const KEYS = {
  CURRENT_USER: "lq_current_user",
  USERS_DB: "lq_users_db",
};

// ─── User Database ──────────────────────────────────────────────

export function getAllUsers() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.USERS_DB)) || {};
  } catch {
    return {};
  }
}

export function saveAllUsers(users) {
  try {
    localStorage.setItem(KEYS.USERS_DB, JSON.stringify(users));
    return true;
  } catch {
    return false;
  }
}

export function getUserByUsername(username) {
  const users = getAllUsers();
  return users[username] || null;
}

// ─── Current Session ────────────────────────────────────────────

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.CURRENT_USER)) || null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user) {
  try {
    if (user) {
      localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.CURRENT_USER);
    }
    return true;
  } catch {
    return false;
  }
}

// ─── Auth Operations ────────────────────────────────────────────

export function registerUser(username, password, userType) {
  if (!username || !password || !userType) {
    return { success: false, error: "All fields are required" };
  }
  const trimmedUsername = username.trim();
  if (trimmedUsername.length < 3) {
    return { success: false, error: "Username must be at least 3 characters" };
  }
  if (password.length < 4) {
    return { success: false, error: "Password must be at least 4 characters" };
  }

  const users = getAllUsers();
  if (users[trimmedUsername]) {
    return { success: false, error: "Username already exists" };
  }

  const newUser = {
    username: trimmedUsername,
    password, // In production, this should be hashed
    userType,
    progress: {},
    totalStars: 0,
    createdAt: Date.now(),
  };

  users[trimmedUsername] = newUser;
  saveAllUsers(users);
  setCurrentUser(newUser);
  return { success: true, user: newUser };
}

export function loginUser(username, password) {
  const trimmedUsername = username.trim();
  const user = getUserByUsername(trimmedUsername);

  if (!user) {
    return { success: false, error: "Username not found" };
  }
  if (user.password !== password) {
    return { success: false, error: "Incorrect password" };
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  
  const lastLoginDate = user.lastLogin ? new Date(user.lastLogin) : null;
  const lastLoginDay = lastLoginDate ? new Date(lastLoginDate.getFullYear(), lastLoginDate.getMonth(), lastLoginDate.getDate()).getTime() : 0;
  
  const oneDay = 24 * 60 * 60 * 1000;
  const diffDays = Math.round((today - lastLoginDay) / oneDay);
  
  if (diffDays === 1) {
    // Logged in yesterday, increment streak
    user.streak = (user.streak || 0) + 1;
  } else if (diffDays > 1) {
    // Missed a day, reset streak
    user.streak = 1;
  } else if (!user.streak) {
    // First ever login
    user.streak = 1;
  }
  // If diffDays === 0, they already logged in today, keep current streak
  
  user.lastLogin = now.getTime();
  
  const users = getAllUsers();
  users[user.username] = user;
  saveAllUsers(users);

  setCurrentUser(user);
  return { success: true, user };
}

export function logoutUser() {
  setCurrentUser(null);
}

// ─── Progress Persistence ───────────────────────────────────────

/**
 * Saves level progress for a user
 * Only updates if new stars > existing stars
 * Returns updated user object
 */
export function saveLevelProgress(username, levelKey, stars, score) {
  const users = getAllUsers();
  const user = users[username];
  if (!user) return null;

  if (!user.progress) user.progress = {};

  const existing = user.progress[levelKey];
  const shouldUpdate = !existing || existing.stars < stars || (existing.stars === stars && existing.score < score);

  if (shouldUpdate) {
    user.progress[levelKey] = {
      stars,
      score,
      completedAt: Date.now(),
    };
  }

  // Recalculate total stars
  user.totalStars = Object.values(user.progress).reduce((sum, p) => sum + (p.stars || 0), 0);

  users[username] = user;
  saveAllUsers(users);
  setCurrentUser(user);
  return user;
}

/**
 * Get level progress for a user
 */
export function getLevelProgress(user, levelKey) {
  return user?.progress?.[levelKey] || null;
}

/**
 * Check if a level is unlocked
 * Level 1 is always unlocked; subsequent levels require previous level to have ≥1 star
 */
export function isLevelUnlocked(user, userType, levelNumber) {
  if (levelNumber === 1) return true;
  const prevKey = `${userType}_level_${levelNumber - 1}`;
  const prevProgress = getLevelProgress(user, prevKey);
  return prevProgress && prevProgress.stars >= 1;
}

/**
 * Calculate total possible stars for a user type
 */
export function getTotalPossibleStars(questions, userType) {
  const levels = questions[userType] || [];
  return levels.length * 3;
}
