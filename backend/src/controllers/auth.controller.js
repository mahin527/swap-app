import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateOtp } from "../utils/generate.otp.js";
import { sendVerificationOtp } from "../utils/send.email.js";
import { createAccessToken, toPublicUser } from "../utils/auth.js";

export const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "all fields are required",
      });
    }

    if (name.length < 3) {
      return res.status(400).json({
        success: false,
        message: "name must be at least 3 characters.",
      });
    }

    const EMAIL_REGEX =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        message: "please enter a valid email address",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "password must be at least 6 characters",
      });
    }

    let user = await User.findOne({ email });
    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOtp();
    const otpExpire = new Date(Date.now() + 5 * 60 * 1000);

    if (user) {
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "something went wrong!",
    });
  }
};
