import { Router } from "express";
import {
  createAccount,
  deleteAccount,
  getAccountById,
  getAllAccounts,
  updateAccount,
} from "../controllers/accountsController";

const router = Router();
router.get("/", getAllAccounts);
router.post("/", createAccount);
router.get("/:accountId", getAccountById);
router.put("/:accountId", updateAccount);
router.delete("/:accountId", deleteAccount);

export default router;
