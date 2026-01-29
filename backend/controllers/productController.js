import Product from "../models/product.model.js"

export const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({createdAt: -1})
        res.status(200).json({success: true, data: products})
    } catch (error) {
        console.log("Error fetching products", error)
        res.status(500).json({success: false, message: "Internal server error"})
    }
}

export const getProductById = async (req, res) => {
    try {
        const id = req.params.id;

        const product = await Product.findById(id);

        if (!product) {
            res.status(404).json({success: false, message: "Product not found"})
        }

        res.status(200).json({success: true, data: product})
    } catch (error) {
        console.log("Error fetching product", error)
        res.status(500).json({success: false, message: "Internal server error"})
    }
}

export const createProduct = async (req, res) => {
    const product = req.body

    if (!product.name  || !product.price  || !product.image) {
        return res.status(400).json({success: false, message: "Please provide all fields"})
    }

    const newProduct = new Product(product);

    try {
        await newProduct.save();
        res.status(201).json({success: true, data: newProduct})
    } catch (error) {
        console.log("Error in creating product", error);
        res.status(500).json({ success: false, message: "Server Error"});
    }
}


export const updateProduct = async (req, res) => {
    const id = request.params.id;

    const product = req.body

    try {
        const product = Product.findByIdAndUpdate(id, product, {new: true})

        if (!product) {
            res.status(404).json({success: false, message: "No product found"})
        }
        
        res.status(201).json({success: true, data: product})
    } catch (error) {
        console.log("Error updating product", error);
        res.status(500).json({ success: false, message: "Server Error"});
    }
}

export const deleteProduct = async (req, res) => {
    const id = request.params.id;

    try {
        const product = Product.findByIdAndDelete(id)

        if (!product) {
            res.status(404).json({success: false, message: "No product found"})
        }
        res.status(201).json({success: true, data: product})
    } catch (error) {
        console.log("Error updating product", error);
        res.status(500).json({ success: false, message: "Server Error"});
    }
}