import { sendEmail } from "../config/mailer.js";

export const sendVerificationOtp = async (email, name, otp) => {
  const htmlContent = `
   <div style="padding: 20px">
    <h2> Email Verification</h2>
    <p> Hello <strong>${name}</strong> </p>
    <p> Your OTP is: </p>
    <h2 style="letter-sapcing: 5px">${otp}</h2>
    <p>This otp is valid for 10 minutes</p>
    <p>Thank you</>
   </div>
  `;

  await sendEmail(email, "Verify Your Email", htmlContent);
};
