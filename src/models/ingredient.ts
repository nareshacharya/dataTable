/**
 * Ingredient Data Models
 * 
 * This file defines comprehensive data models for ingredients with all 200+ attributes,
 * hierarchical structure support, and type definitions for the perfume ingredient
 * management system.
 */

// Base ingredient interface
export interface BaseIngredient {
  id: string;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
}

// Physical properties
export interface PhysicalProperties {
  // Basic properties
  molecularWeight?: number;
  molecularFormula?: string;
  casNumber?: string;
  einECSNumber?: string;
  density?: number; // g/cm³
  meltingPoint?: number; // °C
  boilingPoint?: number; // °C
  flashPoint?: number; // °C
  
  // Solubility
  solubilityInWater?: 'soluble' | 'partially_soluble' | 'insoluble';
  solubilityInAlcohol?: 'soluble' | 'partially_soluble' | 'insoluble';
  solubilityInOil?: 'soluble' | 'partially_soluble' | 'insoluble';
  
  // Appearance
  appearance?: string;
  color?: string;
  odor?: string;
  taste?: string;
  
  // Stability
  stability?: 'stable' | 'moderately_stable' | 'unstable';
  lightSensitivity?: 'stable' | 'sensitive' | 'very_sensitive';
  heatSensitivity?: 'stable' | 'sensitive' | 'very_sensitive';
  oxidationSensitivity?: 'stable' | 'sensitive' | 'very_sensitive';
}

// Chemical properties
export interface ChemicalProperties {
  // Functional groups
  functionalGroups?: string[];
  chemicalClass?: string;
  chemicalFamily?: string;
  
  // Reactivity
  reactivity?: 'low' | 'moderate' | 'high';
  phValue?: number;
  acidBase?: 'acidic' | 'neutral' | 'basic';
  
  // Safety
  flammability?: 'non_flammable' | 'flammable' | 'highly_flammable';
  toxicity?: 'non_toxic' | 'low_toxicity' | 'moderate_toxicity' | 'high_toxicity';
  allergenicity?: 'non_allergenic' | 'low_allergenic' | 'moderate_allergenic' | 'high_allergenic';
  
  // Regulatory
  ifraRestrictions?: string;
  reachCompliant?: boolean;
  fdaApproved?: boolean;
  cosmeticGrade?: boolean;
  foodGrade?: boolean;
}

// Sensory properties
export interface SensoryProperties {
  // Olfactory notes
  topNote?: boolean;
  middleNote?: boolean;
  baseNote?: boolean;
  olfactoryFamily?: string;
  intensity?: 'weak' | 'moderate' | 'strong' | 'very_strong';
  
  // Fragrance profile
  fragranceProfile?: string[];
  fragranceDescription?: string;
  fragranceStrength?: number; // 1-10 scale
  
  // Taste properties
  tasteProfile?: string[];
  tasteIntensity?: 'weak' | 'moderate' | 'strong';
  aftertaste?: string;
  
  // Texture
  texture?: 'liquid' | 'solid' | 'powder' | 'crystalline' | 'waxy' | 'oily';
  viscosity?: 'low' | 'medium' | 'high';
}

// Commercial properties
export interface CommercialProperties {
  // Pricing
  costPerKg?: number;
  costPerLiter?: number;
  currency?: string;
  priceDate?: Date;
  
  // Availability
  availability?: 'readily_available' | 'limited' | 'scarce' | 'discontinued';
  leadTime?: number; // days
  minimumOrderQuantity?: number;
  
  // Quality grades
  qualityGrade?: 'premium' | 'standard' | 'economy';
  purity?: number; // percentage
  batchVariability?: 'low' | 'moderate' | 'high';
  
  // Market information
  marketDemand?: 'low' | 'moderate' | 'high';
  marketTrend?: 'stable' | 'growing' | 'declining';
  seasonalAvailability?: string[];
}

// Supplier information
export interface SupplierInfo {
  supplierId: string;
  supplierName: string;
  supplierCode?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  website?: string;
  
  // Location
  country?: string;
  region?: string;
  city?: string;
  
  // Business details
  businessType?: 'manufacturer' | 'distributor' | 'trader';
  certifications?: string[];
  qualityRating?: number; // 1-5 scale
  
