const Product = require('../models/Product');

// Controller Methods
const productController = {
  
  // Get all products
  getAllProducts: async (req, res) => {
    try {
      const products = await Product.find().sort({ createdAt: -1 });
      res.status(200).json({
        success: true,
        count: products.length,
        data: products
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching products',
        error: error.message
      });
    }
  },
  
  // Render products page with EJS
  renderProductsPage: async (req, res) => {
    try {
      const products = await Product.find().sort({ createdAt: -1 });
      res.render('products', { 
        products: products,
        title: 'Product Management System'
      });
    } catch (error) {
      console.error('Error rendering products:', error);
      res.status(500).send('Error loading products page');
    }
  },
  
  // Create new product
  createProduct: async (req, res) => {
    try {
      const { productName, productId, category, price, manufactureDate, description, quantity } = req.body;
      
      // Check if product ID already exists
      const existingProduct = await Product.findOne({ productId });
      if (existingProduct) {
        return res.status(400).json({
          success: false,
          message: 'Product ID already exists'
        });
      }
      
      const newProduct = new Product({
        productName,
        productId,
        category,
        price,
        manufactureDate,
        description,
        quantity
      });
      
      await newProduct.save();
      console.log('✅ Product created successfully');
      res.redirect('/products');
      
    } catch (error) {
      console.error('❌ Error creating product:', error);
      res.status(500).send('Failed to create product');
    }
  },
  
  // Get edit page
  getEditPage: async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return res.status(404).send('Product not found');
      }
      res.render('editProduct', { 
        product: product,
        title: 'Edit Product'
      });
    } catch (error) {
      console.error('Error loading edit page:', error);
      res.status(500).send('Error loading edit page');
    }
  },
  
  // Update product
  updateProduct: async (req, res) => {
    try {
      const { productName, category, price, manufactureDate, description, quantity } = req.body;
      
      const updatedProduct = await Product.findByIdAndUpdate(
        req.params.id,
        {
          productName,
          category,
          price,
          manufactureDate,
          description,
          quantity
        },
        { new: true, runValidators: true }
      );
      
      if (!updatedProduct) {
        return res.status(404).send('Product not found');
      }
      
      console.log('✅ Product updated successfully');
      res.redirect('/products');
      
    } catch (error) {
      console.error('❌ Error updating product:', error);
      res.status(500).send('Failed to update product');
    }
  },
  
  // Delete product
  deleteProduct: async (req, res) => {
    try {
      const deletedProduct = await Product.findByIdAndDelete(req.params.id);
      
      if (!deletedProduct) {
        return res.status(404).send('Product not found');
      }
      
      console.log('✅ Product deleted successfully');
      res.redirect('/products');
      
    } catch (error) {
      console.error('❌ Error deleting product:', error);
      res.status(500).send('Failed to delete product');
    }
  },
  
  // Search products
  searchProducts: async (req, res) => {
    try {
      const { query, category } = req.query;
      let searchCriteria = {};
      
      if (query) {
        searchCriteria.productName = { $regex: query, $options: 'i' };
      }
      
      if (category && category !== 'All') {
        searchCriteria.category = category;
      }
      
      const products = await Product.find(searchCriteria).sort({ createdAt: -1 });
      
      res.render('products', {
        products: products,
        title: 'Search Results',
        searchQuery: query
      });
      
    } catch (error) {
      console.error('Error searching products:', error);
      res.status(500).send('Error searching products');
    }
  }
};

module.exports = productController;

