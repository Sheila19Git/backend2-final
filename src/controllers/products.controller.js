import Product from "../models/product.model.js";

export const getProducts = async (req, res) => {

  try {

    const products = await Product.find();

    res.json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

export const createProduct = async (req, res) => {

  try {

    const product = new Product(req.body);

    await product.save();

    res.status(201).json(product);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

export const updateProduct = async (req, res) => {

  res.send("Update product");

};

export const deleteProduct = async (req, res) => {

  res.send("Delete product");

};