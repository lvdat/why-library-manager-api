import Category from '../models/category.model.js';

// Create a new category
export const createCategory = async (req, res) => {
  try {
    const newCategory = await Category.create(req.body);

    res.status(201).json({
      success: true,
      data: {
        category: newCategory
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating category',
      error: error.message
    });
  }
};

// Get all categories
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .populate({
        path: 'childCategories',
        select: 'name description'
      });

    res.status(200).json({
      success: true,
      results: categories.length,
      data: {
        categories
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error getting categories',
      error: error.message
    });
  }
};

// Get a single category
export const getCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id)
      .populate({
        path: 'childCategories',
        select: 'name description'
      });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'No category found with that ID'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        category
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error getting category',
      error: error.message
    });
  }
};

// Update a category
export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'No category found with that ID'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        category
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating category',
      error: error.message
    });
  }
};

// Delete a category
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'No category found with that ID'
      });
    }

    // Check if category has child categories
    const childCategories = await Category.find({ parentCategory: req.params.id });
    if (childCategories.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete category with child categories. Please delete or reassign child categories first.'
      });
    }

    await category.deleteOne();

    res.status(204).json({
      success: true,
      data: null
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error deleting category',
      error: error.message
    });
  }
}; 