import { uploadExcel } from "../utils/excelToJson.js";
import { sendEmails } from "../services/email.service.js";
import { User } from "../models/user.model.js";


export const uploadExcelFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const users = await uploadExcel(req.file.path, req.body);
    await User.insertMany(users);

    res.status(200).json({
      message: "File uploaded and users saved",
      count: users.length
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ✅ Send all emails
export const sendAllEmails = async (req, res) => {
  try {
    const users = await User.find();
    await sendEmails(users);
    res.status(200).json({ message: "Emails sent successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// ✅ Send single email
export const sendSingleEmail = async (req, res) => {
  try {
    const { email, name, nationality } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });

    // 🔎 Check if user exists
    let user = await User.findOne({ email: email.trim().toLowerCase() });

    // 🆕 If not exist, create new
    if (!user) {
      user = await User.create({
        name: name || "Guest",
        email: email.trim().toLowerCase(),
        nationality: nationality || "Unknown",
        status: "Pending",
      });
    }

    // 📧 Send the email
    await sendEmails([user]);

    // ✅ Update status after sending
    user.status = "Done";
    await user.save();

    res.status(200).json({
      message: `Email sent successfully to ${user.email}`,
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Send multiple emails
export const sendMultipleEmails = async (req, res) => {
  try {
    const { users } = req.body; // [{ email, name, nationality }, ...]
    if (!users || !Array.isArray(users) || users.length === 0) {
      return res.status(400).json({ message: "Users array is required" });
    }

    const preparedUsers = [];

    for (const u of users) {
      if (!u.email) continue;

      const email = u.email.trim().toLowerCase();
      let user = await User.findOne({ email });

      // 🆕 If not exist, create new
      if (!user) {
        user = await User.create({
          name: u.name || "Guest",
          email,
          nationality: u.nationality || "Unknown",
          status: "Pending",
        });
      }

      preparedUsers.push(user);
    }

    if (preparedUsers.length === 0) {
      return res.status(400).json({ message: "No valid users to send" });
    }

    // 📧 Send all emails
    await sendEmails(preparedUsers);

    // ✅ Update all statuses
    await Promise.all(
      preparedUsers.map(async (u) => {
        u.status = "Done";
        await u.save();
      })
    );

    res.status(200).json({
      message: `✅ Emails sent successfully to ${preparedUsers.length} users`,
      count: preparedUsers.length,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ✅ Delete user
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findOneAndDelete({ email: req.params.email });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserStatus = async (req, res) => {
  try {
    const email = req.params.email || req.query.email || req.body.email;
    if (!email) return res.status(400).json({ message: "Email is required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      name: user.name,
      email: user.email,
      status: user.status
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// ✅ Delete multiple users
export const deleteMultipleUsers = async (req, res) => {
  try {
    const { emails } = req.body; // array of emails
    if (!emails || !Array.isArray(emails) || emails.length === 0)
      return res.status(400).json({ message: "No emails provided" });

    const result = await User.deleteMany({ email: { $in: emails } });
    res.status(200).json({
      message: `${result.deletedCount} users deleted successfully`,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// ✅ Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, { _id: 0, __v: 0 }).sort({ name: 1 });
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