  // Relationship
  preferredSupplier?: boolean;
  contractTerms?: string;
  paymentTerms?: string;
  deliveryTerms?: string;
}

// Usage and application
export interface UsageProperties {
  // Applications
  applications?: string[];
  productTypes?: string[];
  concentrationRange?: {
    min: number;
    max: number;
    unit: string;
  };
  
  // Compatibility
  compatibleWith?: string[];
  incompatibleWith?: string[];
  synergies?: string[];
  
  // Performance
  longevity?: 'short' | 'medium' | 'long' | 'very_long';
  diffusion?: 'low' | 'medium' | 'high';
  tenacity?: 'low' | 'medium' | 'high';
  
  // Formulation
  recommendedPh?: {
    min: number;
    max: number;
  };
  recommendedTemperature?: {
    min: number;
    max: number;
    unit: string;
  };
  storageConditions?: string;
}

// Regulatory and compliance
export interface RegulatoryInfo {
  // Safety data
  sdsAvailable?: boolean;
  sdsDate?: Date;
  hazardSymbols?: string[];
  precautionaryStatements?: string[];
  
  // Regulatory status
  ifraCategory?: string;
  ifraRestriction?: string;
  reachStatus?: 'registered' | 'pending' | 'exempt';
  cosingStatus?: 'approved' | 'pending' | 'restricted';
  
  // Restrictions
  usageRestrictions?: string[];
  concentrationLimits?: Array<{
    application: string;
    limit: number;
    unit: string;
  }>;
  
  // Documentation
  certificates?: string[];
  testReports?: string[];
  complianceNotes?: string;
}

// Quality control
export interface QualityControl {
  // Testing
  testMethods?: string[];
  testFrequency?: 'batch' | 'monthly' | 'quarterly' | 'annually';
  lastTestDate?: Date;
  testResults?: Array<{
    parameter: string;
    value: number;
    unit: string;
    specification: string;
    status: 'pass' | 'fail' | 'pending';
  }>;
  
  // Specifications
  specifications?: Array<{
    parameter: string;
    minValue?: number;
    maxValue?: number;
    targetValue?: number;
    unit: string;
  }>;
  
  // Batch tracking
  batchNumber?: string;
  batchDate?: Date;
  expiryDate?: Date;
  lotNumber?: string;
  
  // Quality issues
  qualityIssues?: Array<{
    date: Date;
    issue: string;
    resolution: string;
    status: 'open' | 'resolved' | 'closed';
  }>;
}

// Environmental impact
export interface EnvironmentalImpact {
  // Sustainability
  renewableSource?: boolean;
  biodegradable?: boolean;
  ecoFriendly?: boolean;
  carbonFootprint?: number; // kg CO2/kg
  
  // Sourcing
  sourcingMethod?: 'natural' | 'synthetic' | 'semi_synthetic';
  originCountry?: string;
  cultivationMethod?: string;
  harvestSeason?: string[];
  
  // Environmental concerns
  environmentalConcerns?: string[];
  sustainabilityRating?: number; // 1-5 scale
  ethicalSourcing?: boolean;
  
  // Life cycle
  lifeCycleAssessment?: string;
  disposalMethod?: string;
  recyclingPotential?: 'low' | 'medium' | 'high';
}

// Research and development
export interface ResearchData {
  // Research notes
  researchNotes?: string;
  developmentHistory?: string;
  patentStatus?: 'patented' | 'patent_pending' | 'public_domain';
  patentNumber?: string;
  
  // Innovation
  innovationLevel?: 'traditional' | 'modern' | 'cutting_edge';
  technologyUsed?: string;
  processingMethod?: string;
  
  // Future development
  developmentPotential?: 'low' | 'medium' | 'high';
  researchPriorities?: string[];
  collaborationOpportunities?: string[];
}

// Analytics and performance
export interface AnalyticsData {
  // Usage statistics
  usageCount?: number;
  popularityScore?: number; // 1-10 scale
  userRatings?: Array<{
    userId: string;
    rating: number;
    comment?: string;
    date: Date;
  }>;
  
