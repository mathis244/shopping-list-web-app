import Item from "../models/itemModel.js";

/** @type {import("express").RequestHandler} */
export const createItem = async (req, res) => {
  try {
    const newItem = new Item(req.body);
    await newItem.save();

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
export const getItems = async (req, res) => {
  try {
    const items = await Item.find();

    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: "Internal server error." });
  }
};

/** @type {import("express").RequestHandler} */
export const deleteItem = async (req, res) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: "Item not found." });
    }
    res.status(200).json({ message: "OK" });
  } catch (err) {
    if (err.name === "CastError") {
      res.status(400).json({ error: "Invalid item id." });
    } else {
      res.status(500).json({ error: "Internal server error." });
    }
  }
};

/** @type {import("express").RequestHandler} */
export const filterItems = async (req, res) => {
  try {
    const { name, lowerPrice, upperPrice } = req.body;

    // Build the query so MongoDB does the filtering, not JavaScript.
    const query = {
      price: {
        $gte: Number(lowerPrice ?? 0),
        $lte: Number(upperPrice ?? Number.MAX_SAFE_INTEGER),
      },
    };
    if (name && name !== "ทั้งหมด") {
      query.name = name;
    }

    const items = await Item.find(query);

    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: "Internal server error." });
  }
};
