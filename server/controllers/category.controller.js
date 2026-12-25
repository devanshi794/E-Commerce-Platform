import Category from "../models/category.model.js";

// ================= Add Category =================

export const addCategory = async (req, res) => {

    try {

        const { name, slug } = req.body;

        const existingCategory = await Category.findOne({ slug });

        if (existingCategory) {

            return res.status(400).json({

                success: false,
                message: "Category already exists"

            });

        }

        const category = await Category.create({

            name,
            slug

        });

        res.status(201).json({

            success: true,
            message: "Category Added Successfully",
            category

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Get All Categories =================

export const getAllCategories = async (req, res) => {

    try {

        const categories = await Category.find().sort({ createdAt: -1 });

        res.status(200).json({

            success: true,
            categories

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Get Single Category =================

export const getCategory = async (req, res) => {

    try {

        const category = await Category.findById(req.params.id);

        if (!category) {

            return res.status(404).json({

                success: false,
                message: "Category not found"

            });

        }

        res.status(200).json({

            success: true,
            category

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Update Category =================

export const updateCategory = async (req, res) => {

    try {

        const { name, slug, isActive } = req.body;

        const category = await Category.findById(req.params.id);

        if (!category) {

            return res.status(404).json({

                success: false,
                message: "Category not found"

            });

        }

        category.name = name || category.name;
        category.slug = slug || category.slug;
        category.isActive = isActive ?? category.isActive;

        await category.save();

        res.status(200).json({

            success: true,
            message: "Category Updated Successfully",
            category

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Delete Category =================

export const deleteCategory = async (req, res) => {

    try {

        const category = await Category.findById(req.params.id);

        if (!category) {

            return res.status(404).json({

                success: false,
                message: "Category not found"

            });

        }

        await Category.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,
            message: "Category Deleted Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};