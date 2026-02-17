import User from "../Model/User.js";

export const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findOne({ uid: req.user.uid });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "admin") {
      return res.status(403).json({ message: "Admin access denied" });
    }

    next();
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};
