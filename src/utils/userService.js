// User management service using localStorage

// Get all users from localStorage
export const getUsers = () => {
  try {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
};

// Save users to localStorage
const saveUsers = (users) => {
  try {
    localStorage.setItem('users', JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users:', error);
  }
};

// Initialize with default user if no users exist
const initializeUsers = () => {
  const users = getUsers();
  if (users.length === 0) {
    // Add default user
    const defaultUser = {
      id: Date.now(),
      fullName: 'Default User',
      email: 'you@example.com',
      password: 'admin@123', // In production, this should be hashed
      createdAt: new Date().toISOString()
    };
    saveUsers([defaultUser]);
  }
};

// Register a new user
export const registerUser = (fullName, email, password) => {
  const users = getUsers();
  
  // Check if email already exists
  if (users.some(user => user.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, message: 'Email already registered!' };
  }

  // Create new user
  const newUser = {
    id: Date.now(),
    fullName: fullName.trim(),
    email: email.toLowerCase().trim(),
    password: password, // In production, hash this password
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);
  
  return { success: true, user: newUser };
};

// Login user
export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (user) {
    // Store current session
    localStorage.setItem('currentUser', JSON.stringify({
      id: user.id,
      email: user.email,
      fullName: user.fullName
    }));
    return { success: true, user };
  }

  return { success: false, message: 'Invalid email or password!' };
};

// Get current logged-in user
export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem('currentUser');
};

// Initialize users on first load
initializeUsers();
