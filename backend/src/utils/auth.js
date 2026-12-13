import jwt from "jsonwebtoken";

export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "30d";

export const createAccessToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });

export const toPublicUser = (user, includeVerification = false) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  ...JWT_EXPIRES_IN(includeVerification && { isVerified: user.isVerified }),
});
