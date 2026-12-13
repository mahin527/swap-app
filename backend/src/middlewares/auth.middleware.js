import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "unathorized - token is missing",
      });
    }

    const token = authHeader.slice(7);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "user does not found",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.log("jwt error", error.message);

    return res.status(401).json({
      success: false,
      message:
        error.name === "TokenExpiredError"
          ? "your session has expired please login again"
          : "unauthorized - invalid token",
    });
  }
};

export const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "unauthorized - login first ",
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "access denied - admin only ",
    });
  }

  next();
};

export const requireSameUser = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      status: false,
      message: "unauthorized - please login first!",
    });
  }

  const requestedUser = req.body?.user || req.query?.user || req.params?.user;

  if (requestedUser && String(requestedUser) !== String(req.user._id)) {
    return res.status(403).json({
      status: false,
      message: "access denied",
    });
  }

  if (req.body) {
    req.body.user = req.user._id;
  }

  next();
};
