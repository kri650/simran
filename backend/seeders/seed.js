import Product from '../models/Product.js';
import User from '../models/User.js';

const seedData = async () => {
  try {
    // Clear existing data
    await Product.deleteMany({});
    
    // Check if admin exists, create if not
    const adminExists = await User.findOne({ email: 'admin@organichoney.com' });
    
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@organichoney.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('Admin user created');
    }

    // Create products
    const products = [
      {
        name: 'Pure Forest Honey',
        type: 'Forest Honey',
        description: 'Raw forest honey harvested from the deep forests of Himalayas. Rich in nutrients and natural enzymes. This honey is collected from wild bee colonies in pristine forest environments, ensuring maximum purity and health benefits.',
        price: {
          '250g': 299,
          '500g': 549,
          '1kg': 999
        },
        origin: 'Himalayan Forests, Uttarakhand',
        harvestInfo: 'Harvested in Spring 2024 from wild bee colonies',
        certification: 'Organic India Certified',
        labReportUrl: '/reports/forest-honey-lab-report.pdf',
        stock: 100,
        image: 'https://images.pexels.com/photos/4022090/pexels-photo-4022090.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          '100% Pure & Natural',
          'No Additives or Preservatives',
          'Rich in Antioxidants',
          'Immunity Booster',
          'Wild Harvested'
        ],
        benefits: [
          'Boosts Immunity',
          'Aids Digestion',
          'Natural Energy Source',
          'Anti-bacterial Properties',
          'Helps in Weight Management'
        ]
      },
      {
        name: 'Premium Raw Honey',
        type: 'Raw Honey',
        description: 'Unprocessed raw honey with all natural enzymes and nutrients intact. Never heated or filtered, maintaining all the natural goodness. Perfect for daily consumption and natural health benefits.',
        price: {
          '250g': 249,
          '500g': 449,
          '1kg': 849
        },
        origin: 'Western Ghats, Karnataka',
        harvestInfo: 'Harvested in Monsoon 2024',
        certification: 'FSSAI & Organic Certified',
        labReportUrl: '/reports/raw-honey-lab-report.pdf',
        stock: 150,
        image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Unprocessed & Unfiltered',
          'Contains Natural Pollen',
          'Rich Enzyme Content',
          'Crystallizes Naturally',
          'Lab Tested for Purity'
        ],
        benefits: [
          'Natural Probiotic',
          'Soothes Sore Throat',
          'Skin Health',
          'Heart Health',
          'Better Sleep Quality'
        ]
      },
      {
        name: 'Tulsi Infused Honey',
        type: 'Tulsi Honey',
        description: 'Natural honey infused with the goodness of holy basil (Tulsi). Collected from bees pollinating tulsi plants. Excellent for immunity and respiratory health. Combines the benefits of both honey and tulsi.',
        price: {
          '250g': 349,
          '500g': 649,
          '1kg': 1199
        },
        origin: 'Tulsi Farms, Madhya Pradesh',
        harvestInfo: 'Harvested in Winter 2023-24',
        certification: 'Ayush & Organic Certified',
        labReportUrl: '/reports/tulsi-honey-lab-report.pdf',
        stock: 80,
        image: 'https://images.pexels.com/photos/3622479/pexels-photo-3622479.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Tulsi Nectar Based',
          'Medicinal Properties',
          'Aromatic Flavor',
          'Ayurvedic Benefits',
          'No Artificial Flavoring'
        ],
        benefits: [
          'Respiratory Health',
          'Stress Relief',
          'Detoxification',
          'Fever Management',
          'Anti-inflammatory'
        ]
      },
      {
        name: 'Organic Mustard Honey',
        type: 'Mustard Honey',
        description: 'Light golden honey from mustard flowers. Has a unique mild flavor and excellent crystallization. Rich in vitamins and minerals. Perfect for culinary uses and health benefits.',
        price: {
          '250g': 279,
          '500g': 499,
          '1kg': 899
        },
        origin: 'Mustard Fields, Punjab',
        harvestInfo: 'Harvested in Spring 2024',
        certification: 'Organic Certified',
        labReportUrl: '/reports/mustard-honey-lab-report.pdf',
        stock: 120,
        image: 'https://images.pexels.com/photos/5946075/pexels-photo-5946075.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Light Golden Color',
          'Mild Flavor',
          'Quick Crystallization',
          'High Mineral Content',
          'Single Source Floral'
        ],
        benefits: [
          'Joint Health',
          'Metabolism Boost',
          'Muscle Recovery',
          'Bone Strength',
          'Anti-aging Properties'
        ]
      },
      {
        name: 'Acacia Honey',
        type: 'Acacia Honey',
        description: 'Light, clear honey from acacia blossoms. Known for its mild flavor and slow crystallization. Perfect for sweetening beverages without altering their taste. High in fructose, making it ideal for diabetics.',
        price: {
          '250g': 329,
          '500g': 599,
          '1kg': 1099
        },
        origin: 'Acacia Plantations, Rajasthan',
        harvestInfo: 'Harvested in Summer 2024',
        certification: 'Organic India Certified',
        labReportUrl: '/reports/acacia-honey-lab-report.pdf',
        stock: 90,
        image: 'https://images.pexels.com/photos/4022092/pexels-photo-4022092.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Crystal Clear Color',
          'Delicate Taste',
          'Slow Crystallization',
          'High Fructose Content',
          'Diabetic Friendly'
        ],
        benefits: [
          'Blood Sugar Management',
          'Liver Health',
          'Gentle on Stomach',
          'Wound Healing',
          'Cognitive Function'
        ]
      },
      {
        name: 'Wildflower Honey',
        type: 'Wildflower Honey',
        description: 'Multi-floral honey from diverse wildflowers. Rich amber color with complex flavor profile. Each batch has unique taste based on seasonal flowers. Loaded with vitamins and minerals from various nectar sources.',
        price: {
          '250g': 289,
          '500g': 529,
          '1kg': 949
        },
        origin: 'Wildflower Meadows, Himachal Pradesh',
        harvestInfo: 'Harvested in Spring-Summer 2024',
        certification: 'FSSAI & Organic Certified',
        labReportUrl: '/reports/wildflower-honey-lab-report.pdf',
        stock: 110,
        image: 'https://images.pexels.com/photos/4022111/pexels-photo-4022111.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Multi-Floral Source',
          'Rich Amber Color',
          'Complex Flavor',
          'Seasonal Variations',
          'High Antioxidant'
        ],
        benefits: [
          'Allergy Relief',
          'Energy Boost',
          'Immune Support',
          'Antioxidant Rich',
          'Seasonal Allergies'
        ]
      },
      {
        name: 'Eucalyptus Honey',
        type: 'Eucalyptus Honey',
        description: 'Distinctive honey from eucalyptus trees. Strong, slightly medicinal flavor with cooling menthol notes. Excellent for respiratory issues and winter ailments. Popular for its therapeutic properties.',
        price: {
          '250g': 319,
          '500g': 579,
          '1kg': 1049
        },
        origin: 'Eucalyptus Groves, Tamil Nadu',
        harvestInfo: 'Harvested in Winter 2023-24',
        certification: 'Ayush Certified',
        labReportUrl: '/reports/eucalyptus-honey-lab-report.pdf',
        stock: 75,
        image: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Herbal Aroma',
          'Menthol Notes',
          'Dark Amber Color',
          'Medicinal Grade',
          'Strong Flavor'
        ],
        benefits: [
          'Respiratory Relief',
          'Cough Suppressant',
          'Cold & Flu Relief',
          'Sinus Health',
          'Anti-microbial'
        ]
      },
      {
        name: 'Jamun Honey',
        type: 'Jamun Honey',
        description: 'Rare honey from Indian blackberry (Jamun) flowers. Dark purple-tinged honey with unique tangy-sweet taste. Excellent for diabetics and digestive health. Limited seasonal availability makes it precious.',
        price: {
          '250g': 379,
          '500g': 699,
          '1kg': 1299
        },
        origin: 'Jamun Orchards, Maharashtra',
        harvestInfo: 'Harvested in Monsoon 2024',
        certification: 'Organic India & FSSAI Certified',
        labReportUrl: '/reports/jamun-honey-lab-report.pdf',
        stock: 60,
        image: 'https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Dark Purple Tinge',
          'Unique Flavor',
          'Rare & Seasonal',
          'Low Glycemic Index',
          'Tangy-Sweet Taste'
        ],
        benefits: [
          'Diabetes Management',
          'Digestive Health',
          'Blood Purification',
          'Pancreatic Support',
          'Weight Loss Aid'
        ]
      },
      {
        name: 'Lychee Honey',
        type: 'Lychee Honey',
        description: 'Exotic honey from lychee orchards. Light golden color with delicate fruity aroma. Subtle floral notes with hint of lychee sweetness. Perfect for gourmet cooking and desserts.',
        price: {
          '250g': 359,
          '500g': 649,
          '1kg': 1199
        },
        origin: 'Lychee Gardens, Bihar',
        harvestInfo: 'Harvested in Spring 2024',
        certification: 'Organic Certified',
        labReportUrl: '/reports/lychee-honey-lab-report.pdf',
        stock: 85,
        image: 'https://images.pexels.com/photos/1409999/pexels-photo-1409999.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Fruity Aroma',
          'Light Golden',
          'Delicate Flavor',
          'Floral Notes',
          'Gourmet Grade'
        ],
        benefits: [
          'Skin Radiance',
          'Vitamin C Rich',
          'Energy Boost',
          'Heart Health',
          'Mood Enhancement'
        ]
      },
      {
        name: 'Neem Honey',
        type: 'Neem Honey',
        description: 'Powerful medicinal honey from neem tree blossoms. Slightly bitter undertone with strong antibacterial properties. Used in Ayurvedic treatments. Excellent for skin conditions and detoxification.',
        price: {
          '250g': 399,
          '500g': 749,
          '1kg': 1399
        },
        origin: 'Neem Groves, Gujarat',
        harvestInfo: 'Harvested in Spring 2024',
        certification: 'Ayush & Organic Certified',
        labReportUrl: '/reports/neem-honey-lab-report.pdf',
        stock: 65,
        image: 'https://images.pexels.com/photos/5490965/pexels-photo-5490965.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Medicinal Grade',
          'Ayurvedic Use',
          'Strong Antibacterial',
          'Bitter Notes',
          'Detoxifying'
        ],
        benefits: [
          'Skin Purification',
          'Blood Cleansing',
          'Acne Treatment',
          'Liver Detox',
          'Immunity Boost'
        ]
      },
      {
        name: 'Sunflower Honey',
        type: 'Sunflower Honey',
        description: 'Bright golden honey from sunflower fields. Rich, smooth taste with slight floral notes. Quick to crystallize into creamy texture. High in vitamins and minerals, especially Vitamin E.',
        price: {
          '250g': 269,
          '500g': 479,
          '1kg': 849
        },
        origin: 'Sunflower Fields, Karnataka',
        harvestInfo: 'Harvested in Winter 2023-24',
        certification: 'FSSAI Certified',
        labReportUrl: '/reports/sunflower-honey-lab-report.pdf',
        stock: 130,
        image: 'https://images.pexels.com/photos/6542/food-drink-glass-yellow.jpg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Bright Golden Color',
          'Quick Crystallization',
          'Creamy Texture',
          'Vitamin E Rich',
          'Smooth Taste'
        ],
        benefits: [
          'Skin Nourishment',
          'Antioxidant Power',
          'Cholesterol Control',
          'Brain Health',
          'Anti-inflammatory'
        ]
      },
      {
        name: 'Sidr Honey',
        type: 'Sidr Honey',
        description: 'Premium luxury honey from Sidr (Jujube) trees. Considered one of the world\'s finest honeys. Rich, thick consistency with caramel notes. Highly valued for its rarity and medicinal properties.',
        price: {
          '250g': 899,
          '500g': 1699,
          '1kg': 3199
        },
        origin: 'Sidr Forests, Yemen & India Border',
        harvestInfo: 'Harvested in Autumn 2023',
        certification: 'Premium Grade & Organic Certified',
        labReportUrl: '/reports/sidr-honey-lab-report.pdf',
        stock: 40,
        image: 'https://images.pexels.com/photos/3735169/pexels-photo-3735169.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'World\'s Finest',
          'Ultra Premium',
          'Thick Consistency',
          'Caramel Notes',
          'Limited Edition'
        ],
        benefits: [
          'Maximum Healing',
          'Energy & Vitality',
          'Liver Protection',
          'Sexual Health',
          'Overall Wellness'
        ]
      },
      {
        name: 'Manuka Honey',
        type: 'Manuka Honey',
        description: 'World-renowned honey from Manuka tree with exceptional antibacterial properties. Medical grade honey used in wound care and treating infections. Unique MGO (Methylglyoxal) content makes it highly therapeutic.',
        price: {
          '250g': 1299,
          '500g': 2499,
          '1kg': 4799
        },
        origin: 'Manuka Forests, New Zealand & Australia',
        harvestInfo: 'Harvested in Summer 2024',
        certification: 'Medical Grade & UMF Certified',
        labReportUrl: '/reports/manuka-honey-lab-report.pdf',
        stock: 35,
        image: 'https://images.pexels.com/photos/5946065/pexels-photo-5946065.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Medical Grade',
          'UMF 15+ Rating',
          'High MGO Content',
          'Antibacterial Power',
          'World\'s Best'
        ],
        benefits: [
          'Wound Healing',
          'Digestive Health',
          'Throat Relief',
          'Immune Boost',
          'Skin Treatment'
        ]
      },
      {
        name: 'Clover Honey',
        type: 'Clover Honey',
        description: 'Classic mild-flavored honey from clover blossoms. Light amber color with delicate sweet taste. Most popular honey worldwide. Perfect for everyday use in tea, toast, and cooking.',
        price: {
          '250g': 239,
          '500g': 429,
          '1kg': 799
        },
        origin: 'Clover Fields, New Zealand',
        harvestInfo: 'Harvested in Spring 2024',
        certification: 'Organic Certified',
        labReportUrl: '/reports/clover-honey-lab-report.pdf',
        stock: 150,
        image: 'https://images.pexels.com/photos/4022098/pexels-photo-4022098.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Mild Flavor',
          'Light Amber',
          'Popular Choice',
          'Versatile Use',
          'Smooth Texture'
        ],
        benefits: [
          'Energy Source',
          'Antioxidants',
          'Heart Health',
          'Cough Relief',
          'Sleep Aid'
        ]
      },
      {
        name: 'Buckwheat Honey',
        type: 'Buckwheat Honey',
        description: 'Dark, robust honey with strong malty flavor. Highest antioxidant content among all honey varieties. Rich, molasses-like taste. Excellent for sore throats and coughs. Used in baking and BBQ sauces.',
        price: {
          '250g': 349,
          '500g': 629,
          '1kg': 1149
        },
        origin: 'Buckwheat Farms, Eastern Europe',
        harvestInfo: 'Harvested in Autumn 2023',
        certification: 'Organic & USDA Certified',
        labReportUrl: '/reports/buckwheat-honey-lab-report.pdf',
        stock: 70,
        image: 'https://images.pexels.com/photos/1893571/pexels-photo-1893571.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Dark & Rich',
          'Strong Flavor',
          'Highest Antioxidants',
          'Molasses Notes',
          'Medicinal Use'
        ],
        benefits: [
          'Antioxidant Power',
          'Throat Soothing',
          'Blood Building',
          'Immune Support',
          'Cough Relief'
        ]
      },
      {
        name: 'Orange Blossom Honey',
        type: 'Orange Blossom Honey',
        description: 'Delicate honey from citrus tree blossoms. Light color with subtle orange flavor and fruity aroma. Popular in Mediterranean cuisine. Perfect for desserts, marinades, and dressings.',
        price: {
          '250g': 329,
          '500g': 599,
          '1kg': 1099
        },
        origin: 'Orange Groves, California & Spain',
        harvestInfo: 'Harvested in Spring 2024',
        certification: 'Organic Certified',
        labReportUrl: '/reports/orange-blossom-honey-lab-report.pdf',
        stock: 95,
        image: 'https://images.pexels.com/photos/4022107/pexels-photo-4022107.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Citrus Aroma',
          'Light Color',
          'Fruity Notes',
          'Mediterranean',
          'Delicate Taste'
        ],
        benefits: [
          'Vitamin C',
          'Mood Boost',
          'Digestive Aid',
          'Energy Source',
          'Skin Health'
        ]
      },
      {
        name: 'Lavender Honey',
        type: 'Lavender Honey',
        description: 'Aromatic honey from lavender fields. Floral fragrance with subtle herbal notes. Light golden color. Perfect for relaxation and sleep. Used in aromatherapy and spa treatments.',
        price: {
          '250g': 429,
          '500g': 799,
          '1kg': 1499
        },
        origin: 'Lavender Fields, Provence France',
        harvestInfo: 'Harvested in Summer 2024',
        certification: 'Organic & AOC Certified',
        labReportUrl: '/reports/lavender-honey-lab-report.pdf',
        stock: 55,
        image: 'https://images.pexels.com/photos/2478328/pexels-photo-2478328.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Floral Aroma',
          'Herbal Notes',
          'Calming',
          'Light Golden',
          'Aromatherapy'
        ],
        benefits: [
          'Relaxation',
          'Sleep Quality',
          'Stress Relief',
          'Anxiety Reduction',
          'Mood Balance'
        ]
      },
      {
        name: 'Chestnut Honey',
        type: 'Chestnut Honey',
        description: 'Bold, bitter-sweet honey from chestnut trees. Dark amber with nutty undertones. Slow to crystallize. Rich in minerals and tannins. Popular in Italian cuisine for its unique taste.',
        price: {
          '250g': 379,
          '500g': 699,
          '1kg': 1299
        },
        origin: 'Chestnut Forests, Italy',
        harvestInfo: 'Harvested in Summer 2024',
        certification: 'Italian DOP Certified',
        labReportUrl: '/reports/chestnut-honey-lab-report.pdf',
        stock: 60,
        image: 'https://images.pexels.com/photos/4022082/pexels-photo-4022082.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Bold Flavor',
          'Bitter-Sweet',
          'Dark Amber',
          'Nutty Notes',
          'Mineral Rich'
        ],
        benefits: [
          'Blood Circulation',
          'Antioxidants',
          'Digestive Health',
          'Mineral Source',
          'Energy Boost'
        ]
      },
      {
        name: 'Heather Honey',
        type: 'Heather Honey',
        description: 'Rare thixotropic honey from heather moorlands. Unique jelly-like consistency. Strong aromatic flavor with floral notes. Highly prized in Scotland. Rich protein content makes it cloudy.',
        price: {
          '250g': 549,
          '500g': 999,
          '1kg': 1899
        },
        origin: 'Heather Moorlands, Scotland',
        harvestInfo: 'Harvested in Late Summer 2024',
        certification: 'Scottish Certified',
        labReportUrl: '/reports/heather-honey-lab-report.pdf',
        stock: 45,
        image: 'https://images.pexels.com/photos/4022087/pexels-photo-4022087.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Jelly Texture',
          'Thixotropic',
          'High Protein',
          'Aromatic',
          'Rare & Unique'
        ],
        benefits: [
          'Protein Source',
          'Antioxidants',
          'Urinary Health',
          'Energy Boost',
          'Mineral Rich'
        ]
      },
      {
        name: 'Rosemary Honey',
        type: 'Rosemary Honey',
        description: 'Herbal honey from rosemary bushes. Light color with distinctive herbal aroma. Slow crystallization. Popular in Mediterranean regions. Excellent for memory and concentration.',
        price: {
          '250g': 369,
          '500g': 669,
          '1kg': 1249
        },
        origin: 'Rosemary Hills, Spain',
        harvestInfo: 'Harvested in Spring 2024',
        certification: 'Spanish DO Certified',
        labReportUrl: '/reports/rosemary-honey-lab-report.pdf',
        stock: 80,
        image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Herbal Aroma',
          'Light Color',
          'Memory Boost',
          'Slow Crystal',
          'Mediterranean'
        ],
        benefits: [
          'Brain Function',
          'Memory Support',
          'Concentration',
          'Liver Health',
          'Digestive Aid'
        ]
      },
      {
        name: 'Sage Honey',
        type: 'Sage Honey',
        description: 'Delicate honey from sage plants. Very light color, almost transparent. Mild flavor with herbal undertones. Extremely slow to crystallize. Prized for its purity and lightness.',
        price: {
          '250g': 399,
          '500g': 749,
          '1kg': 1399
        },
        origin: 'Sage Fields, California',
        harvestInfo: 'Harvested in Late Spring 2024',
        certification: 'USDA Organic Certified',
        labReportUrl: '/reports/sage-honey-lab-report.pdf',
        stock: 65,
        image: 'https://images.pexels.com/photos/1638276/pexels-photo-1638276.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Ultra Light',
          'Mild Flavor',
          'Transparent',
          'Slow Crystal',
          'Pure & Delicate'
        ],
        benefits: [
          'Throat Soothing',
          'Anti-inflammatory',
          'Digestive Health',
          'Antioxidants',
          'Gentle Sweetness'
        ]
      },
      {
        name: 'Thyme Honey',
        type: 'Thyme Honey',
        description: 'Premium Greek honey from wild thyme. Intense herbal aroma with complex flavor. Rich amber color. Considered one of the finest honeys in Mediterranean. High antibacterial properties.',
        price: {
          '250g': 449,
          '500g': 829,
          '1kg': 1549
        },
        origin: 'Mount Hymettus, Greece',
        harvestInfo: 'Harvested in Summer 2024',
        certification: 'Greek PDO Certified',
        labReportUrl: '/reports/thyme-honey-lab-report.pdf',
        stock: 50,
        image: 'https://images.pexels.com/photos/5946074/pexels-photo-5946074.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Greek Premium',
          'Intense Aroma',
          'Herbal Complex',
          'Rich Amber',
          'Antibacterial'
        ],
        benefits: [
          'Respiratory Health',
          'Immune Support',
          'Antiseptic',
          'Energy Boost',
          'Digestive Aid'
        ]
      },
      {
        name: 'Pine Honey',
        type: 'Pine Honey',
        description: 'Unique honeydew honey from pine forests. Not from nectar but from tree sap processed by bees. Dark color with resinous flavor. High in minerals and enzymes. Popular in Turkey and Greece.',
        price: {
          '250g': 479,
          '500g': 899,
          '1kg': 1699
        },
        origin: 'Pine Forests, Turkey',
        harvestInfo: 'Harvested in Summer-Autumn 2024',
        certification: 'Turkish Quality Certified',
        labReportUrl: '/reports/pine-honey-lab-report.pdf',
        stock: 55,
        image: 'https://images.pexels.com/photos/4022097/pexels-photo-4022097.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Honeydew Type',
          'Dark Color',
          'Resinous Flavor',
          'Mineral Rich',
          'Unique Source'
        ],
        benefits: [
          'Respiratory Health',
          'Antioxidant Power',
          'Energy Source',
          'Immune Boost',
          'Mineral Supply'
        ]
      },
      {
        name: 'Tupelo Honey',
        type: 'Tupelo Honey',
        description: 'Rare honey from Tupelo trees in Southern USA. Light golden with greenish tint. Never crystallizes due to high fructose. Buttery smooth texture. Limited production makes it precious and expensive.',
        price: {
          '250g': 699,
          '500g': 1299,
          '1kg': 2499
        },
        origin: 'Tupelo Swamps, Florida',
        harvestInfo: 'Harvested in Spring 2024 (2-week window)',
        certification: 'Certified Pure Tupelo',
        labReportUrl: '/reports/tupelo-honey-lab-report.pdf',
        stock: 30,
        image: 'https://images.pexels.com/photos/5946072/pexels-photo-5946072.jpeg?auto=compress&cs=tinysrgb&w=600',
        features: [
          'Never Crystallizes',
          'Rare & Limited',
          'Golden-Green',
          'Buttery Smooth',
          'High Fructose'
        ],
        benefits: [
          'Diabetic Friendly',
          'Smooth Energy',
          'Unique Taste',
          'Antioxidants',
          'Premium Quality'
        ]
      }
    ];

    await Product.insertMany(products);
    console.log('Products seeded successfully');
    console.log('Seed data created successfully!');
    console.log('\nAdmin credentials:');
    console.log('Email: admin@organichoney.com');
    console.log('Password: admin123');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

export default seedData;

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  import('../config/db.js').then(({ default: connectDB }) => {
    connectDB().then(() => {
      seedData().then(() => {
        console.log('Seeding completed!');
        process.exit(0);
      });
    });
  });
}
