import nodemailer from "nodemailer";

// Test email configuration
const testEmail = async () => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.verify();
    console.log("✅ Email server is ready to send messages");
  } catch (error) {
    console.error("❌ Email server configuration error:", error);
  }
};

export default testEmail;
