import { signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";
import { auth } from "../../firebase-config";

const provider = new GoogleAuthProvider();

export const loginWithGoogle = async () => {
  // 1. Firebase login
  const result = await signInWithPopup(auth, provider);

  // 2. Get Firebase ID token
  const token = await result.user.getIdToken();

  // 3. Call backend (✅ CORRECT URL) "http://localhost:3000/api/firebase-login"
  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/firebase-login`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Backend login failed");
  }

  const data = await res.json();

  // 4. Save user
  localStorage.setItem("user", JSON.stringify(data.user));

  return data.user;
};

export const logoutUser = async () => {
  await signOut(auth);
  localStorage.removeItem("user");
};
