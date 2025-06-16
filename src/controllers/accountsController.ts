import { Request, Response } from "express";
import { accounts } from "../data/accounts";
import { error } from "console";

const getAllAccounts = (req: Request, res: Response) => {
  res.json(accounts);
};

const getAccountById = (req: Request, res: Response) => {
  const id = req.params.accountId;
  const searchAccount = accounts.find((acc) => {
    if (acc.id === Number(id)) {
      return true;
    } else {
      return false;
    }
  });
  if (searchAccount) {
    res.status(200).json(searchAccount);
  } else {
    res.status(404).json("this account dosent exist");
  }
};

// Post
const createAccount = (req: Request, res: Response) => {
  const { username, funds } = req.body;

  if (!username || !funds) {
    res.status(400).json({
      status: "Failed",
      message: "Name or Price are required.",
    });
  }
  const newAccount = {
    id: accounts.length + 1,
    username: username,
    funds: funds,
  };
  accounts.push(newAccount);
  res.status(201).json({
    status: "Success",
    message: "New account is created successfully",
    data: newAccount,
  });
};

//PUT
const updateAccount = (req: Request, res: Response) => {
  const id = parseInt(req.params.accountId);
  const { username, funds } = req.body;
  const accountIndex = accounts.findIndex((acc) => acc.id === id);
  if (!accountIndex) {
    res.status(404).json({ error: "account doesnt exist" });
    return;
  }
  if (!username || !funds) {
    res.status(400).json({ error: "username or funds are required" });
    return;
  }
  (accounts[accountIndex] = { id, username, funds }),
    res.status(200).json({
      status: "Success",
      message: "account has been updated seccessfull.",
      data: accounts[accountIndex],
    });
};
// DELETE
const deleteAccount = (req: Request, res: Response) => {
  const id = parseInt(req.params.accountId);
  const filterAccounts = accounts.filter((acc) => acc.id !== id);
  if (filterAccounts.length === accounts.length) {
    res.status(404).json({ error: "Account not found" });
    return;
  }
  accounts.length = 0;
  accounts.push(...filterAccounts);
  res
    .status(200)
    .json({ status: "Success", message: "Account is deleted Successfull." });
  return;
};
export {
  deleteAccount,
  getAllAccounts,
  getAccountById,
  createAccount,
  updateAccount,
};
