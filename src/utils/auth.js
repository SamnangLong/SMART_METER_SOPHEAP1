export function signUp({ email, username, password, serial }) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  if (users.find((u) => u.email === email)) {
    throw new Error("Email already registered");
  }
  const user = { email, username, password, serial };
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(user));
  return user;
}

export function signIn({ email, password }) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) throw new Error("Invalid email or password");
  localStorage.setItem("currentUser", JSON.stringify(user));
  return user;
}

export function signOut() {
  localStorage.removeItem("currentUser");
}

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  } catch {
    return null;
  }
}
