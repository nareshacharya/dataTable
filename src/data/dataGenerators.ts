/**
 * Data Generators
 * 
 * This file contains data generation utilities that can create large datasets
 * for performance testing, generate random but realistic data combinations,
 * and support various data scenarios for comprehensive testing.
 */

import { 
  Ingredient, 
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
  IngredientHierarchy 
} from '../models/ingredient';
import { sampleSuppliers } from './sampleSuppliers';
import { sampleCategories } from './sampleCategories';

export interface DataGeneratorConfig {
  enableRandomization?: boolean;
  seed?: number;
  locale?: string;
  includeInactive?: boolean;
  qualityVariation?: boolean;
  priceVariation?: boolean;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export class DataGenerator {
  private config: DataGeneratorConfig;
  private random: () => number;

  constructor(config: DataGeneratorConfig = {}) {
    this.config = {
      enableRandomization: true,
      seed: Date.now(),
      locale: 'en-US',
      includeInactive: false,
      qualityVariation: true,
      priceVariation: true,
      dateRange: {
        start: new Date('2020-01-01'),
        end: new Date()
      },
      ...config
    };

    // Simple seeded random number generator
    this.random = this.createSeededRandom(this.config.seed!);
  }

  /**
   * Generate a large dataset of ingredients for performance testing
   */
  generateIngredientDataset(count: number): Ingredient[] {
    const ingredients: Ingredient[] = [];
    
    for (let i = 0; i < count; i++) {
      ingredients.push(this.generateIngredient(i));
    }
    
    return ingredients;
  }

  /**
   * Generate a single ingredient with realistic data
   */
  generateIngredient(index: number): Ingredient {
    const id = `ing-${String(index + 1).padStart(6, '0')}`;
    const name = this.generateIngredientName();
    const category = this.selectRandomCategory();
    const supplier = this.selectRandomSupplier();
    
    return {
      id,
      name,
      description: this.generateDescription(name),
      createdAt: this.generateRandomDate(),
      updatedAt: this.generateRandomDate(),
      createdBy: `perfumer-${String(Math.floor(this.random() * 10) + 1).padStart(3, '0')}`,
      updatedBy: `perfumer-${String(Math.floor(this.random() * 10) + 1).padStart(3, '0')}`,
      physical: this.generatePhysicalProperties(),
      chemical: this.generateChemicalProperties(),
      sensory: this.generateSensoryProperties(),
      commercial: this.generateCommercialProperties(),
      suppliers: [supplier],
      usage: this.generateUsageProperties(),
      regulatory: this.generateRegulatoryInfo(),
      qualityControl: this.generateQualityControl(),
      environmental: this.generateEnvironmentalImpact(),
      research: this.generateResearchData(),
      analytics: this.generateAnalyticsData(),
      hierarchy: this.generateHierarchy(category),
      tags: this.generateTags(name),
      notes: this.generateNotes(name),
      status: this.generateStatus(),
      version: '1.0',
      lastReviewed: this.generateRandomDate(),
      reviewedBy: `quality-team-${String(Math.floor(this.random() * 5) + 1).padStart(3, '0')}`
    };
  }

  /**
   * Generate physical properties
   */
  private generatePhysicalProperties(): PhysicalProperties {
    return {
      molecularWeight: this.randomInRange(100, 500),
      molecularFormula: this.generateMolecularFormula(),
      casNumber: this.generateCASNumber(),
      einECSNumber: this.generateEINECSNumber(),
      density: this.randomInRange(0.8, 1.2),
      meltingPoint: this.randomInRange(-50, 100),
      boilingPoint: this.randomInRange(150, 400),
      flashPoint: this.randomInRange(50, 200),
      solubilityInWater: this.selectRandom(['soluble', 'partially_soluble', 'insoluble']),
      solubilityInAlcohol: this.selectRandom(['soluble', 'partially_soluble', 'insoluble']),
      solubilityInOil: this.selectRandom(['soluble', 'partially_soluble', 'insoluble']),
      appearance: this.generateAppearance(),
      color: this.generateColor(),
      odor: this.generateOdor(),
      taste: this.generateTaste(),
      stability: this.selectRandom(['stable', 'moderately_stable', 'unstable']),
      lightSensitivity: this.selectRandom(['stable', 'sensitive', 'very_sensitive']),
      heatSensitivity: this.selectRandom(['stable', 'sensitive', 'very_sensitive']),
      oxidationSensitivity: this.selectRandom(['stable', 'sensitive', 'very_sensitive'])
    };
  }

  /**
   * Generate chemical properties
   */
  private generateChemicalProperties(): ChemicalProperties {
    return {
      functionalGroups: this.generateFunctionalGroups(),
      chemicalClass: this.generateChemicalClass(),
      chemicalFamily: this.generateChemicalFamily(),
      reactivity: this.selectRandom(['low', 'moderate', 'high']),
      phValue: this.randomInRange(4, 9),
      acidBase: this.selectRandom(['acidic', 'neutral', 'basic']),
      flammability: this.selectRandom(['non_flammable', 'flammable', 'highly_flammable']),
      toxicity: this.selectRandom(['non_toxic', 'low_toxicity', 'moderate_toxicity', 'high_toxicity']),
      allergenicity: this.selectRandom(['non_allergenic', 'low_allergenic', 'moderate_allergenic', 'high_allergenic']),
      ifraRestrictions: this.generateIFRARestrictions(),
      reachCompliant: this.random() > 0.1,
      fdaApproved: this.random() > 0.2,
      cosmeticGrade: this.random() > 0.1,
      foodGrade: this.random() > 0.3
    };
  }

  /**
   * Generate sensory properties
   */
  private generateSensoryProperties(): SensoryProperties {
    const olfactoryFamilies = ['Citrus', 'Floral', 'Woody', 'Oriental', 'Fresh', 'Gourmand'];
    const fragranceProfiles = this.generateFragranceProfile();
    
    return {
      topNote: this.random() > 0.6,
      middleNote: this.random() > 0.4,
      baseNote: this.random() > 0.5,
      olfactoryFamily: this.selectRandom(olfactoryFamilies),
      intensity: this.selectRandom(['weak', 'moderate', 'strong', 'very_strong']),
      fragranceProfile: fragranceProfiles,
      fragranceDescription: this.generateFragranceDescription(fragranceProfiles),
      fragranceStrength: Math.floor(this.random() * 10) + 1,
      tasteProfile: this.generateTasteProfile(),
      tasteIntensity: this.selectRandom(['weak', 'moderate', 'strong']),
      aftertaste: this.generateAftertaste(),
      texture: this.selectRandom(['liquid', 'solid', 'powder', 'crystalline', 'waxy', 'oily']),
      viscosity: this.selectRandom(['low', 'medium', 'high'])
    };
  }

  /**
   * Generate commercial properties
   */
  private generateCommercialProperties(): CommercialProperties {
    const basePrice = this.randomInRange(10, 5000);
    const qualityGrade = this.selectRandom(['premium', 'standard', 'economy']);
    const priceMultiplier = qualityGrade === 'premium' ? 1.5 : qualityGrade === 'standard' ? 1.0 : 0.7;
    
    return {
      costPerKg: basePrice * priceMultiplier,
      costPerLiter: basePrice * priceMultiplier * 0.9,
      currency: 'USD',
      priceDate: this.generateRandomDate(),
      availability: this.selectRandom(['readily_available', 'limited', 'scarce', 'discontinued']),
      leadTime: Math.floor(this.random() * 90) + 7,
      minimumOrderQuantity: this.randomInRange(0.1, 100),
      qualityGrade,
      purity: this.randomInRange(95, 99.9),
      batchVariability: this.selectRandom(['low', 'moderate', 'high']),
      marketDemand: this.selectRandom(['low', 'moderate', 'high']),
      marketTrend: this.selectRandom(['stable', 'growing', 'declining']),
      seasonalAvailability: this.generateSeasonalAvailability()
    };
  }

  /**
   * Generate usage properties
   */
  private generateUsageProperties(): UsageProperties {
    const applications = this.generateApplications();
    
    return {
      applications,
      productTypes: this.generateProductTypes(),
      concentrationRange: {
        min: this.randomInRange(0.1, 5),
        max: this.randomInRange(5, 20),
        unit: 'percent'
      },
      compatibleWith: this.generateCompatibleIngredients(),
      incompatibleWith: this.generateIncompatibleIngredients(),
      synergies: this.generateSynergies(),
      longevity: this.selectRandom(['short', 'medium', 'long', 'very_long']),
      diffusion: this.selectRandom(['low', 'medium', 'high']),
      tenacity: this.selectRandom(['low', 'medium', 'high']),
      recommendedPh: {
        min: this.randomInRange(5, 7),
        max: this.randomInRange(7, 9)
      },
      recommendedTemperature: {
        min: this.randomInRange(15, 25),
        max: this.randomInRange(25, 35),
        unit: 'celsius'
      },
      storageConditions: this.generateStorageConditions()
    };
  }

  /**
   * Generate regulatory information
   */
  private generateRegulatoryInfo(): RegulatoryInfo {
    return {
      sdsAvailable: this.random() > 0.1,
      sdsDate: this.generateRandomDate(),
      hazardSymbols: this.generateHazardSymbols(),
      precautionaryStatements: this.generatePrecautionaryStatements(),
      ifraCategory: this.selectRandom(['Category 1', 'Category 2', 'Category 3', 'Category 4']),
      ifraRestriction: this.generateIFRARestrictions(),
      reachStatus: this.selectRandom(['registered', 'pending', 'exempt']),
      cosingStatus: this.selectRandom(['approved', 'pending', 'restricted']),
      usageRestrictions: this.generateUsageRestrictions(),
      concentrationLimits: this.generateConcentrationLimits(),
      certificates: this.generateCertificates(),
      testReports: this.generateTestReports(),
      complianceNotes: this.generateComplianceNotes()
    };
  }

  /**
   * Generate quality control data
   */
  private generateQualityControl(): QualityControl {
    return {
      testMethods: this.generateTestMethods(),
      testFrequency: this.selectRandom(['batch', 'monthly', 'quarterly', 'annually']),
      lastTestDate: this.generateRandomDate(),
      testResults: this.generateTestResults(),
      specifications: this.generateSpecifications(),
      batchNumber: this.generateBatchNumber(),
      batchDate: this.generateRandomDate(),
      expiryDate: this.generateExpiryDate(),
      lotNumber: this.generateLotNumber(),
      qualityIssues: this.generateQualityIssues()
    };
  }

  /**
   * Generate environmental impact data
   */
  private generateEnvironmentalImpact(): EnvironmentalImpact {
    return {
      renewableSource: this.random() > 0.3,
      biodegradable: this.random() > 0.2,
      ecoFriendly: this.random() > 0.4,
      carbonFootprint: this.randomInRange(1, 20),
      sourcingMethod: this.selectRandom(['natural', 'synthetic', 'semi_synthetic']),
      originCountry: this.generateOriginCountry(),
      cultivationMethod: this.generateCultivationMethod(),
      harvestSeason: this.generateHarvestSeason(),
      environmentalConcerns: this.generateEnvironmentalConcerns(),
      sustainabilityRating: this.randomInRange(1, 5),
      ethicalSourcing: this.random() > 0.3,
      lifeCycleAssessment: this.random() > 0.5 ? 'Available upon request' : undefined,
      disposalMethod: this.generateDisposalMethod(),
      recyclingPotential: this.selectRandom(['low', 'medium', 'high'])
    };
  }

  /**
   * Generate research data
   */
  private generateResearchData(): ResearchData {
    return {
      researchNotes: this.generateResearchNotes(),
      developmentHistory: this.generateDevelopmentHistory(),
      patentStatus: this.selectRandom(['patented', 'patent_pending', 'public_domain']),
      patentNumber: this.random() > 0.7 ? this.generatePatentNumber() : undefined,
      innovationLevel: this.selectRandom(['traditional', 'modern', 'cutting_edge']),
      technologyUsed: this.generateTechnologyUsed(),
      processingMethod: this.generateProcessingMethod(),
      developmentPotential: this.selectRandom(['low', 'medium', 'high']),
      researchPriorities: this.generateResearchPriorities(),
      collaborationOpportunities: this.generateCollaborationOpportunities()
    };
  }

  /**
   * Generate analytics data
   */
  private generateAnalyticsData(): AnalyticsData {
    return {
      usageCount: Math.floor(this.random() * 10000),
      popularityScore: this.randomInRange(1, 10),
      userRatings: this.generateUserRatings(),
      performanceMetrics: this.generatePerformanceMetrics(),
      usageTrend: this.selectRandom(['increasing', 'stable', 'decreasing']),
      marketShare: this.randomInRange(0, 50),
      competitorAnalysis: this.generateCompetitorAnalysis()
    };
  }

  /**
   * Generate hierarchy data
   */
  private generateHierarchy(category: string): IngredientHierarchy {
    const categoryData = sampleCategories.find(cat => cat.name === category);
    
    return {
      parentId: categoryData?.parentCategoryId,
      childIds: this.random() > 0.7 ? this.generateChildIds() : undefined,
      category: categoryData?.name || category,
      subcategory: categoryData?.name || category,
      classification: this.selectRandom(['Natural', 'Synthetic', 'Semi-synthetic']),
      hierarchyLevel: categoryData?.level || 1,
      isLeaf: !categoryData?.childCategoryIds?.length
    };
  }

  // Helper methods for generating specific data types
  
  private generateIngredientName(): string {
    const prefixes = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta'];
    const bases = ['Rose', 'Jasmine', 'Lavender', 'Sandalwood', 'Vanilla', 'Bergamot', 'Lemon', 'Orange'];
    const suffixes = ['Oil', 'Absolute', 'Extract', 'Essence', 'Concrete', 'Resin'];
    
    const prefix = this.selectRandom(prefixes);
    const base = this.selectRandom(bases);
    const suffix = this.selectRandom(suffixes);
    
    return `${prefix} ${base} ${suffix}`;
  }

  private generateDescription(name: string): string {
    const descriptions = [
      `High-quality ${name.toLowerCase()} with exceptional aroma profile`,
      `Premium ${name.toLowerCase()} extracted using traditional methods`,
      `Fine ${name.toLowerCase()} with consistent quality and purity`,
      `Luxury ${name.toLowerCase()} for high-end fragrance applications`,
      `Artisanal ${name.toLowerCase()} with unique character and depth`
    ];
    
    return this.selectRandom(descriptions);
  }

  private generateMolecularFormula(): string {
    const elements = ['C', 'H', 'O', 'N', 'S'];
    const formula = elements.map(el => {
      const count = Math.floor(this.random() * 20) + 1;
      return count > 1 ? `${el}${count}` : el;
    }).join('');
    
    return formula;
  }

  private generateCASNumber(): string {
    const part1 = Math.floor(this.random() * 999) + 1;
    const part2 = Math.floor(this.random() * 99) + 1;
    const part3 = Math.floor(this.random() * 9) + 1;
    
    return `${part1}-${part2}-${part3}`;
  }

  private generateEINECSNumber(): string {
    const part1 = Math.floor(this.random() * 999) + 1;
    const part2 = Math.floor(this.random() * 999) + 1;
    const part3 = Math.floor(this.random() * 9) + 1;
    
    return `${part1}-${part2}-${part3}`;
  }

  private generateAppearance(): string {
    const appearances = [
      'Clear, colorless liquid',
      'Pale yellow liquid',
      'Dark brown, viscous liquid',
      'Clear, pale yellow to amber liquid',
      'Dark brown, semi-solid mass',
      'White to off-white powder',
      'Clear, colorless to pale yellow liquid'
    ];
    
    return this.selectRandom(appearances);
  }

  private generateColor(): string {
    const colors = [
      'Colorless',
      'Pale yellow',
      'Dark brown',
      'Pale yellow to amber',
      'Dark brown',
      'White to off-white',
      'Pale yellow to greenish'
    ];
    
    return this.selectRandom(colors);
  }

  private generateOdor(): string {
    const odors = [
      'Fresh, citrusy',
      'Warm, woody',
      'Rich, floral',
      'Sweet, vanilla',
      'Herbaceous, green',
      'Spicy, warm',
      'Minty, fresh'
    ];
    
    return this.selectRandom(odors);
  }

  private generateTaste(): string {
    const tastes = [
      'Bitter',
      'Sweet',
      'Sour',
      'Salty',
      'Umami',
      'Bitter, citrusy',
      'Sweet, vanilla'
    ];
    
    return this.selectRandom(tastes);
  }

  private generateFunctionalGroups(): string[] {
    const groups = ['alcohol', 'ester', 'aldehyde', 'ketone', 'terpene', 'phenol', 'ether'];
    const count = Math.floor(this.random() * 3) + 1;
    
    return this.selectRandomMultiple(groups, count);
  }

  private generateChemicalClass(): string {
    const classes = [
      'Monoterpene alcohol',
      'Sesquiterpene alcohol',
      'Monoterpene ester',
      'Sesquiterpene ester',
      'Phenolic aldehyde',
      'Terpene hydrocarbon',
      'Aromatic alcohol'
    ];
    
    return this.selectRandom(classes);
  }

  private generateChemicalFamily(): string {
    const families = [
      'Citrus oils',
      'Floral oils',
      'Wood oils',
      'Herb oils',
      'Vanilla compounds',
      'Musk compounds',
      'Amber compounds'
    ];
    
    return this.selectRandom(families);
  }

  private generateIFRARestrictions(): string {
    const restrictions = [
      'No restrictions',
      'Maximum 0.4% in leave-on products',
      'Phototoxic - restricted in leave-on products',
      'Maximum 1.0% in rinse-off products',
      'Sensitizing - use with caution'
    ];
    
    return this.selectRandom(restrictions);
  }

  private generateFragranceProfile(): string[] {
    const profiles = [
      ['citrus', 'fresh', 'green'],
      ['floral', 'romantic', 'sweet'],
      ['woody', 'warm', 'creamy'],
      ['oriental', 'spicy', 'warm'],
      ['fresh', 'clean', 'aquatic'],
      ['gourmand', 'sweet', 'vanilla']
    ];
    
    return this.selectRandom(profiles);
  }

  private generateFragranceDescription(profile: string[]): string {
    return `Rich, ${profile[0]} aroma with ${profile[1]} and ${profile[2]} undertones`;
  }

  private generateTasteProfile(): string[] {
    const profiles = [
      ['bitter', 'citrus'],
      ['sweet', 'vanilla'],
      ['bitter', 'woody'],
      ['sweet', 'floral'],
      ['bitter', 'herbaceous']
    ];
    
    return this.selectRandom(profiles);
  }

  private generateAftertaste(): string {
    const aftertastes = [
      'Clean, citrusy',
      'Sweet, lingering',
      'Smooth, woody',
      'Floral, lingering',
      'Fresh, clean'
    ];
    
    return this.selectRandom(aftertastes);
  }

  private generateApplications(): string[] {
    const applications = [
      ['perfumes', 'colognes', 'soaps'],
      ['skincare', 'shampoos', 'room sprays'],
      ['food flavoring', 'baked goods', 'ice cream'],
      ['aromatherapy', 'meditation oils', 'incense'],
      ['personal care', 'home care', 'luxury products']
    ];
    
    return this.selectRandom(applications);
  }

  private generateProductTypes(): string[] {
    const types = [
      ['fine fragrance', 'personal care'],
      ['food', 'beverage'],
      ['aromatherapy', 'wellness'],
      ['home care', 'cleaning'],
      ['luxury', 'premium']
    ];
    
    return this.selectRandom(types);
  }

  private generateCompatibleIngredients(): string[] {
    const ingredients = ['lavender', 'rosemary', 'cedarwood', 'sandalwood', 'rose', 'jasmine', 'vanilla', 'amber'];
    const count = Math.floor(this.random() * 4) + 1;
    
    return this.selectRandomMultiple(ingredients, count);
  }

  private generateIncompatibleIngredients(): string[] {
    const ingredients = ['iron', 'copper', 'aluminum', 'citrus oils', 'acidic compounds'];
    const count = Math.floor(this.random() * 3);
    
    return this.selectRandomMultiple(ingredients, count);
  }

  private generateSynergies(): string[] {
    const synergies = ['lavender', 'neroli', 'ylang-ylang', 'rose', 'jasmine', 'sandalwood', 'amber'];
    const count = Math.floor(this.random() * 3) + 1;
    
    return this.selectRandomMultiple(synergies, count);
  }

  private generateStorageConditions(): string {
    const conditions = [
      'Store in cool, dark place',
      'Store in cool, dark place away from light and heat',
      'Store at room temperature',
      'Store in refrigerator',
      'Store in cool, dry place'
    ];
    
    return this.selectRandom(conditions);
  }

  private generateHazardSymbols(): string[] {
    const symbols = ['Xi', 'Xn', 'F', 'T', 'C'];
    const count = Math.floor(this.random() * 2);
    
    return this.selectRandomMultiple(symbols, count);
  }

  private generatePrecautionaryStatements(): string[] {
    const statements = [
      'Keep away from heat',
      'Avoid contact with eyes',
      'Keep out of reach of children',
      'Use in well-ventilated area',
      'Wear protective gloves'
    ];
    
    const count = Math.floor(this.random() * 3) + 1;
    return this.selectRandomMultiple(statements, count);
  }

  private generateUsageRestrictions(): string[] {
    const restrictions = [
      'Phototoxic - avoid sun exposure',
      'Sensitizing - use with caution',
      'Not for use in leave-on products',
      'Maximum concentration limits apply'
    ];
    
    const count = Math.floor(this.random() * 2);
    return this.selectRandomMultiple(restrictions, count);
  }

  private generateConcentrationLimits(): Array<{ application: string; limit: number; unit: string }> {
    const applications = ['leave-on products', 'rinse-off products', 'fine fragrance', 'personal care'];
    const count = Math.floor(this.random() * 2) + 1;
    
    return this.selectRandomMultiple(applications, count).map(app => ({
      application: app,
      limit: this.randomInRange(0.1, 5.0),
      unit: 'percent'
    }));
  }

  private generateCertificates(): string[] {
    const certificates = [
      'Certificate of Analysis',
      'Origin Certificate',
      'Organic Certificate',
      'Fair Trade Certificate',
      'ISO 9001 Certificate'
    ];
    
    const count = Math.floor(this.random() * 3) + 1;
    return this.selectRandomMultiple(certificates, count);
  }

  private generateTestReports(): string[] {
    const reports = [
      'GC-MS Analysis',
      'Purity Test',
      'Microbiological Test',
      'Heavy Metals Test',
      'Pesticide Residue Test'
    ];
    
    const count = Math.floor(this.random() * 3) + 1;
    return this.selectRandomMultiple(reports, count);
  }

  private generateComplianceNotes(): string {
    const notes = [
      'Complies with IFRA standards and EU regulations',
      'Complies with all international standards',
      'Complies with food and cosmetic regulations',
      'Complies with safety and quality standards'
    ];
    
    return this.selectRandom(notes);
  }

  private generateTestMethods(): string[] {
    const methods = ['GC-MS', 'Refractive Index', 'Specific Gravity', 'HPLC', 'IR Spectroscopy'];
    const count = Math.floor(this.random() * 3) + 1;
    
    return this.selectRandomMultiple(methods, count);
  }

  private generateTestResults(): Array<{ parameter: string; value: number; unit: string; specification: string; status: 'pass' | 'fail' | 'pending' }> {
    const parameters = ['Purity', 'Moisture', 'Acid Value', 'Ester Value', 'Specific Gravity'];
    const count = Math.floor(this.random() * 3) + 1;
    
    return this.selectRandomMultiple(parameters, count).map(param => ({
      parameter: param,
      value: this.randomInRange(80, 100),
      unit: 'percent',
      specification: '> 95%',
      status: this.random() > 0.1 ? 'pass' : 'fail'
    }));
  }

  private generateSpecifications(): Array<{ parameter: string; minValue?: number; maxValue?: number; targetValue?: number; unit: string }> {
    const parameters = ['Purity', 'Moisture', 'Acid Value', 'Ester Value'];
    const count = Math.floor(this.random() * 2) + 1;
    
    return this.selectRandomMultiple(parameters, count).map(param => ({
      parameter: param,
      minValue: this.randomInRange(90, 95),
      maxValue: this.randomInRange(95, 100),
      targetValue: this.randomInRange(95, 98),
      unit: 'percent'
    }));
  }

  private generateBatchNumber(): string {
    const prefix = this.selectRandom(['B', 'LOT', 'BATCH']);
    const number = Math.floor(this.random() * 9999) + 1;
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    
    return `${prefix}-${date}-${number}`;
  }

  private generateLotNumber(): string {
    const prefix = this.selectRandom(['LOT', 'L', 'LN']);
    const number = Math.floor(this.random() * 999) + 1;
    
    return `${prefix}-${number}`;
  }

  private generateExpiryDate(): Date {
    const now = new Date();
    const expiryDate = new Date(now.getTime() + (Math.random() * 2 + 1) * 365 * 24 * 60 * 60 * 1000);
    
    return expiryDate;
  }

  private generateQualityIssues(): Array<{ date: Date; issue: string; resolution: string; status: 'open' | 'resolved' | 'closed' }> {
    if (this.random() > 0.8) {
      return [{
        date: this.generateRandomDate(),
        issue: 'Quality deviation detected',
        resolution: 'Investigation completed',
        status: 'resolved'
      }];
    }
    
    return [];
  }

  private generateOriginCountry(): string {
    const countries = ['Italy', 'India', 'Madagascar', 'Bulgaria', 'France', 'Morocco', 'Australia', 'Brazil'];
    
    return this.selectRandom(countries);
  }

  private generateCultivationMethod(): string {
    const methods = ['Traditional farming', 'Organic farming', 'Sustainable farming', 'Conventional farming'];
    
    return this.selectRandom(methods);
  }

  private generateHarvestSeason(): string[] {
    const seasons = ['spring', 'summer', 'autumn', 'winter'];
    const count = Math.floor(this.random() * 2) + 1;
    
    return this.selectRandomMultiple(seasons, count);
  }

  private generateEnvironmentalConcerns(): string[] {
    const concerns = ['Water usage in cultivation', 'Deforestation', 'Pesticide use', 'Carbon footprint'];
    const count = Math.floor(this.random() * 2);
    
    return this.selectRandomMultiple(concerns, count);
  }

  private generateDisposalMethod(): string {
    const methods = ['Biodegradable', 'Recyclable', 'Hazardous waste', 'General waste'];
    
    return this.selectRandom(methods);
  }

  private generateResearchNotes(): string {
    const notes = [
      'Research on sustainable cultivation methods',
      'Development of new extraction techniques',
      'Quality improvement studies',
      'Safety assessment research'
    ];
    
    return this.selectRandom(notes);
  }

  private generateDevelopmentHistory(): string {
    const histories = [
      'Traditional use in perfumery for centuries',
      'Modern development in the 20th century',
      'Recent innovation in extraction methods',
      'Long history of use in traditional medicine'
    ];
    
    return this.selectRandom(histories);
  }

  private generatePatentNumber(): string {
    const prefix = this.selectRandom(['US', 'EP', 'WO']);
    const number = Math.floor(this.random() * 999999) + 1;
    
    return `${prefix}${number}`;
  }

  private generateTechnologyUsed(): string {
    const technologies = ['Steam distillation', 'Solvent extraction', 'Cold pressing', 'Supercritical CO2'];
    
    return this.selectRandom(technologies);
  }

  private generateProcessingMethod(): string {
    const methods = ['Traditional distillation', 'Modern extraction', 'Cold pressing', 'Steam distillation'];
    
    return this.selectRandom(methods);
  }

  private generateResearchPriorities(): string[] {
    const priorities = [
      'Sustainability improvements',
      'Yield optimization',
      'Quality enhancement',
      'Cost reduction',
      'Safety assessment'
    ];
    
    const count = Math.floor(this.random() * 3) + 1;
    return this.selectRandomMultiple(priorities, count);
  }

  private generateCollaborationOpportunities(): string[] {
    const opportunities = [
      'Research institutions',
      'Academic partnerships',
      'Industry collaboration',
      'Conservation groups',
      'Fair trade organizations'
    ];
    
    const count = Math.floor(this.random() * 3) + 1;
    return this.selectRandomMultiple(opportunities, count);
  }

  private generateUserRatings(): Array<{ userId: string; rating: number; comment?: string; date: Date }> {
    const count = Math.floor(this.random() * 5) + 1;
    const ratings = [];
    
    for (let i = 0; i < count; i++) {
      ratings.push({
        userId: `user-${String(Math.floor(this.random() * 1000) + 1).padStart(4, '0')}`,
        rating: Math.floor(this.random() * 5) + 1,
        comment: this.random() > 0.5 ? 'Excellent quality' : undefined,
        date: this.generateRandomDate()
      });
    }
    
    return ratings;
  }

  private generatePerformanceMetrics(): Array<{ metric: string; value: number; unit: string; date: Date }> {
    const metrics = [
      { metric: 'Customer Satisfaction', unit: 'rating' },
      { metric: 'Quality Score', unit: 'rating' },
      { metric: 'Delivery Performance', unit: 'percent' },
      { metric: 'Cost Efficiency', unit: 'rating' }
    ];
    
    const count = Math.floor(this.random() * 2) + 1;
    return this.selectRandomMultiple(metrics, count).map(metric => ({
      ...metric,
      value: this.randomInRange(1, 10),
      date: this.generateRandomDate()
    }));
  }

  private generateCompetitorAnalysis(): string {
    const analyses = [
      'Leading position in premium segment',
      'Strong market presence',
      'Competitive pricing strategy',
      'Innovation leader in category'
    ];
    
    return this.selectRandom(analyses);
  }

  private generateChildIds(): string[] {
    const count = Math.floor(this.random() * 3) + 1;
    const ids = [];
    
    for (let i = 0; i < count; i++) {
      ids.push(`ing-${String(Math.floor(this.random() * 10000) + 1).padStart(6, '0')}`);
    }
    
    return ids;
  }

  private generateTags(name: string): string[] {
    const baseTags = name.toLowerCase().split(' ');
    const additionalTags = ['natural', 'premium', 'organic', 'sustainable', 'luxury'];
    const count = Math.floor(this.random() * 3) + 1;
    
    return [...baseTags, ...this.selectRandomMultiple(additionalTags, count)];
  }

  private generateNotes(name: string): string {
    const notes = [
      `Premium quality ${name.toLowerCase()} with excellent consistency`,
      `High-grade ${name.toLowerCase()} for professional use`,
      `Exceptional ${name.toLowerCase()} with unique character`,
      `Fine ${name.toLowerCase()} with consistent quality`
    ];
    
    return this.selectRandom(notes);
  }

  private generateStatus(): 'active' | 'inactive' | 'discontinued' | 'under_review' {
    const statuses = ['active', 'inactive', 'discontinued', 'under_review'];
    
    return this.selectRandom(statuses);
  }

  private generateSeasonalAvailability(): string[] {
    const seasons = ['spring', 'summer', 'autumn', 'winter'];
    const count = Math.floor(this.random() * 2) + 1;
    
    return this.selectRandomMultiple(seasons, count);
  }

  // Utility methods
  
  private selectRandom<T>(array: T[]): T {
    return array[Math.floor(this.random() * array.length)];
  }

  private selectRandomMultiple<T>(array: T[], count: number): T[] {
    const shuffled = [...array].sort(() => 0.5 - this.random());
    return shuffled.slice(0, count);
  }

  private randomInRange(min: number, max: number): number {
    return this.random() * (max - min) + min;
  }

  private generateRandomDate(): Date {
    const start = this.config.dateRange!.start.getTime();
    const end = this.config.dateRange!.end.getTime();
    const randomTime = start + this.random() * (end - start);
    
    return new Date(randomTime);
  }

  private selectRandomCategory(): string {
    const categories = sampleCategories.filter(cat => cat.level === 1);
    return this.selectRandom(categories).name;
  }

  private selectRandomSupplier(): SupplierInfo {
    return this.selectRandom(sampleSuppliers);
  }

  private createSeededRandom(seed: number): () => number {
    let currentSeed = seed;
    
    return () => {
      currentSeed = (currentSeed * 9301 + 49297) % 233280;
      return currentSeed / 233280;
    };
  }
}

// Export generator instance factory
export const createDataGenerator = (config?: DataGeneratorConfig): DataGenerator => {
  return new DataGenerator(config);
};

// Export default generator instance
export const dataGenerator = new DataGenerator();