  // Performance metrics
  performanceMetrics?: Array<{
    metric: string;
    value: number;
    unit: string;
    date: Date;
  }>;
  
  // Trends
  usageTrend?: 'increasing' | 'stable' | 'decreasing';
  marketShare?: number; // percentage
  competitorAnalysis?: string;
}

// Hierarchical structure
export interface IngredientHierarchy {
  parentId?: string;
  childIds?: string[];
  category?: string;
  subcategory?: string;
  classification?: string;
  hierarchyLevel?: number;
  isLeaf?: boolean;
}

// Complete ingredient model
export interface Ingredient extends BaseIngredient {
  // Core properties
  physical: PhysicalProperties;
  chemical: ChemicalProperties;
  sensory: SensoryProperties;
  commercial: CommercialProperties;
  
  // Relationships
  suppliers: SupplierInfo[];
  usage: UsageProperties;
  regulatory: RegulatoryInfo;
  qualityControl: QualityControl;
  environmental: EnvironmentalImpact;
  research: ResearchData;
  analytics: AnalyticsData;
  hierarchy: IngredientHierarchy;
  
  // Metadata
  tags?: string[];
  notes?: string;
  status?: 'active' | 'inactive' | 'discontinued' | 'under_review';
  version?: string;
  lastReviewed?: Date;
  reviewedBy?: string;
}

// Sub-ingredient model for hierarchical structures
export interface SubIngredient extends BaseIngredient {
  parentIngredientId: string;
  concentration?: number;
  concentrationUnit?: string;
  role?: 'primary' | 'secondary' | 'modifier' | 'fixative';
  contribution?: string;
}

// Ingredient category model
export interface IngredientCategory {
  id: string;
  name: string;
  description?: string;
  parentCategoryId?: string;
  childCategoryIds?: string[];
  level: number;
  path: string; // e.g., "Natural > Essential Oils > Citrus"
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Ingredient search and filter models
export interface IngredientSearchCriteria {
  query?: string;
  categories?: string[];
  suppliers?: string[];
  applications?: string[];
  olfactoryFamilies?: string[];
  priceRange?: {
    min: number;
    max: number;
    currency: string;
  };
  availability?: string[];
  qualityGrade?: string[];
  regulatoryStatus?: string[];
  tags?: string[];
  sortBy?: 'name' | 'price' | 'popularity' | 'date_added';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

export interface IngredientSearchResult {
  ingredients: Ingredient[];
  totalCount: number;
  hasMore: boolean;
  facets?: {
    categories: Array<{ name: string; count: number }>;
    suppliers: Array<{ name: string; count: number }>;
    applications: Array<{ name: string; count: number }>;
    olfactoryFamilies: Array<{ name: string; count: number }>;
  };
}

// Ingredient comparison model
export interface IngredientComparison {
  id: string;
  name: string;
  ingredients: string[]; // ingredient IDs
  comparisonCriteria: string[];
  createdAt: Date;
  createdBy: string;
}

// Ingredient batch model
export interface IngredientBatch {
  id: string;
  ingredientId: string;
  batchNumber: string;
  lotNumber?: string;
  quantity: number;
  unit: string;
  receivedDate: Date;
  expiryDate?: Date;
  supplier: SupplierInfo;
  qualityControl: QualityControl;
  status: 'pending' | 'approved' | 'rejected' | 'quarantined';
  notes?: string;
}

// Ingredient usage tracking
export interface IngredientUsage {
  id: string;
  ingredientId: string;
  projectId?: string;
  formulationId?: string;
  quantityUsed: number;
  unit: string;
  usageDate: Date;
  usedBy: string;
  purpose?: string;
  notes?: string;
}

// Export all types
export type {
  BaseIngredient,
  PhysicalProperties,
  ChemicalProperties,
  SensoryProperties,
  CommercialProperties,
  SupplierInfo,
  UsageProperties,
  RegulatoryInfo,
  QualityControl,
  EnvironmentalImpact,
  ResearchData,
  AnalyticsData,
  IngredientHierarchy,
  SubIngredient,
  IngredientCategory,
  IngredientSearchCriteria,
  IngredientSearchResult,
  IngredientComparison,
  IngredientBatch,
  IngredientUsage,
};
