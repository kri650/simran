import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Product type is required'],
    enum: [
      'Forest Honey', 
      'Raw Honey', 
      'Tulsi Honey', 
      'Mustard Honey',
      'Acacia Honey',
      'Wildflower Honey',
      'Eucalyptus Honey',
      'Jamun Honey',
      'Lychee Honey',
      'Neem Honey',
      'Sunflower Honey',
      'Sidr Honey',
      'Manuka Honey',
      'Clover Honey',
      'Buckwheat Honey',
      'Orange Blossom Honey',
      'Lavender Honey',
      'Chestnut Honey',
      'Heather Honey',
      'Rosemary Honey',
      'Sage Honey',
      'Thyme Honey',
      'Pine Honey',
      'Tupelo Honey'
    ]
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  price: {
    '250g': {
      type: Number,
      required: true
    },
    '500g': {
      type: Number,
      required: true
    },
    '1kg': {
      type: Number,
      required: true
    }
  },
  origin: {
    type: String,
    required: true
  },
  harvestInfo: {
    type: String,
    required: true
  },
  certification: {
    type: String,
    default: 'Organic Certified'
  },
  labReportUrl: {
    type: String,
    default: ''
  },
  stock: {
    type: Number,
    required: true,
    default: 0
  },
  image: {
    type: String,
    default: ''
  },
  features: [{
    type: String
  }],
  benefits: [{
    type: String
  }]
}, {
  timestamps: true
});

const Product = mongoose.model('Product', productSchema);

export default Product;
