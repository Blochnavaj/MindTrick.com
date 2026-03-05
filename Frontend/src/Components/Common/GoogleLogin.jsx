import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const GoogleLogin = () => {

  const { login } = useContext(AuthContext);

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const firebaseUser = result.user;

      const token = await firebaseUser.getIdToken();

      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/google`, {
        token,
      });

      login(res.data.user, res.data.token);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <button
      onClick={handleGoogleLogin}
      className="bg-red-500 text-white px-4 py-2 rounded-lg"
    >
      Login with Google
    </button>
  );
};

export default GoogleLogin;
