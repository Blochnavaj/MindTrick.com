// controllers/authController.js
import User from "../Model/User.js";

export const firebaseLogin = async (req, res) => {
  const { uid, email } = req.user;

  let user = await User.findOne({ uid });

  if (!user) {
    user = await User.create({ uid, email });
  }

  res.json({
    success: true,
    user: {
      email: user.email,
      role: user.role,
    },
  });
};
