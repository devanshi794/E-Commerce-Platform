import Product from "../models/product.model.js";

// ================= Add Product =================

export const addProduct = async (req, res) => {

    try {

        const {
            title,
            slug,
            description,
            brand,
            category,
            subCategory,
            price,
            discountPrice,
            stock,
            sku,
            specifications,
            warranty
        } = req.body;

        const existingProduct = await Product.findOne({ slug });

        if (existingProduct) {

            return res.status(400).json({
                success: false,
                message: "Product already exists"
            });

        }

        let images = [];

        if (req.files && req.files.length > 0) {

            images = req.files.map(file => "/uploads/" + file.filename);

        }

        const product = await Product.create({

            title,
            slug,
            description,
            brand,
            category,
            subCategory,
            price,
            discountPrice,
            stock,
            sku,
            specifications,
            warranty,
            images

        });

        res.status(201).json({

            success: true,
            message: "Product Added Successfully",
            product

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Get All Products =================

export const getAllProducts = async (req, res) => {

    try {

        const { search } = req.query;

        let filter = {};

        if (search && search.trim() !== "") {

            filter = {
                $or: [
                    {
                        title: {
                            $regex: search,
                            $options: "i"
                        }
                    },
                    {
                        brand: {
                            $regex: search,
                            $options: "i"
                        }
                    }
                ]
            };

        }

        console.log("Search =", search);
        console.log("Filter =", filter);

        const products = await Product.find(filter)
            .populate("category")
            .sort({ createdAt: -1 });

        console.log("Products Found =", products.length);

        res.status(200).json({

            success: true,
            products

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Get Single Product =================

export const getProduct = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id)
            .populate("category");

        if (!product) {

            return res.status(404).json({

                success: false,
                message: "Product not found"

            });

        }

        res.status(200).json({

            success: true,
            product

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Update Product =================

export const updateProduct = async (req, res) => {

    try {

        const {
            title,
            slug,
            description,
            brand,
            category,
            subCategory,
            price,
            discountPrice,
            stock,
            sku,
            specifications,
            warranty,
            isFeatured,
            isActive
        } = req.body;

        const product = await Product.findById(req.params.id);

        if (!product) {

            return res.status(404).json({

                success: false,
                message: "Product not found"

            });

        }

        product.title = title || product.title;
        product.slug = slug || product.slug;
        product.description = description || product.description;
        product.brand = brand || product.brand;
        product.category = category || product.category;
        product.subCategory = subCategory || product.subCategory;
        product.price = price || product.price;
        product.discountPrice = discountPrice || product.discountPrice;
        product.stock = stock || product.stock;
        product.sku = sku || product.sku;
        product.specifications = specifications || product.specifications;
        product.warranty = warranty || product.warranty;
        product.isFeatured = isFeatured ?? product.isFeatured;
        product.isActive = isActive ?? product.isActive;

        if (req.files && req.files.length > 0) {

            product.images = req.files.map(file => "/uploads/" + file.filename);

        }

        await product.save();

        res.status(200).json({

            success: true,
            message: "Product Updated Successfully",
            product

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Delete Product =================

export const deleteProduct = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {

            return res.status(404).json({

                success: false,
                message: "Product not found"

            });

        }

        await Product.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,
            message: "Product Deleted Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Search Products =================

export const searchProducts = async (req, res) => {

    try {

        const keyword = req.query.keyword || "";

        const products = await Product.find({

            $or: [

                {
                    title: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    brand: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ]

        }).populate("category");

        res.status(200).json({

            success: true,
            products

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Filter Products =================

export const filterProducts = async (req, res) => {

    try {

        const { category, brand } = req.query;

        let filter = {};

        if (category) {

            filter.category = category;

        }

        if (brand) {

            filter.brand = brand;

        }

        const products = await Product.find(filter)
            .populate("category");

        res.status(200).json({

            success: true,
            products

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Featured Products =================

export const featuredProducts = async (req, res) => {

    try {

        const products = await Product.find({

            isFeatured: true,
            isActive: true

        }).populate("category");

        res.status(200).json({

            success: true,
            products

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ================= Related Products =================

export const relatedProducts = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {

            return res.status(404).json({

                success: false,
                message: "Product not found"

            });

        }

        const products = await Product.find({

            category: product.category,
            _id: { $ne: product._id },
            isActive: true

        })
        .limit(4)
        .populate("category");

        res.status(200).json({

            success: true,
            products

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};