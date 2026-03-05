// controllers/authController.js
import User from "../Model/User.js";

export const firebaseLogin = async (req, res) => {
  try {
    const { uid, email } = req.user;

    // First try finding the user by email (useful for manually added admins)
    // Sort by role so 'admin' comes before 'user' in case of duplicates
    let user = await User.findOne({ email }).sort({ role: 1 });

    if (user) {
      // Update UID if it's missing or different
      if (user.uid !== uid) {
        user.uid = uid;
        await user.save();
      }
    } else {
      // Fallback: Check if we have the user by UID
      user = await User.findOne({ uid });

      if (user) {
        // If email changed, update it
        if (user.email !== email) {
          user.email = email;
          await user.save();
        }
      } else {
        // Create a completely new user
        user = await User.create({ uid, email, role: "user" });
      }
    }

    res.json({
      success: true,
      user: {
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Firebase Login Error:", error);
    res.status(500).json({ success: false, message: "Internal Server Error", error: error.message });
  }
};
