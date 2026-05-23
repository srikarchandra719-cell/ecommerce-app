const router = require("express").Router();
const Product = require("../models/Product");

router.post("/", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
});

router.get("/", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

router.delete("/:id", async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json("Product Deleted");
});

module.exports = router;