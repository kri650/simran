import Product from '../models/Product.js';

// @desc    Get all products
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get product by ID
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name,
      type: req.body.type,
      description: req.body.description,
      price: req.body.price,
      origin: req.body.origin,
      harvestInfo: req.body.harvestInfo,
      certification: req.body.certification,
      labReportUrl: req.body.labReportUrl,
      stock: req.body.stock,
      image: req.body.image,
      features: req.body.features || [],
      benefits: req.body.benefits || []
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = req.body.name || product.name;
      product.type = req.body.type || product.type;
      product.description = req.body.description || product.description;
      product.price = req.body.price || product.price;
      product.origin = req.body.origin || product.origin;
      product.harvestInfo = req.body.harvestInfo || product.harvestInfo;
      product.certification = req.body.certification || product.certification;
      product.labReportUrl = req.body.labReportUrl || product.labReportUrl;
      product.stock = req.body.stock !== undefined ? req.body.stock : product.stock;
      product.image = req.body.image || product.image;
      product.features = req.body.features || product.features;
      product.benefits = req.body.benefits || product.benefits;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
