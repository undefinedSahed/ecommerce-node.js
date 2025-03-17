const categoryModel = require("../models/categoryModel");
const subcategory = require("../models/subCategoryModel");

// Create a new Category
const createcategory = async (req, res) => {

    try {
        const { name, description } = req.body;
        if (!name || !description) {
            return res.status(400).json({
                error: "Name and description are required"
            })
        }

        const existingCategory = await category.find({ name })

        if (existingCategory.length > 0) {
            return res.status(400).json({
                error: "Category with this name already exists"
            })
        }

        const newCategory = new category({
            name,
            description
        })

        const savedCategory = await newCategory.save()

        res.status(200).json({
            success: "Category created successfully",
            category: savedCategory
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: "Failed to save category",
            error: err
        })
    }

}

// Create a new Subcategory
const createsubcategory = async (req, res) => {
    try {
        const { name, description, category } = req.body;
        if (!name || !description || !category) {
            return res.status(400).json({
                error: "Name, description and category are required"
            })
        }

        const existingCategory = await categoryModel.findById(category);
        if (!existingCategory) {
            return res.status(404).json({
                error: "Parent category not found",
            });
        }

        const existingSubCategory = await subcategory.find({ name })

        if (existingSubCategory.length > 0) {
            return res.status(400).json({
                error: "Subcategory with this name already exists"
            })
        }

        const newSubCategory = new subcategory({
            name,
            description,
            category
        })

        const savedSubCategory = await newSubCategory.save();
        existingCategory.subcategory.push(savedSubCategory._id);
        await existingCategory.save();

        res.status(200).json({
            success: "Subcategory created successfully",
            subcategory: savedSubCategory,
            category: existingCategory.name
        })

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: "Failed to save subcategory",
            error: err
        })
    }
}

// Update Category Status
const updateCategoryStatus = async (req, res) => {
    const { status, name } = req.body;

    if (status === 'rejected' || status === 'waiting') {
        const upDatedCategoryStatus = await categoryModel.findOneAndUpdate(
            { name },
            { $set: { status: status, isActive: false } },
            {new: true}
        )
        if (!upDatedCategoryStatus) {
            return res.status(404).json({
                error: "Category not found",
            });
        }
        res.status(200).json({
            success: "Category status updated successfully",
            category: upDatedCategoryStatus
        });
    } else if (status === 'approved') {
        const upDatedCategoryStatus = await categoryModel.findOneAndUpdate(
            { name },
            { $set: { status: status, isActive: true } }
        )
        if (!upDatedCategoryStatus) {
            return res.status(404).json({
                error: "Category not found",
            });
        }
        res.status(200).json({
            success: "Category status updated successfully",
            category: upDatedCategoryStatus
        });
    }
}

// Update Subcategory Status
const updateSubCategoryStatus = async (req, res) => {
    const { status, name } = req.body;

    if (status === 'rejected' || status === 'waiting') {
        const upDatedSubCategoryStatus = await subcategory.findOneAndUpdate(
            { name },
            { $set: { status: status, isActive: false } },
            {new: true}
        )
        if (!upDatedSubCategoryStatus) {
            return res.status(404).json({
                error: "Category not found",
            });
        }
        res.status(200).json({
            success: "Sub Category status updated successfully",
            subcategory: upDatedSubCategoryStatus
        });
    } else if (status === 'approved') {
        const upDatedSubCategoryStatus = await subcategory.findOneAndUpdate(
            { name },
            { $set: { status: status, isActive: true } },
            {new: true}
        )
        if (!upDatedSubCategoryStatus) {
            return res.status(404).json({
                error: "Category not found",
            });
        }
        res.status(200).json({
            success: "Category status updated successfully",
            subcategory: upDatedSubCategoryStatus
        });
    }
}

// Get all categories
const getCategories = async (req, res) => {
    const categories = await categoryModel.find({ isActive: true }).populate('subcategory');
    res.status(200).json({
        success: "Categories fetched successfully",
        categories
    });
}

// Get all subcategories
const getSubCategories = async (req, res) => {
    const subcategories = await subcategory.find({ isActive: true });
    res.status(200).json({
        success: "Categories fetched successfully",
        subcategories
    });
}

module.exports = { createcategory, createsubcategory, updateCategoryStatus, updateSubCategoryStatus, getCategories, getSubCategories };