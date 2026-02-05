import { ObjectId } from "mongodb";
import { db } from "../utils/db.js";

const COLLECTION = "products";

const getCollection = () => db.collection(COLLECTION);

export const listProducts = async (req, res) => {
  try {
    const keywords = req.query.keywords;
    const category = req.query.category;
    const query = {};
    if (keywords) query.name = new RegExp(keywords, "i");
    if (category) query.category = new RegExp(category, "i");

    const products = await getCollection().find(query).limit(10).toArray();
    res.json({ data: products });
  } catch (error) {
    res.status(500).json({ message: String(error) });
  }
};

export const getProductById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid product id" });
    }
    const product = await getCollection().findOne({ _id: new ObjectId(id) });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ data: product });
  } catch (error) {
    res.status(500).json({ message: String(error) });
  }
};

export const createProduct = async (req, res) => {
  try {
    const productData = { ...req.body, created_at: new Date() };
    const result = await getCollection().insertOne(productData);
    res
      .status(201)
      .json({ message: `Product Id ${result.insertedId} has been created successfully` });
  } catch (error) {
    res.status(500).json({ message: String(error) });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid product id" });
    }
    const productId = new ObjectId(id);
    const updateData = { ...req.body, modified_at: new Date() };
    const result = await getCollection().updateOne(
      { _id: productId },
      { $set: updateData }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: `Product record ${productId} has been updated successfully` });
  } catch (error) {
    res.status(500).json({ message: String(error) });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid product id" });
    }
    const productId = new ObjectId(id);
    const result = await getCollection().deleteOne({ _id: productId });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: `Product record ${productId} has been deleted successfully` });
  } catch (error) {
    res.status(500).json({ message: String(error) });
  }
};
