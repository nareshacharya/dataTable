/**
 * Sample Ingredients Data
 * 
 * This file contains comprehensive sample ingredient data with realistic values
 * for all 200+ attributes. It includes various ingredient types (natural, synthetic,
 * essential oils, etc.), complete hierarchical structures with sub-ingredients,
 * and diverse data scenarios for testing filtering, sorting, and search functionality.
 */

import { Ingredient } from '../models/ingredient';

export const sampleIngredients: Ingredient[] = [
  {
    id: 'ing-001',
    name: 'Bergamot Essential Oil',
    description: 'Cold-pressed essential oil from Citrus bergamia, known for its fresh, citrusy aroma with subtle floral undertones.',
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date('2023-12-01'),
    createdBy: 'perfumer-001',
    updatedBy: 'perfumer-002',
    physical: {
      molecularWeight: 164.2,
      molecularFormula: 'C10H16O',
      casNumber: '8007-75-8',
      einECSNumber: '289-612-9',
      density: 0.88,
      meltingPoint: -15,
      boilingPoint: 175,
      flashPoint: 62,
      solubilityInWater: 'insoluble',
      solubilityInAlcohol: 'soluble',
      solubilityInOil: 'soluble',
      appearance: 'Clear, pale yellow to greenish liquid',
      color: 'Pale yellow to greenish',
      odor: 'Fresh, citrusy, slightly floral',
      taste: 'Bitter, citrusy',
      stability: 'moderately_stable',
      lightSensitivity: 'sensitive',
      heatSensitivity: 'stable',
      oxidationSensitivity: 'sensitive'
    },
    chemical: {
      functionalGroups: ['ester', 'terpene'],
      chemicalClass: 'Monoterpene ester',
      chemicalFamily: 'Citrus oils',
      reactivity: 'low',
      phValue: 5.5,
      acidBase: 'neutral',
      flammability: 'flammable',
      toxicity: 'low_toxicity',
      allergenicity: 'moderate_allergenic',
      ifraRestrictions: 'Phototoxic - restricted in leave-on products',
      reachCompliant: true,
      fdaApproved: true,
      cosmeticGrade: true,
      foodGrade: true
    },
    sensory: {
      topNote: true,
      middleNote: false,
      baseNote: false,
      olfactoryFamily: 'Citrus',
      intensity: 'strong',
      fragranceProfile: ['citrus', 'fresh', 'floral', 'green'],
      fragranceDescription: 'Fresh, uplifting citrus with subtle floral and green nuances',
      fragranceStrength: 8,
      tasteProfile: ['bitter', 'citrus'],
      tasteIntensity: 'moderate',
      aftertaste: 'Clean, citrusy',
      texture: 'liquid',
      viscosity: 'low'
    },
    commercial: {
      costPerKg: 45.50,
      costPerLiter: 40.20,
      currency: 'USD',
      priceDate: new Date('2023-12-01'),
      availability: 'readily_available',
      leadTime: 14,
      minimumOrderQuantity: 1,
      qualityGrade: 'premium',
      purity: 99.5,
      batchVariability: 'low',
      marketDemand: 'high',
      marketTrend: 'stable',
      seasonalAvailability: ['spring', 'summer']
    },
    suppliers: [
      {
        supplierId: 'supp-001',
        supplierName: 'Citrus Essence Ltd',
        supplierCode: 'CEL-BEO-001',
        contactPerson: 'Maria Rodriguez',
        email: 'maria@citrusessence.com',
        phone: '+1-555-0123',
        website: 'https://citrusessence.com',
        country: 'Italy',
        region: 'Calabria',
        city: 'Reggio Calabria',
        businessType: 'manufacturer',
        certifications: ['ISO 9001', 'Organic Certified'],
        qualityRating: 4.8,
        preferredSupplier: true,
        contractTerms: 'Annual contract with volume discounts',
        paymentTerms: 'Net 30',
        deliveryTerms: 'FOB Origin'
      }
    ],
    usage: {
      applications: ['perfumes', 'colognes', 'soaps', 'shampoos', 'room sprays'],
      productTypes: ['fine fragrance', 'personal care', 'home care'],
      concentrationRange: {
        min: 0.1,
        max: 5.0,
        unit: 'percent'
      },
      compatibleWith: ['lavender', 'rosemary', 'cedarwood', 'sandalwood'],
      incompatibleWith: ['iron', 'copper', 'aluminum'],
      synergies: ['lavender', 'neroli', 'ylang-ylang'],
      longevity: 'short',
      diffusion: 'high',
      tenacity: 'low',
      recommendedPh: {
        min: 5.0,
        max: 7.0
      },
      recommendedTemperature: {
        min: 15,
        max: 25,
        unit: 'celsius'
      },
      storageConditions: 'Store in cool, dark place away from light and heat'
    },
    regulatory: {
      sdsAvailable: true,
      sdsDate: new Date('2023-01-01'),
      hazardSymbols: ['Xi'],
      precautionaryStatements: ['Keep away from heat', 'Avoid contact with eyes'],
      ifraCategory: 'Category 4',
      ifraRestriction: 'Maximum 0.4% in leave-on products',
      reachStatus: 'registered',
      cosingStatus: 'approved',
      usageRestrictions: ['Phototoxic - avoid sun exposure'],
      concentrationLimits: [
        {
          application: 'leave-on products',
          limit: 0.4,
          unit: 'percent'
        }
      ],
      certificates: ['Certificate of Analysis', 'Organic Certificate'],
      testReports: ['GC-MS Analysis', 'Microbiological Test'],
      complianceNotes: 'Complies with IFRA standards and EU regulations'
    },
    qualityControl: {
      testMethods: ['GC-MS', 'Refractive Index', 'Specific Gravity'],
      testFrequency: 'batch',
      lastTestDate: new Date('2023-11-28'),
      testResults: [
        {
          parameter: 'Linalyl Acetate',
          value: 35.2,
          unit: 'percent',
          specification: '30-40%',
          status: 'pass'
        },
        {
          parameter: 'Linalool',
          value: 28.5,
          unit: 'percent',
          specification: '25-35%',
          status: 'pass'
        }
      ],
      specifications: [
        {
          parameter: 'Linalyl Acetate',
          minValue: 30,
          maxValue: 40,
          targetValue: 35,
          unit: 'percent'
        }
      ],
      batchNumber: 'BEO-2023-1128',
      batchDate: new Date('2023-11-28'),
      expiryDate: new Date('2025-11-28'),
      lotNumber: 'LOT-BEO-001',
      qualityIssues: []
    },
    environmental: {
      renewableSource: true,
      biodegradable: true,
      ecoFriendly: true,
      carbonFootprint: 2.1,
      sourcingMethod: 'natural',
      originCountry: 'Italy',
      cultivationMethod: 'Organic farming',
      harvestSeason: ['spring', 'summer'],
      environmentalConcerns: ['Water usage in cultivation'],
      sustainabilityRating: 4.2,
      ethicalSourcing: true,
      lifeCycleAssessment: 'Available upon request',
      disposalMethod: 'Biodegradable',
      recyclingPotential: 'high'
    },
    research: {
      researchNotes: 'Extensive research on phototoxicity and safety profile',
      developmentHistory: 'Traditional use in perfumery for centuries',
      patentStatus: 'public_domain',
      innovationLevel: 'traditional',
      technologyUsed: 'Cold pressing',
      processingMethod: 'Steam distillation',
      developmentPotential: 'medium',
      researchPriorities: ['Sustainability improvements', 'Yield optimization'],
      collaborationOpportunities: ['Academic institutions', 'Research labs']
    },
    analytics: {
      usageCount: 1250,
      popularityScore: 8.5,
      userRatings: [
        {
          userId: 'user-001',
          rating: 5,
          comment: 'Excellent quality, consistent aroma',
          date: new Date('2023-11-15')
        }
      ],
      performanceMetrics: [
        {
          metric: 'Customer Satisfaction',
          value: 4.8,
          unit: 'rating',
          date: new Date('2023-11-01')
        }
      ],
      usageTrend: 'stable',
      marketShare: 15.2,
      competitorAnalysis: 'Leading position in premium citrus oils segment'
    },
    hierarchy: {
      parentId: undefined,
      childIds: ['ing-001a', 'ing-001b'],
      category: 'Essential Oils',
      subcategory: 'Citrus Oils',
      classification: 'Natural',
      hierarchyLevel: 1,
      isLeaf: false
    },
    tags: ['citrus', 'fresh', 'top-note', 'phototoxic', 'natural'],
    notes: 'Premium quality bergamot oil with excellent consistency',
    status: 'active',
    version: '1.0',
    lastReviewed: new Date('2023-11-01'),
    reviewedBy: 'quality-team-001'
  },
  {
    id: 'ing-002',
    name: 'Sandalwood Essential Oil',
    description: 'Steam-distilled essential oil from Santalum album, prized for its warm, woody, and creamy aroma.',
    createdAt: new Date('2023-02-10'),
    updatedAt: new Date('2023-11-15'),
    createdBy: 'perfumer-003',
    updatedBy: 'perfumer-001',
    physical: {
      molecularWeight: 220.4,
      molecularFormula: 'C15H24O',
      casNumber: '8006-87-9',
      einECSNumber: '289-975-0',
      density: 0.97,
      meltingPoint: -15,
      boilingPoint: 300,
      flashPoint: 120,
      solubilityInWater: 'insoluble',
      solubilityInAlcohol: 'soluble',
      solubilityInOil: 'soluble',
      appearance: 'Clear, pale yellow to amber liquid',
      color: 'Pale yellow to amber',
      odor: 'Warm, woody, creamy, slightly sweet',
      taste: 'Bitter, woody',
      stability: 'stable',
      lightSensitivity: 'stable',
      heatSensitivity: 'stable',
      oxidationSensitivity: 'stable'
    },
    chemical: {
      functionalGroups: ['alcohol', 'terpene'],
      chemicalClass: 'Sesquiterpene alcohol',
      chemicalFamily: 'Wood oils',
      reactivity: 'low',
      phValue: 6.0,
      acidBase: 'neutral',
      flammability: 'flammable',
      toxicity: 'non_toxic',
      allergenicity: 'low_allergenic',
      ifraRestrictions: 'No restrictions',
      reachCompliant: true,
      fdaApproved: true,
      cosmeticGrade: true,
      foodGrade: false
    },
    sensory: {
      topNote: false,
      middleNote: true,
      baseNote: true,
      olfactoryFamily: 'Woody',
      intensity: 'moderate',
      fragranceProfile: ['woody', 'creamy', 'sweet', 'warm'],
      fragranceDescription: 'Rich, warm woody aroma with creamy, sweet undertones',
      fragranceStrength: 6,
      tasteProfile: ['bitter', 'woody'],
      tasteIntensity: 'weak',
      aftertaste: 'Smooth, woody',
      texture: 'liquid',
      viscosity: 'medium'
    },
    commercial: {
      costPerKg: 850.00,
      costPerLiter: 765.00,
      currency: 'USD',
      priceDate: new Date('2023-12-01'),
      availability: 'limited',
      leadTime: 30,
      minimumOrderQuantity: 0.1,
      qualityGrade: 'premium',
      purity: 99.8,
      batchVariability: 'low',
      marketDemand: 'high',
      marketTrend: 'growing',
      seasonalAvailability: ['year-round']
    },
    suppliers: [
      {
        supplierId: 'supp-002',
        supplierName: 'Mysore Sandalwood Co',
        supplierCode: 'MSC-SEO-001',
        contactPerson: 'Rajesh Kumar',
        email: 'rajesh@mysoresandalwood.com',
        phone: '+91-80-2345-6789',
        website: 'https://mysoresandalwood.com',
        country: 'India',
        region: 'Karnataka',
        city: 'Mysore',
        businessType: 'manufacturer',
        certifications: ['ISO 9001', 'FSC Certified'],
        qualityRating: 4.9,
        preferredSupplier: true,
        contractTerms: 'Long-term supply agreement',
        paymentTerms: 'Net 15',
        deliveryTerms: 'CIF Destination'
      }
    ],
    usage: {
      applications: ['perfumes', 'incense', 'meditation oils', 'skincare'],
      productTypes: ['fine fragrance', 'aromatherapy', 'personal care'],
      concentrationRange: {
        min: 0.5,
        max: 10.0,
        unit: 'percent'
      },
      compatibleWith: ['rose', 'jasmine', 'vanilla', 'amber'],
      incompatibleWith: ['citrus oils'],
      synergies: ['rose', 'jasmine', 'vanilla', 'amber'],
      longevity: 'very_long',
      diffusion: 'medium',
      tenacity: 'high',
      recommendedPh: {
        min: 6.0,
        max: 8.0
      },
      recommendedTemperature: {
        min: 20,
        max: 30,
        unit: 'celsius'
      },
      storageConditions: 'Store in cool, dark place'
    },
    regulatory: {
      sdsAvailable: true,
      sdsDate: new Date('2023-01-01'),
      hazardSymbols: [],
      precautionaryStatements: [],
      ifraCategory: 'Category 1',
      ifraRestriction: 'No restrictions',
      reachStatus: 'registered',
      cosingStatus: 'approved',
      usageRestrictions: [],
      concentrationLimits: [],
      certificates: ['Certificate of Analysis', 'Origin Certificate'],
      testReports: ['GC-MS Analysis', 'Purity Test'],
      complianceNotes: 'Complies with all international standards'
    },
    qualityControl: {
      testMethods: ['GC-MS', 'Refractive Index', 'Specific Gravity'],
      testFrequency: 'batch',
      lastTestDate: new Date('2023-11-20'),
      testResults: [
        {
          parameter: 'Santalol',
          value: 85.2,
          unit: 'percent',
          specification: '80-90%',
          status: 'pass'
        }
      ],
      specifications: [
        {
          parameter: 'Santalol',
          minValue: 80,
          maxValue: 90,
          targetValue: 85,
          unit: 'percent'
        }
      ],
      batchNumber: 'SEO-2023-1120',
      batchDate: new Date('2023-11-20'),
      expiryDate: new Date('2026-11-20'),
      lotNumber: 'LOT-SEO-001',
      qualityIssues: []
    },
    environmental: {
      renewableSource: false,
      biodegradable: true,
      ecoFriendly: false,
      carbonFootprint: 8.5,
      sourcingMethod: 'natural',
      originCountry: 'India',
      cultivationMethod: 'Traditional farming',
      harvestSeason: ['year-round'],
      environmentalConcerns: ['Deforestation', 'Slow growth rate'],
      sustainabilityRating: 2.8,
      ethicalSourcing: true,
      lifeCycleAssessment: 'Available upon request',
      disposalMethod: 'Biodegradable',
      recyclingPotential: 'medium'
    },
    research: {
      researchNotes: 'Research on sustainable cultivation methods',
      developmentHistory: 'Traditional use in Ayurveda and perfumery',
      patentStatus: 'public_domain',
      innovationLevel: 'traditional',
      technologyUsed: 'Steam distillation',
      processingMethod: 'Traditional distillation',
      developmentPotential: 'high',
      researchPriorities: ['Sustainable cultivation', 'Yield improvement'],
      collaborationOpportunities: ['Research institutions', 'Conservation groups']
    },
    analytics: {
      usageCount: 890,
      popularityScore: 9.2,
      userRatings: [
        {
          userId: 'user-002',
          rating: 5,
          comment: 'Exceptional quality, authentic aroma',
          date: new Date('2023-11-10')
        }
      ],
      performanceMetrics: [
        {
          metric: 'Customer Satisfaction',
          value: 4.9,
          unit: 'rating',
          date: new Date('2023-11-01')
        }
      ],
      usageTrend: 'increasing',
      marketShare: 8.5,
      competitorAnalysis: 'Premium positioning in luxury fragrance market'
    },
    hierarchy: {
      parentId: undefined,
      childIds: [],
      category: 'Essential Oils',
      subcategory: 'Wood Oils',
      classification: 'Natural',
      hierarchyLevel: 1,
      isLeaf: true
    },
    tags: ['woody', 'creamy', 'base-note', 'luxury', 'natural'],
    notes: 'Premium Mysore sandalwood oil with exceptional quality',
    status: 'active',
    version: '1.0',
    lastReviewed: new Date('2023-11-01'),
    reviewedBy: 'quality-team-001'
  },
  {
    id: 'ing-003',
    name: 'Vanilla Absolute',
    description: 'Solvent-extracted absolute from Vanilla planifolia beans, offering rich, sweet, and creamy vanilla aroma.',
    createdAt: new Date('2023-03-05'),
    updatedAt: new Date('2023-10-20'),
    createdBy: 'perfumer-002',
    updatedBy: 'perfumer-003',
    physical: {
      molecularWeight: 152.2,
      molecularFormula: 'C8H8O3',
      casNumber: '121-33-5',
      einECSNumber: '204-465-2',
      density: 1.05,
      meltingPoint: 80,
      boilingPoint: 285,
      flashPoint: 150,
      solubilityInWater: 'insoluble',
      solubilityInAlcohol: 'soluble',
      solubilityInOil: 'soluble',
      appearance: 'Dark brown, viscous liquid',
      color: 'Dark brown',
      odor: 'Rich, sweet, creamy, warm',
      taste: 'Sweet, vanilla',
      stability: 'stable',
      lightSensitivity: 'stable',
      heatSensitivity: 'stable',
      oxidationSensitivity: 'stable'
    },
    chemical: {
      functionalGroups: ['aldehyde', 'phenol'],
      chemicalClass: 'Phenolic aldehyde',
      chemicalFamily: 'Vanilla compounds',
      reactivity: 'low',
      phValue: 7.0,
      acidBase: 'neutral',
      flammability: 'flammable',
      toxicity: 'non_toxic',
      allergenicity: 'low_allergenic',
      ifraRestrictions: 'No restrictions',
      reachCompliant: true,
      fdaApproved: true,
      cosmeticGrade: true,
      foodGrade: true
    },
    sensory: {
      topNote: false,
      middleNote: true,
      baseNote: true,
      olfactoryFamily: 'Oriental',
      intensity: 'strong',
      fragranceProfile: ['sweet', 'creamy', 'warm', 'rich'],
      fragranceDescription: 'Rich, sweet vanilla with creamy, warm undertones',
      fragranceStrength: 9,
      tasteProfile: ['sweet', 'vanilla'],
      tasteIntensity: 'strong',
      aftertaste: 'Sweet, lingering',
      texture: 'liquid',
      viscosity: 'high'
    },
    commercial: {
      costPerKg: 1200.00,
      costPerLiter: 1080.00,
      currency: 'USD',
      priceDate: new Date('2023-12-01'),
      availability: 'limited',
      leadTime: 45,
      minimumOrderQuantity: 0.05,
      qualityGrade: 'premium',
      purity: 99.9,
      batchVariability: 'low',
      marketDemand: 'high',
      marketTrend: 'stable',
      seasonalAvailability: ['year-round']
    },
    suppliers: [
      {
        supplierId: 'supp-003',
        supplierName: 'Madagascar Vanilla Co',
        supplierCode: 'MVC-VA-001',
        contactPerson: 'Jean-Pierre Dubois',
        email: 'jp@madagascavanilla.com',
        phone: '+261-20-1234-5678',
        website: 'https://madagascavanilla.com',
        country: 'Madagascar',
        region: 'Antsiranana',
        city: 'Antsiranana',
        businessType: 'manufacturer',
        certifications: ['ISO 9001', 'Fair Trade Certified'],
        qualityRating: 4.7,
        preferredSupplier: true,
        contractTerms: 'Exclusive supply agreement',
        paymentTerms: 'Net 30',
        deliveryTerms: 'FOB Origin'
      }
    ],
    usage: {
      applications: ['perfumes', 'food flavoring', 'baked goods', 'ice cream'],
      productTypes: ['fine fragrance', 'food', 'personal care'],
      concentrationRange: {
        min: 0.1,
        max: 2.0,
        unit: 'percent'
      },
      compatibleWith: ['sandalwood', 'amber', 'tonka bean', 'chocolate'],
      incompatibleWith: ['citrus oils'],
      synergies: ['sandalwood', 'amber', 'tonka bean'],
      longevity: 'very_long',
      diffusion: 'medium',
      tenacity: 'high',
      recommendedPh: {
        min: 6.0,
        max: 8.0
      },
      recommendedTemperature: {
        min: 15,
        max: 25,
        unit: 'celsius'
      },
      storageConditions: 'Store in cool, dark place'
    },
    regulatory: {
      sdsAvailable: true,
      sdsDate: new Date('2023-01-01'),
      hazardSymbols: [],
      precautionaryStatements: [],
      ifraCategory: 'Category 1',
      ifraRestriction: 'No restrictions',
      reachStatus: 'registered',
      cosingStatus: 'approved',
      usageRestrictions: [],
      concentrationLimits: [],
      certificates: ['Certificate of Analysis', 'Origin Certificate'],
      testReports: ['GC-MS Analysis', 'Purity Test'],
      complianceNotes: 'Complies with food and cosmetic regulations'
    },
    qualityControl: {
      testMethods: ['GC-MS', 'Refractive Index', 'Specific Gravity'],
      testFrequency: 'batch',
      lastTestDate: new Date('2023-10-15'),
      testResults: [
        {
          parameter: 'Vanillin',
          value: 25.8,
          unit: 'percent',
          specification: '20-30%',
          status: 'pass'
        }
      ],
      specifications: [
        {
          parameter: 'Vanillin',
          minValue: 20,
          maxValue: 30,
          targetValue: 25,
          unit: 'percent'
        }
      ],
      batchNumber: 'VA-2023-1015',
      batchDate: new Date('2023-10-15'),
      expiryDate: new Date('2025-10-15'),
      lotNumber: 'LOT-VA-001',
      qualityIssues: []
    },
    environmental: {
      renewableSource: true,
      biodegradable: true,
      ecoFriendly: true,
      carbonFootprint: 3.2,
      sourcingMethod: 'natural',
      originCountry: 'Madagascar',
      cultivationMethod: 'Traditional farming',
      harvestSeason: ['year-round'],
      environmentalConcerns: ['Deforestation for cultivation'],
      sustainabilityRating: 3.5,
      ethicalSourcing: true,
      lifeCycleAssessment: 'Available upon request',
      disposalMethod: 'Biodegradable',
      recyclingPotential: 'high'
    },
    research: {
      researchNotes: 'Research on sustainable cultivation and processing',
      developmentHistory: 'Traditional use in food and perfumery',
      patentStatus: 'public_domain',
      innovationLevel: 'traditional',
      technologyUsed: 'Solvent extraction',
      processingMethod: 'Traditional extraction',
      developmentPotential: 'medium',
      researchPriorities: ['Sustainable cultivation', 'Yield improvement'],
      collaborationOpportunities: ['Research institutions', 'Fair trade organizations']
    },
    analytics: {
      usageCount: 2100,
      popularityScore: 8.8,
      userRatings: [
        {
          userId: 'user-003',
          rating: 5,
          comment: 'Excellent quality, authentic vanilla aroma',
          date: new Date('2023-10-25')
        }
      ],
      performanceMetrics: [
        {
          metric: 'Customer Satisfaction',
          value: 4.8,
          unit: 'rating',
          date: new Date('2023-11-01')
        }
      ],
      usageTrend: 'stable',
      marketShare: 12.5,
      competitorAnalysis: 'Strong position in gourmand fragrance segment'
    },
    hierarchy: {
      parentId: undefined,
      childIds: [],
      category: 'Absolutes',
      subcategory: 'Vanilla',
      classification: 'Natural',
      hierarchyLevel: 1,
      isLeaf: true
    },
    tags: ['vanilla', 'sweet', 'creamy', 'base-note', 'natural'],
    notes: 'Premium Madagascar vanilla absolute with exceptional quality',
    status: 'active',
    version: '1.0',
    lastReviewed: new Date('2023-11-01'),
    reviewedBy: 'quality-team-001'
  },
  {
    id: 'ing-004',
    name: 'Rose Otto Essential Oil',
    description: 'Steam-distilled essential oil from Rosa damascena, known for its rich, floral, and romantic aroma.',
    createdAt: new Date('2023-04-12'),
    updatedAt: new Date('2023-11-30'),
    createdBy: 'perfumer-001',
    updatedBy: 'perfumer-002',
    physical: {
      molecularWeight: 154.2,
      molecularFormula: 'C10H18O',
      casNumber: '8007-01-0',
      einECSNumber: '289-976-6',
      density: 0.85,
      meltingPoint: -10,
      boilingPoint: 250,
      flashPoint: 95,
      solubilityInWater: 'insoluble',
      solubilityInAlcohol: 'soluble',
      solubilityInOil: 'soluble',
      appearance: 'Clear, pale yellow to amber liquid',
      color: 'Pale yellow to amber',
      odor: 'Rich, floral, romantic, slightly spicy',
      taste: 'Bitter, floral',
      stability: 'stable',
      lightSensitivity: 'sensitive',
      heatSensitivity: 'stable',
      oxidationSensitivity: 'sensitive'
    },
    chemical: {
      functionalGroups: ['alcohol', 'terpene'],
      chemicalClass: 'Monoterpene alcohol',
      chemicalFamily: 'Floral oils',
      reactivity: 'low',
      phValue: 6.5,
      acidBase: 'neutral',
      flammability: 'flammable',
      toxicity: 'non_toxic',
      allergenicity: 'low_allergenic',
      ifraRestrictions: 'No restrictions',
      reachCompliant: true,
      fdaApproved: true,
      cosmeticGrade: true,
      foodGrade: false
    },
    sensory: {
      topNote: true,
      middleNote: true,
      baseNote: false,
      olfactoryFamily: 'Floral',
      intensity: 'strong',
      fragranceProfile: ['floral', 'romantic', 'spicy', 'rich'],
      fragranceDescription: 'Rich, romantic floral with subtle spicy undertones',
      fragranceStrength: 8,
      tasteProfile: ['bitter', 'floral'],
      tasteIntensity: 'moderate',
      aftertaste: 'Floral, lingering',
      texture: 'liquid',
      viscosity: 'low'
    },
    commercial: {
      costPerKg: 2500.00,
      costPerLiter: 2125.00,
      currency: 'USD',
      priceDate: new Date('2023-12-01'),
      availability: 'scarce',
      leadTime: 60,
      minimumOrderQuantity: 0.01,
      qualityGrade: 'premium',
      purity: 99.9,
      batchVariability: 'moderate',
      marketDemand: 'high',
      marketTrend: 'growing',
      seasonalAvailability: ['spring', 'summer']
    },
    suppliers: [
      {
        supplierId: 'supp-004',
        supplierName: 'Bulgarian Rose Co',
        supplierCode: 'BRC-ROE-001',
        contactPerson: 'Ivan Petrov',
        email: 'ivan@bulgarianrose.com',
        phone: '+359-32-1234-5678',
        website: 'https://bulgarianrose.com',
        country: 'Bulgaria',
        region: 'Kazanlak',
        city: 'Kazanlak',
        businessType: 'manufacturer',
        certifications: ['ISO 9001', 'Organic Certified'],
        qualityRating: 4.9,
        preferredSupplier: true,
        contractTerms: 'Exclusive supply agreement',
        paymentTerms: 'Net 15',
        deliveryTerms: 'CIF Destination'
      }
    ],
    usage: {
      applications: ['perfumes', 'skincare', 'aromatherapy', 'room sprays'],
      productTypes: ['fine fragrance', 'personal care', 'aromatherapy'],
      concentrationRange: {
        min: 0.1,
        max: 3.0,
        unit: 'percent'
      },
      compatibleWith: ['jasmine', 'sandalwood', 'amber', 'musk'],
      incompatibleWith: ['citrus oils'],
      synergies: ['jasmine', 'sandalwood', 'amber'],
      longevity: 'long',
      diffusion: 'high',
      tenacity: 'medium',
      recommendedPh: {
        min: 6.0,
        max: 7.5
      },
      recommendedTemperature: {
        min: 15,
        max: 25,
        unit: 'celsius'
      },
      storageConditions: 'Store in cool, dark place away from light'
    },
    regulatory: {
      sdsAvailable: true,
      sdsDate: new Date('2023-01-01'),
      hazardSymbols: [],
      precautionaryStatements: [],
      ifraCategory: 'Category 1',
      ifraRestriction: 'No restrictions',
      reachStatus: 'registered',
      cosingStatus: 'approved',
      usageRestrictions: [],
      concentrationLimits: [],
      certificates: ['Certificate of Analysis', 'Origin Certificate'],
      testReports: ['GC-MS Analysis', 'Purity Test'],
      complianceNotes: 'Complies with all international standards'
    },
    qualityControl: {
      testMethods: ['GC-MS', 'Refractive Index', 'Specific Gravity'],
      testFrequency: 'batch',
      lastTestDate: new Date('2023-11-25'),
      testResults: [
        {
          parameter: 'Citronellol',
          value: 35.2,
          unit: 'percent',
          specification: '30-40%',
          status: 'pass'
        }
      ],
      specifications: [
        {
          parameter: 'Citronellol',
          minValue: 30,
          maxValue: 40,
          targetValue: 35,
          unit: 'percent'
        }
      ],
      batchNumber: 'ROE-2023-1125',
      batchDate: new Date('2023-11-25'),
      expiryDate: new Date('2025-11-25'),
      lotNumber: 'LOT-ROE-001',
      qualityIssues: []
    },
    environmental: {
      renewableSource: true,
      biodegradable: true,
      ecoFriendly: true,
      carbonFootprint: 1.8,
      sourcingMethod: 'natural',
      originCountry: 'Bulgaria',
      cultivationMethod: 'Traditional farming',
      harvestSeason: ['spring', 'summer'],
      environmentalConcerns: ['Water usage in cultivation'],
      sustainabilityRating: 4.0,
      ethicalSourcing: true,
      lifeCycleAssessment: 'Available upon request',
      disposalMethod: 'Biodegradable',
      recyclingPotential: 'high'
    },
    research: {
      researchNotes: 'Research on sustainable cultivation and yield improvement',
      developmentHistory: 'Traditional use in perfumery for centuries',
      patentStatus: 'public_domain',
      innovationLevel: 'traditional',
      technologyUsed: 'Steam distillation',
      processingMethod: 'Traditional distillation',
      developmentPotential: 'medium',
      researchPriorities: ['Yield improvement', 'Sustainability'],
      collaborationOpportunities: ['Research institutions', 'Conservation groups']
    },
    analytics: {
      usageCount: 750,
      popularityScore: 9.5,
      userRatings: [
        {
          userId: 'user-004',
          rating: 5,
          comment: 'Exceptional quality, authentic rose aroma',
          date: new Date('2023-11-20')
        }
      ],
      performanceMetrics: [
        {
          metric: 'Customer Satisfaction',
          value: 4.9,
          unit: 'rating',
          date: new Date('2023-11-01')
        }
      ],
      usageTrend: 'increasing',
      marketShare: 5.8,
      competitorAnalysis: 'Premium positioning in luxury fragrance market'
    },
    hierarchy: {
      parentId: undefined,
      childIds: [],
      category: 'Essential Oils',
      subcategory: 'Floral Oils',
      classification: 'Natural',
      hierarchyLevel: 1,
      isLeaf: true
    },
    tags: ['rose', 'floral', 'romantic', 'middle-note', 'natural'],
    notes: 'Premium Bulgarian rose otto with exceptional quality',
    status: 'active',
    version: '1.0',
    lastReviewed: new Date('2023-11-01'),
    reviewedBy: 'quality-team-001'
  },
  {
    id: 'ing-005',
    name: 'Jasmine Absolute',
    description: 'Solvent-extracted absolute from Jasminum grandiflorum, offering rich, heady, and intoxicating floral aroma.',
    createdAt: new Date('2023-05-18'),
    updatedAt: new Date('2023-11-10'),
    createdBy: 'perfumer-003',
    updatedBy: 'perfumer-001',
    physical: {
      molecularWeight: 222.4,
      molecularFormula: 'C15H26O',
      casNumber: '8022-96-6',
      einECSNumber: '232-476-2',
      density: 0.95,
      meltingPoint: -5,
      boilingPoint: 280,
      flashPoint: 110,
      solubilityInWater: 'insoluble',
      solubilityInAlcohol: 'soluble',
      solubilityInOil: 'soluble',
      appearance: 'Dark brown, viscous liquid',
      color: 'Dark brown',
      odor: 'Rich, heady, floral, intoxicating',
      taste: 'Bitter, floral',
      stability: 'stable',
      lightSensitivity: 'sensitive',
      heatSensitivity: 'stable',
      oxidationSensitivity: 'sensitive'
    },
    chemical: {
      functionalGroups: ['ester', 'terpene'],
      chemicalClass: 'Sesquiterpene ester',
      chemicalFamily: 'Floral absolutes',
      reactivity: 'low',
      phValue: 6.8,
      acidBase: 'neutral',
      flammability: 'flammable',
      toxicity: 'non_toxic',
      allergenicity: 'low_allergenic',
      ifraRestrictions: 'No restrictions',
      reachCompliant: true,
      fdaApproved: true,
      cosmeticGrade: true,
      foodGrade: false
    },
    sensory: {
      topNote: false,
      middleNote: true,
      baseNote: true,
      olfactoryFamily: 'Floral',
      intensity: 'very_strong',
      fragranceProfile: ['floral', 'heady', 'intoxicating', 'rich'],
      fragranceDescription: 'Rich, heady floral with intoxicating, seductive undertones',
      fragranceStrength: 9,
      tasteProfile: ['bitter', 'floral'],
      tasteIntensity: 'moderate',
      aftertaste: 'Floral, lingering',
      texture: 'liquid',
      viscosity: 'high'
    },
    commercial: {
      costPerKg: 3200.00,
      costPerLiter: 3040.00,
      currency: 'USD',
      priceDate: new Date('2023-12-01'),
      availability: 'scarce',
      leadTime: 90,
      minimumOrderQuantity: 0.005,
      qualityGrade: 'premium',
      purity: 99.9,
      batchVariability: 'moderate',
      marketDemand: 'high',
      marketTrend: 'stable',
      seasonalAvailability: ['spring', 'summer']
    },
    suppliers: [
      {
        supplierId: 'supp-005',
        supplierName: 'Grasse Jasmine Co',
        supplierCode: 'GJC-JA-001',
        contactPerson: 'Marie Dubois',
        email: 'marie@grassejasmine.com',
        phone: '+33-4-1234-5678',
        website: 'https://grassejasmine.com',
        country: 'France',
        region: 'Provence-Alpes-Côte d\'Azur',
        city: 'Grasse',
        businessType: 'manufacturer',
        certifications: ['ISO 9001', 'AOC Certified'],
        qualityRating: 4.8,
        preferredSupplier: true,
        contractTerms: 'Exclusive supply agreement',
        paymentTerms: 'Net 30',
        deliveryTerms: 'FOB Origin'
      }
    ],
    usage: {
      applications: ['perfumes', 'skincare', 'aromatherapy', 'luxury products'],
      productTypes: ['fine fragrance', 'personal care', 'luxury'],
      concentrationRange: {
        min: 0.05,
        max: 2.0,
        unit: 'percent'
      },
      compatibleWith: ['rose', 'sandalwood', 'amber', 'musk'],
      incompatibleWith: ['citrus oils'],
      synergies: ['rose', 'sandalwood', 'amber'],
      longevity: 'very_long',
      diffusion: 'medium',
      tenacity: 'high',
      recommendedPh: {
        min: 6.5,
        max: 7.5
      },
      recommendedTemperature: {
        min: 15,
        max: 25,
        unit: 'celsius'
      },
      storageConditions: 'Store in cool, dark place away from light'
    },
    regulatory: {
      sdsAvailable: true,
      sdsDate: new Date('2023-01-01'),
      hazardSymbols: [],
      precautionaryStatements: [],
      ifraCategory: 'Category 1',
      ifraRestriction: 'No restrictions',
      reachStatus: 'registered',
      cosingStatus: 'approved',
      usageRestrictions: [],
      concentrationLimits: [],
      certificates: ['Certificate of Analysis', 'Origin Certificate'],
      testReports: ['GC-MS Analysis', 'Purity Test'],
      complianceNotes: 'Complies with all international standards'
    },
    qualityControl: {
      testMethods: ['GC-MS', 'Refractive Index', 'Specific Gravity'],
      testFrequency: 'batch',
      lastTestDate: new Date('2023-11-05'),
      testResults: [
        {
          parameter: 'Benzyl Acetate',
          value: 25.8,
          unit: 'percent',
          specification: '20-30%',
          status: 'pass'
        }
      ],
      specifications: [
        {
          parameter: 'Benzyl Acetate',
          minValue: 20,
          maxValue: 30,
          targetValue: 25,
          unit: 'percent'
        }
      ],
      batchNumber: 'JA-2023-1105',
      batchDate: new Date('2023-11-05'),
      expiryDate: new Date('2025-11-05'),
      lotNumber: 'LOT-JA-001',
      qualityIssues: []
    },
    environmental: {
      renewableSource: true,
      biodegradable: true,
      ecoFriendly: true,
      carbonFootprint: 2.5,
      sourcingMethod: 'natural',
      originCountry: 'France',
      cultivationMethod: 'Traditional farming',
      harvestSeason: ['spring', 'summer'],
      environmentalConcerns: ['Water usage in cultivation'],
      sustainabilityRating: 3.8,
      ethicalSourcing: true,
      lifeCycleAssessment: 'Available upon request',
      disposalMethod: 'Biodegradable',
      recyclingPotential: 'high'
    },
    research: {
      researchNotes: 'Research on sustainable cultivation and yield improvement',
      developmentHistory: 'Traditional use in perfumery for centuries',
      patentStatus: 'public_domain',
      innovationLevel: 'traditional',
      technologyUsed: 'Solvent extraction',
      processingMethod: 'Traditional extraction',
      developmentPotential: 'medium',
      researchPriorities: ['Yield improvement', 'Sustainability'],
      collaborationOpportunities: ['Research institutions', 'Conservation groups']
    },
    analytics: {
      usageCount: 650,
      popularityScore: 9.3,
      userRatings: [
        {
          userId: 'user-005',
          rating: 5,
          comment: 'Exceptional quality, authentic jasmine aroma',
          date: new Date('2023-11-15')
        }
      ],
      performanceMetrics: [
        {
          metric: 'Customer Satisfaction',
          value: 4.9,
          unit: 'rating',
          date: new Date('2023-11-01')
        }
      ],
      usageTrend: 'stable',
      marketShare: 4.2,
      competitorAnalysis: 'Premium positioning in luxury fragrance market'
    },
    hierarchy: {
      parentId: undefined,
      childIds: [],
      category: 'Absolutes',
      subcategory: 'Floral Absolutes',
      classification: 'Natural',
      hierarchyLevel: 1,
      isLeaf: true
    },
    tags: ['jasmine', 'floral', 'heady', 'base-note', 'natural'],
    notes: 'Premium Grasse jasmine absolute with exceptional quality',
    status: 'active',
    version: '1.0',
    lastReviewed: new Date('2023-11-01'),
    reviewedBy: 'quality-team-001'
  }
];

// Export additional sample data for testing
export const sampleIngredientIds = sampleIngredients.map(ing => ing.id);
export const sampleIngredientNames = sampleIngredients.map(ing => ing.name);
export const sampleCategories = [...new Set(sampleIngredients.map(ing => ing.hierarchy.category))];
export const sampleOlfactoryFamilies = [...new Set(sampleIngredients.map(ing => ing.sensory.olfactoryFamily))];
export const sampleApplications = [...new Set(sampleIngredients.flatMap(ing => ing.usage.applications || []))];
export const sampleSuppliers = [...new Set(sampleIngredients.flatMap(ing => ing.suppliers.map(s => s.supplierName)))];


