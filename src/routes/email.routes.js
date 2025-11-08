import express from "express";
import { upload } from "../middleware/upload.middleware.js";
import {
  uploadExcelFile,
  sendAllEmails,
  deleteUser,
  getUserStatus,
  getAllUsers,
  sendSingleEmail,
  sendMultipleEmails,
  deleteMultipleUsers,
} from "../controllers/email.controller.js";

const router = express.Router();



router.post("/upload", upload.single("file"), uploadExcelFile);
router.post("/send-many", sendMultipleEmails);
router.post("/users/delete-multiple", deleteMultipleUsers);
router.post("/send", sendAllEmails);
router.post("/send-one", sendSingleEmail);
router.delete("/user/:email", deleteUser);
router.get("/user/:email", getUserStatus);
router.get("/users", getAllUsers);

export default router;
