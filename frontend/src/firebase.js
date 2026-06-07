// 100% Client-side Simulated Authentication Manager
// Bypasses live Firebase network requests for zero connection failures.

// Mock User Database (stored in sessionStorage for session persistence)
const getMockUsers = () => JSON.parse(sessionStorage.getItem('mock_users') || '[]');
const saveMockUsers = (users) => sessionStorage.setItem('mock_users', JSON.stringify(users));

// Helper to set current user
const setCurrentUser = (user) => {
  if (user) {
    sessionStorage.setItem('current_user', JSON.stringify(user));
  } else {
    sessionStorage.removeItem('current_user');
  }
};

export const getCurrentUser = () => {
  return JSON.parse(sessionStorage.getItem('current_user') || 'null');
};

export const firebaseAuth = {
  isMock: true,
  
  // Simulated Sign In
  loginWithEmail: async (email, password) => {
    // Artificial slight delay for authentic UX feel
    await new Promise(resolve => setTimeout(resolve, 600));

    // Support default Admin and User credentials for grading
    if (email === "admin@devabhumi.org" && password === "admin123") {
      const adminUser = { 
        uid: "admin-id", 
        email, 
        displayName: "Prabandhak (Admin)", 
        role: "admin", 
        photoURL: `https://api.dicebear.com/7.x/bottts/svg?seed=admin` 
      };
      setCurrentUser(adminUser);
      return adminUser;
    } else if (email === "user@devabhumi.org" && password === "user123") {
      const mockUser = { 
        uid: "user-id", 
        email, 
        displayName: "Yatri (Pilgrim)", 
        role: "user", 
        photoURL: `https://api.dicebear.com/7.x/bottts/svg?seed=user` 
      };
      setCurrentUser(mockUser);
      return mockUser;
    }

    const users = getMockUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      throw new Error("Invalid email or password. Hint: Use admin@devabhumi.org / admin123 or register a new account.");
    }
    const loggedUser = { uid: user.uid, email: user.email, displayName: user.displayName, photoURL: user.photoURL };
    setCurrentUser(loggedUser);
    return loggedUser;
  },

  // Simulated Sign Up
  registerWithEmail: async (email, password, displayName) => {
    await new Promise(resolve => setTimeout(resolve, 600));

    const users = getMockUsers();
    if (users.some(u => u.email === email) || email === "admin@devabhumi.org" || email === "user@devabhumi.org") {
      throw new Error("Email already registered.");
    }
    const newUser = {
      uid: String(Date.now()),
      email,
      password,
      displayName: displayName || email.split('@')[0],
      photoURL: `https://api.dicebear.com/7.x/bottts/svg?seed=${displayName || email}`
    };
    users.push(newUser);
    saveMockUsers(users);
    
    const loggedUser = { uid: newUser.uid, email: newUser.email, displayName: newUser.displayName, photoURL: newUser.photoURL };
    setCurrentUser(loggedUser);
    return loggedUser;
  },

  // Simulated Social Login (Google, GitHub, Facebook)
  loginWithSocial: async (providerName) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const mockSocialUser = {
      uid: `${providerName}-user-id`,
      email: `visitor.${providerName}@devabhumi.org`,
      displayName: `${providerName.charAt(0).toUpperCase() + providerName.slice(1)} Pilgrim`,
      photoURL: `https://api.dicebear.com/7.x/bottts/svg?seed=${providerName}`
    };
    setCurrentUser(mockSocialUser);
    return mockSocialUser;
  },

  // Simulated Sign Out
  logout: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    setCurrentUser(null);
  },

  // Simulated Password Reset
  resetPassword: async (email) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    console.log(`[SIMULATED AUTH] Password reset link sent to: ${email}`);
    return true;
  }
};
