
const USER_KEY = "studyai-user";

// Simulate API delay
function delay(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Login user
export async function loginUser(email, password) {
  await delay();

  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  const user = {
    name: email.split("@")[0],
    email,
  };

  localStorage.setItem(USER_KEY, JSON.stringify(user));

  return user;
}

// Register user
export async function registerUser(name, email, password) {
  await delay();

  if (!name || !email || !password) {
    throw new Error("All fields are required");
  }

  const user = {
    name,
    email,
  };

  localStorage.setItem(USER_KEY, JSON.stringify(user));

  return user;
}

// Logout user
export async function logoutUser() {
  await delay();

  localStorage.removeItem(USER_KEY);

  return { success: true };
}

// Get currently logged-in user
export async function getCurrentUser() {
  await delay();

  const user = localStorage.getItem(USER_KEY);

  return user ? JSON.parse(user) : null;
}
