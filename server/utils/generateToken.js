import jwt from "jsonwebtoken";

const generateToken = (res, user) => {
  return jwt.sign(
    { userId: user._id.toString(), tokenVersion: user.tokenVersion || 0 },
    process.env.JWT_SECRET,
    { expiresIn: "30d" }
  );
};

export default generateToken;
