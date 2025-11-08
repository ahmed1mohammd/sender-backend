import nodemailer from "nodemailer";
import { getTemplate } from "../utils/emailTemplates.js";
import { User } from "../models/user.model.js";

export const sendEmails = async (users) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user:"am4505690@gmail.com",
      pass: "tcuj kqvg mqch asfs"
    }
  });

  for (const user of users) {
    try {
      const html = getTemplate(user.nationality)
        .replace("{{name}}", user.name);

      await transporter.sendMail({
        from: `"Conference Team" <am4505690@gmail.com>`,
        to: user.email,
        subject: "Official Invitation",
        html
      });

      await User.updateOne({ email: user.email }, { status: "Done" });
      console.log(`✅ Sent to ${user.email}`);
    } catch (err) {
      await User.updateOne({ email: user.email }, { status: "Failed" });
      console.log(`❌ Failed to ${user.email}:`, err.message);
    }
  }
};
