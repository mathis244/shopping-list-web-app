import Member from "../models/memberModel.js";

/** @type {import("express").RequestHandler} */
export const createMember = async (req, res) => {
  try {
    const newMember = new Member(req.body);
    await newMember.save();

    res.status(200).json({ message: "OK" });
  } catch (err) {
    if (err.name === "ValidationError") {
      res.status(400).json({ error: "Bad Request" });
    } else {
      res.status(500).json({ error: "Internal server error." });
    }
  }
};

/** @type {import("express").RequestHandler} */
export const getMembers = async (req, res) => {
  try {
    const members = await Member.find();

    res.status(200).json(members);
  } catch (err) {
    res.status(500).json({ error: "Internal server error." });
  }
};

/** @type {import("express").RequestHandler} */
export const deleteMember = async (req, res) => {
  try {
    const deleted = await Member.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: "Member not found." });
    }
    res.status(200).json({ message: "OK" });
  } catch (err) {
    if (err.name === "CastError") {
      res.status(400).json({ error: "Invalid member id." });
    } else {
      res.status(500).json({ error: "Internal server error." });
    }
  }
};
