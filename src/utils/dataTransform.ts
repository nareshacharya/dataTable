/**
 * Data Transformation Utilities
 * 
 * This file contains data transformation utilities for converting between
 * different data formats, normalizing data structures, and handling data migrations.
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

export interface TransformOptions {
  includeMetadata?: boolean;
  includeTimestamps?: boolean;
  includeUserInfo?: boolean;
  includeCalculatedFields?: boolean;
  normalizeValues?: boolean;
  convertUnits?: boolean;
  targetUnit?: string;
  precision?: number;
}

export interface DataMapping {
  source: string;
  target: string;
  transform?: (value: any) => any;
  required?: boolean;
  defaultValue?: any;
}

export class DataTransformer {
  private options: TransformOptions;

  constructor(options: TransformOptions = {}) {
    this.options = {
      includeMetadata: true,
      includeTimestamps: true,
      includeUserInfo: true,
      includeCalculatedFields: false,
      normalizeValues: true,
      convertUnits: false,
      targetUnit: 'metric',
      precision: 2,
      ...options
    };
  }

  /**
   * Transform ingredient data to a different format
   */
  transformIngredient(ingredient: Ingredient, format: 'json' | 'csv' | 'xml' | 'yaml'): string {
    switch (format) {
      case 'json':
        return this.toJSON(ingredient);
      case 'csv':
        return this.toCSV(ingredient);
      case 'xml':
        return this.toXML(ingredient);
      case 'yaml':
        return this.toYAML(ingredient);
      default:
        throw new Error(`Unsupported format: ${format}`);
    }
  }

  /**
   * Transform ingredient data to JSON
   */
  toJSON(ingredient: Ingredient): string {
    const transformed = this.transformIngredientData(ingredient);
    return JSON.stringify(transformed, null, 2);
  }

  /**
   * Transform ingredient data to CSV
   */
  toCSV(ingredient: Ingredient): string {
    const transformed = this.transformIngredientData(ingredient);
    const headers = this.extractCSVHeaders(transformed);
    const values = this.extractCSVValues(transformed, headers);
    
    return [headers.join(','), ...values.map(row => row.join(','))].join('\n');
  }

  /**
   * Transform ingredient data to XML
   */
  toXML(ingredient: Ingredient): string {
    const transformed = this.transformIngredientData(ingredient);
    return this.objectToXML(transformed, 'ingredient');
  }

  /**
   * Transform ingredient data to YAML
   */
  toYAML(ingredient: Ingredient): string {
    const transformed = this.transformIngredientData(ingredient);
    return this.objectToYAML(transformed);
  }

  /**
   * Normalize ingredient data structure
   */
  normalizeIngredient(ingredient: Partial<Ingredient>): Ingredient {
    const normalized: Ingredient = {
      id: ingredient.id || this.generateId(),
      name: ingredient.name || '',
      description: ingredient.description || '',
      createdAt: ingredient.createdAt || new Date(),
      updatedAt: ingredient.updatedAt || new Date(),
      createdBy: ingredient.createdBy || 'system',
      updatedBy: ingredient.updatedBy || 'system',
      physical: this.normalizePhysicalProperties(ingredient.physical),
      chemical: this.normalizeChemicalProperties(ingredient.chemical),
      sensory: this.normalizeSensoryProperties(ingredient.sensory),
      commercial: this.normalizeCommercialProperties(ingredient.commercial),
      suppliers: this.normalizeSuppliers(ingredient.suppliers || []),
      usage: this.normalizeUsageProperties(ingredient.usage),
      regulatory: this.normalizeRegulatoryInfo(ingredient.regulatory),
      qualityControl: this.normalizeQualityControl(ingredient.qualityControl),
      environmental: this.normalizeEnvironmentalImpact(ingredient.environmental),
      research: this.normalizeResearchData(ingredient.research),
      analytics: this.normalizeAnalyticsData(ingredient.analytics),
      hierarchy: this.normalizeHierarchy(ingredient.hierarchy),
      tags: ingredient.tags || [],
      notes: ingredient.notes || '',
      status: ingredient.status || 'active',
      version: ingredient.version || '1.0',
      lastReviewed: ingredient.lastReviewed || new Date(),
      reviewedBy: ingredient.reviewedBy || 'system'
    };

    return normalized;
  }

  /**
   * Convert ingredient data between different units
   */
  convertUnits(ingredient: Ingredient, targetUnit: 'metric' | 'imperial'): Ingredient {
    const converted = { ...ingredient };

    if (targetUnit === 'imperial') {
      // Convert metric to imperial
      if (converted.physical.density) {
        converted.physical.density = this.convertDensity(converted.physical.density, 'metric', 'imperial');
      }
      
      if (converted.physical.meltingPoint) {
        converted.physical.meltingPoint = this.convertTemperature(converted.physical.meltingPoint, 'celsius', 'fahrenheit');
      }
      
      if (converted.physical.boilingPoint) {
        converted.physical.boilingPoint = this.convertTemperature(converted.physical.boilingPoint, 'celsius', 'fahrenheit');
      }
      
      if (converted.physical.flashPoint) {
        converted.physical.flashPoint = this.convertTemperature(converted.physical.flashPoint, 'celsius', 'fahrenheit');
      }
      
      if (converted.commercial.costPerKg) {
        converted.commercial.costPerKg = this.convertCost(converted.commercial.costPerKg, 'kg', 'lb');
      }
      
      if (converted.commercial.costPerLiter) {
        converted.commercial.costPerLiter = this.convertCost(converted.commercial.costPerLiter, 'liter', 'gallon');
      }
    } else {
      // Convert imperial to metric
      if (converted.physical.density) {
        converted.physical.density = this.convertDensity(converted.physical.density, 'imperial', 'metric');
      }
      
      if (converted.physical.meltingPoint) {
        converted.physical.meltingPoint = this.convertTemperature(converted.physical.meltingPoint, 'fahrenheit', 'celsius');
      }
      
      if (converted.physical.boilingPoint) {
        converted.physical.boilingPoint = this.convertTemperature(converted.physical.boilingPoint, 'fahrenheit', 'celsius');
      }
      
      if (converted.physical.flashPoint) {
        converted.physical.flashPoint = this.convertTemperature(converted.physical.flashPoint, 'fahrenheit', 'celsius');
      }
      
      if (converted.commercial.costPerKg) {
        converted.commercial.costPerKg = this.convertCost(converted.commercial.costPerKg, 'lb', 'kg');
      }
      
      if (converted.commercial.costPerLiter) {
        converted.commercial.costPerLiter = this.convertCost(converted.commercial.costPerLiter, 'gallon', 'liter');
      }
    }

    return converted;
  }

  /**
   * Flatten ingredient data structure
   */
  flattenIngredient(ingredient: Ingredient): Record<string, any> {
    const flattened: Record<string, any> = {};

    // Basic fields
    flattened.id = ingredient.id;
    flattened.name = ingredient.name;
    flattened.description = ingredient.description;
    flattened.status = ingredient.status;
    flattened.version = ingredient.version;

    // Physical properties
    if (ingredient.physical) {
      Object.entries(ingredient.physical).forEach(([key, value]) => {
        flattened[`physical_${key}`] = value;
      });
    }

    // Chemical properties
    if (ingredient.chemical) {
      Object.entries(ingredient.chemical).forEach(([key, value]) => {
        flattened[`chemical_${key}`] = value;
      });
    }

    // Sensory properties
    if (ingredient.sensory) {
      Object.entries(ingredient.sensory).forEach(([key, value]) => {
        flattened[`sensory_${key}`] = value;
      });
    }

    // Commercial properties
    if (ingredient.commercial) {
      Object.entries(ingredient.commercial).forEach(([key, value]) => {
        flattened[`commercial_${key}`] = value;
      });
    }

    // Suppliers (flatten first supplier)
    if (ingredient.suppliers && ingredient.suppliers.length > 0) {
      const supplier = ingredient.suppliers[0];
      Object.entries(supplier).forEach(([key, value]) => {
        flattened[`supplier_${key}`] = value;
      });
    }

    // Usage properties
    if (ingredient.usage) {
      Object.entries(ingredient.usage).forEach(([key, value]) => {
        flattened[`usage_${key}`] = value;
      });
    }

    // Regulatory info
    if (ingredient.regulatory) {
      Object.entries(ingredient.regulatory).forEach(([key, value]) => {
        flattened[`regulatory_${key}`] = value;
      });
    }

    // Quality control
    if (ingredient.qualityControl) {
      Object.entries(ingredient.qualityControl).forEach(([key, value]) => {
        flattened[`quality_${key}`] = value;
      });
    }

    // Environmental impact
    if (ingredient.environmental) {
      Object.entries(ingredient.environmental).forEach(([key, value]) => {
        flattened[`environmental_${key}`] = value;
      });
    }

    // Research data
    if (ingredient.research) {
      Object.entries(ingredient.research).forEach(([key, value]) => {
        flattened[`research_${key}`] = value;
      });
    }

    // Analytics data
    if (ingredient.analytics) {
      Object.entries(ingredient.analytics).forEach(([key, value]) => {
        flattened[`analytics_${key}`] = value;
      });
    }

    // Hierarchy
    if (ingredient.hierarchy) {
      Object.entries(ingredient.hierarchy).forEach(([key, value]) => {
        flattened[`hierarchy_${key}`] = value;
      });
    }

    return flattened;
  }

  /**
   * Unflatten ingredient data structure
   */
  unflattenIngredient(flattened: Record<string, any>): Ingredient {
    const ingredient: Partial<Ingredient> = {};

    // Basic fields
    ingredient.id = flattened.id;
    ingredient.name = flattened.name;
    ingredient.description = flattened.description;
    ingredient.status = flattened.status;
    ingredient.version = flattened.version;

    // Physical properties
    const physical: Partial<PhysicalProperties> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('physical_')) {
        const propKey = key.replace('physical_', '');
        physical[propKey as keyof PhysicalProperties] = value;
      }
    });
    ingredient.physical = physical as PhysicalProperties;

    // Chemical properties
    const chemical: Partial<ChemicalProperties> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('chemical_')) {
        const propKey = key.replace('chemical_', '');
        chemical[propKey as keyof ChemicalProperties] = value;
      }
    });
    ingredient.chemical = chemical as ChemicalProperties;

    // Sensory properties
    const sensory: Partial<SensoryProperties> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('sensory_')) {
        const propKey = key.replace('sensory_', '');
        sensory[propKey as keyof SensoryProperties] = value;
      }
    });
    ingredient.sensory = sensory as SensoryProperties;

    // Commercial properties
    const commercial: Partial<CommercialProperties> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('commercial_')) {
        const propKey = key.replace('commercial_', '');
        commercial[propKey as keyof CommercialProperties] = value;
      }
    });
    ingredient.commercial = commercial as CommercialProperties;

    // Supplier (first one)
    const supplier: Partial<SupplierInfo> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('supplier_')) {
        const propKey = key.replace('supplier_', '');
        supplier[propKey as keyof SupplierInfo] = value;
      }
    });
    ingredient.suppliers = [supplier as SupplierInfo];

    // Usage properties
    const usage: Partial<UsageProperties> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('usage_')) {
        const propKey = key.replace('usage_', '');
        usage[propKey as keyof UsageProperties] = value;
      }
    });
    ingredient.usage = usage as UsageProperties;

    // Regulatory info
    const regulatory: Partial<RegulatoryInfo> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('regulatory_')) {
        const propKey = key.replace('regulatory_', '');
        regulatory[propKey as keyof RegulatoryInfo] = value;
      }
    });
    ingredient.regulatory = regulatory as RegulatoryInfo;

    // Quality control
    const qualityControl: Partial<QualityControl> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('quality_')) {
        const propKey = key.replace('quality_', '');
        qualityControl[propKey as keyof QualityControl] = value;
      }
    });
    ingredient.qualityControl = qualityControl as QualityControl;

    // Environmental impact
    const environmental: Partial<EnvironmentalImpact> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('environmental_')) {
        const propKey = key.replace('environmental_', '');
        environmental[propKey as keyof EnvironmentalImpact] = value;
      }
    });
    ingredient.environmental = environmental as EnvironmentalImpact;

    // Research data
    const research: Partial<ResearchData> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('research_')) {
        const propKey = key.replace('research_', '');
        research[propKey as keyof ResearchData] = value;
      }
    });
    ingredient.research = research as ResearchData;

    // Analytics data
    const analytics: Partial<AnalyticsData> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('analytics_')) {
        const propKey = key.replace('analytics_', '');
        analytics[propKey as keyof AnalyticsData] = value;
      }
    });
    ingredient.analytics = analytics as AnalyticsData;

    // Hierarchy
    const hierarchy: Partial<IngredientHierarchy> = {};
    Object.entries(flattened).forEach(([key, value]) => {
      if (key.startsWith('hierarchy_')) {
        const propKey = key.replace('hierarchy_', '');
        hierarchy[propKey as keyof IngredientHierarchy] = value;
      }
    });
    ingredient.hierarchy = hierarchy as IngredientHierarchy;

    return this.normalizeIngredient(ingredient);
  }

  /**
   * Apply data mapping to transform data structure
   */
  applyMapping(data: any, mapping: DataMapping[]): any {
    const result: any = {};

    for (const map of mapping) {
      const value = this.getNestedValue(data, map.source);
      
      if (value !== undefined) {
        const transformedValue = map.transform ? map.transform(value) : value;
        this.setNestedValue(result, map.target, transformedValue);
      } else if (map.required) {
        throw new Error(`Required field ${map.source} not found in source data`);
      } else if (map.defaultValue !== undefined) {
        this.setNestedValue(result, map.target, map.defaultValue);
      }
    }

    return result;
  }

  /**
   * Migrate data from one version to another
   */
  migrateData(data: any, fromVersion: string, toVersion: string): any {
    // Implement data migration logic here
    // This would typically involve version-specific transformation rules
    
    if (fromVersion === toVersion) {
      return data;
    }

    // Example migration from v1.0 to v2.0
    if (fromVersion === '1.0' && toVersion === '2.0') {
      return this.migrateFromV1ToV2(data);
    }

    // Example migration from v2.0 to v3.0
    if (fromVersion === '2.0' && toVersion === '3.0') {
      return this.migrateFromV2ToV3(data);
    }

    throw new Error(`Migration from ${fromVersion} to ${toVersion} not supported`);
  }

  // Private methods

  private transformIngredientData(ingredient: Ingredient): any {
    const transformed: any = {};

    // Basic fields
    transformed.id = ingredient.id;
    transformed.name = ingredient.name;
    transformed.description = ingredient.description;
    transformed.status = ingredient.status;
    transformed.version = ingredient.version;

    // Include metadata if requested
    if (this.options.includeMetadata) {
      transformed.metadata = {
        createdAt: ingredient.createdAt,
        updatedAt: ingredient.updatedAt,
        createdBy: ingredient.createdBy,
        updatedBy: ingredient.updatedBy,
        lastReviewed: ingredient.lastReviewed,
        reviewedBy: ingredient.reviewedBy
      };
    }

    // Include timestamps if requested
    if (this.options.includeTimestamps) {
      transformed.timestamps = {
        createdAt: ingredient.createdAt,
        updatedAt: ingredient.updatedAt,
        lastReviewed: ingredient.lastReviewed
      };
    }

    // Include user info if requested
    if (this.options.includeUserInfo) {
      transformed.userInfo = {
        createdBy: ingredient.createdBy,
        updatedBy: ingredient.updatedBy,
        reviewedBy: ingredient.reviewedBy
      };
    }

    // Include calculated fields if requested
    if (this.options.includeCalculatedFields) {
      transformed.calculatedFields = {
        totalSuppliers: ingredient.suppliers?.length || 0,
        hasRegulatoryInfo: !!ingredient.regulatory,
        hasQualityControl: !!ingredient.qualityControl,
        hasEnvironmentalInfo: !!ingredient.environmental,
        hasResearchData: !!ingredient.research,
        hasAnalyticsData: !!ingredient.analytics
      };
    }

    // Include all other properties
    transformed.physical = ingredient.physical;
    transformed.chemical = ingredient.chemical;
    transformed.sensory = ingredient.sensory;
    transformed.commercial = ingredient.commercial;
    transformed.suppliers = ingredient.suppliers;
    transformed.usage = ingredient.usage;
    transformed.regulatory = ingredient.regulatory;
    transformed.qualityControl = ingredient.qualityControl;
    transformed.environmental = ingredient.environmental;
    transformed.research = ingredient.research;
    transformed.analytics = ingredient.analytics;
    transformed.hierarchy = ingredient.hierarchy;
    transformed.tags = ingredient.tags;
    transformed.notes = ingredient.notes;

    return transformed;
  }

  private extractCSVHeaders(data: any): string[] {
    const headers: string[] = [];
    
    const extractHeaders = (obj: any, prefix: string = '') => {
      for (const [key, value] of Object.entries(obj)) {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        
        if (value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date)) {
          extractHeaders(value, fullKey);
        } else {
          headers.push(fullKey);
        }
      }
    };

    extractHeaders(data);
    return headers;
  }

  private extractCSVValues(data: any, headers: string[]): any[][] {
    const values: any[] = [];
    
    for (const header of headers) {
      const value = this.getNestedValue(data, header);
      values.push(this.formatCSVValue(value));
    }

    return [values];
  }

  private formatCSVValue(value: any): string {
    if (value === null || value === undefined) {
      return '';
    }
    
    if (typeof value === 'string' && value.includes(',')) {
      return `"${value}"`;
    }
    
    if (Array.isArray(value)) {
      return `"${value.join('; ')}"`;
    }
    
    if (value instanceof Date) {
      return value.toISOString();
    }
    
    return String(value);
  }

  private objectToXML(obj: any, rootName: string): string {
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<${rootName}>\n`;
    
    const buildXML = (data: any, indent: string = '  '): string => {
      let result = '';
      
      for (const [key, value] of Object.entries(data)) {
        if (value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date)) {
          result += `${indent}<${key}>\n${buildXML(value, indent + '  ')}${indent}</${key}>\n`;
        } else if (Array.isArray(value)) {
          for (const item of value) {
            result += `${indent}<${key}>\n${buildXML(item, indent + '  ')}${indent}</${key}>\n`;
          }
        } else {
          const xmlValue = this.escapeXML(String(value));
          result += `${indent}<${key}>${xmlValue}</${key}>\n`;
        }
      }
      
      return result;
    };
    
    xml += buildXML(obj);
    xml += `</${rootName}>`;
    
    return xml;
  }

  private objectToYAML(obj: any): string {
    const buildYAML = (data: any, indent: number = 0): string => {
      let result = '';
      const spaces = '  '.repeat(indent);
      
      for (const [key, value] of Object.entries(data)) {
        if (value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date)) {
          result += `${spaces}${key}:\n${buildYAML(value, indent + 1)}`;
        } else if (Array.isArray(value)) {
          result += `${spaces}${key}:\n`;
          for (const item of value) {
            if (typeof item === 'object' && item !== null) {
              result += `${spaces}  -\n${buildYAML(item, indent + 2)}`;
            } else {
              result += `${spaces}  - ${this.escapeYAML(String(item))}\n`;
            }
          }
        } else {
          result += `${spaces}${key}: ${this.escapeYAML(String(value))}\n`;
        }
      }
      
      return result;
    };
    
    return buildYAML(obj);
  }

  private normalizePhysicalProperties(physical?: Partial<PhysicalProperties>): PhysicalProperties {
    return {
      molecularWeight: physical?.molecularWeight || undefined,
      molecularFormula: physical?.molecularFormula || undefined,
      casNumber: physical?.casNumber || undefined,
      einECSNumber: physical?.einECSNumber || undefined,
      density: physical?.density || undefined,
      meltingPoint: physical?.meltingPoint || undefined,
      boilingPoint: physical?.boilingPoint || undefined,
      flashPoint: physical?.flashPoint || undefined,
      solubilityInWater: physical?.solubilityInWater || undefined,
      solubilityInAlcohol: physical?.solubilityInAlcohol || undefined,
      solubilityInOil: physical?.solubilityInOil || undefined,
      appearance: physical?.appearance || undefined,
      color: physical?.color || undefined,
      odor: physical?.odor || undefined,
      taste: physical?.taste || undefined,
      stability: physical?.stability || undefined,
      lightSensitivity: physical?.lightSensitivity || undefined,
      heatSensitivity: physical?.heatSensitivity || undefined,
      oxidationSensitivity: physical?.oxidationSensitivity || undefined
    };
  }

  private normalizeChemicalProperties(chemical?: Partial<ChemicalProperties>): ChemicalProperties {
    return {
      functionalGroups: chemical?.functionalGroups || undefined,
      chemicalClass: chemical?.chemicalClass || undefined,
      chemicalFamily: chemical?.chemicalFamily || undefined,
      reactivity: chemical?.reactivity || undefined,
      phValue: chemical?.phValue || undefined,
      acidBase: chemical?.acidBase || undefined,
      flammability: chemical?.flammability || undefined,
      toxicity: chemical?.toxicity || undefined,
      allergenicity: chemical?.allergenicity || undefined,
      ifraRestrictions: chemical?.ifraRestrictions || undefined,
      reachCompliant: chemical?.reachCompliant || undefined,
      fdaApproved: chemical?.fdaApproved || undefined,
      cosmeticGrade: chemical?.cosmeticGrade || undefined,
      foodGrade: chemical?.foodGrade || undefined
    };
  }

  private normalizeSensoryProperties(sensory?: Partial<SensoryProperties>): SensoryProperties {
    return {
      topNote: sensory?.topNote || undefined,
      middleNote: sensory?.middleNote || undefined,
      baseNote: sensory?.baseNote || undefined,
      olfactoryFamily: sensory?.olfactoryFamily || undefined,
      intensity: sensory?.intensity || undefined,
      fragranceProfile: sensory?.fragranceProfile || undefined,
      fragranceDescription: sensory?.fragranceDescription || undefined,
      fragranceStrength: sensory?.fragranceStrength || undefined,
      tasteProfile: sensory?.tasteProfile || undefined,
      tasteIntensity: sensory?.tasteIntensity || undefined,
      aftertaste: sensory?.aftertaste || undefined,
      texture: sensory?.texture || undefined,
      viscosity: sensory?.viscosity || undefined
    };
  }

  private normalizeCommercialProperties(commercial?: Partial<CommercialProperties>): CommercialProperties {
    return {
      costPerKg: commercial?.costPerKg || undefined,
      costPerLiter: commercial?.costPerLiter || undefined,
      currency: commercial?.currency || undefined,
      priceDate: commercial?.priceDate || undefined,
      availability: commercial?.availability || undefined,
      leadTime: commercial?.leadTime || undefined,
      minimumOrderQuantity: commercial?.minimumOrderQuantity || undefined,
      qualityGrade: commercial?.qualityGrade || undefined,
      purity: commercial?.purity || undefined,
      batchVariability: commercial?.batchVariability || undefined,
      marketDemand: commercial?.marketDemand || undefined,
      marketTrend: commercial?.marketTrend || undefined,
      seasonalAvailability: commercial?.seasonalAvailability || undefined
    };
  }

  private normalizeSuppliers(suppliers: SupplierInfo[]): SupplierInfo[] {
    return suppliers.map(supplier => ({
      supplierId: supplier.supplierId || '',
      supplierName: supplier.supplierName || '',
      supplierCode: supplier.supplierCode || undefined,
      contactPerson: supplier.contactPerson || undefined,
      email: supplier.email || undefined,
      phone: supplier.phone || undefined,
      website: supplier.website || undefined,
      country: supplier.country || undefined,
      region: supplier.region || undefined,
      city: supplier.city || undefined,
      businessType: supplier.businessType || undefined,
      certifications: supplier.certifications || undefined,
      qualityRating: supplier.qualityRating || undefined,
      preferredSupplier: supplier.preferredSupplier || false,
      contractTerms: supplier.contractTerms || undefined,
      paymentTerms: supplier.paymentTerms || undefined,
      deliveryTerms: supplier.deliveryTerms || undefined
    }));
  }

  private normalizeUsageProperties(usage?: Partial<UsageProperties>): UsageProperties {
    return {
      applications: usage?.applications || undefined,
      productTypes: usage?.productTypes || undefined,
      concentrationRange: usage?.concentrationRange || undefined,
      compatibleWith: usage?.compatibleWith || undefined,
      incompatibleWith: usage?.incompatibleWith || undefined,
      synergies: usage?.synergies || undefined,
      longevity: usage?.longevity || undefined,
      diffusion: usage?.diffusion || undefined,
      tenacity: usage?.tenacity || undefined,
      recommendedPh: usage?.recommendedPh || undefined,
      recommendedTemperature: usage?.recommendedTemperature || undefined,
      storageConditions: usage?.storageConditions || undefined
    };
  }

  private normalizeRegulatoryInfo(regulatory?: Partial<RegulatoryInfo>): RegulatoryInfo {
    return {
      sdsAvailable: regulatory?.sdsAvailable || undefined,
      sdsDate: regulatory?.sdsDate || undefined,
      hazardSymbols: regulatory?.hazardSymbols || undefined,
      precautionaryStatements: regulatory?.precautionaryStatements || undefined,
      ifraCategory: regulatory?.ifraCategory || undefined,
      ifraRestriction: regulatory?.ifraRestriction || undefined,
      reachStatus: regulatory?.reachStatus || undefined,
      cosingStatus: regulatory?.cosingStatus || undefined,
      usageRestrictions: regulatory?.usageRestrictions || undefined,
      concentrationLimits: regulatory?.concentrationLimits || undefined,
      certificates: regulatory?.certificates || undefined,
      testReports: regulatory?.testReports || undefined,
      complianceNotes: regulatory?.complianceNotes || undefined
    };
  }

  private normalizeQualityControl(qualityControl?: Partial<QualityControl>): QualityControl {
    return {
      testMethods: qualityControl?.testMethods || undefined,
      testFrequency: qualityControl?.testFrequency || undefined,
      lastTestDate: qualityControl?.lastTestDate || undefined,
      testResults: qualityControl?.testResults || undefined,
      specifications: qualityControl?.specifications || undefined,
      batchNumber: qualityControl?.batchNumber || undefined,
      batchDate: qualityControl?.batchDate || undefined,
      expiryDate: qualityControl?.expiryDate || undefined,
      lotNumber: qualityControl?.lotNumber || undefined,
      qualityIssues: qualityControl?.qualityIssues || undefined
    };
  }

  private normalizeEnvironmentalImpact(environmental?: Partial<EnvironmentalImpact>): EnvironmentalImpact {
    return {
      renewableSource: environmental?.renewableSource || undefined,
      biodegradable: environmental?.biodegradable || undefined,
      ecoFriendly: environmental?.ecoFriendly || undefined,
      carbonFootprint: environmental?.carbonFootprint || undefined,
      sourcingMethod: environmental?.sourcingMethod || undefined,
      originCountry: environmental?.originCountry || undefined,
      cultivationMethod: environmental?.cultivationMethod || undefined,
      harvestSeason: environmental?.harvestSeason || undefined,
      environmentalConcerns: environmental?.environmentalConcerns || undefined,
      sustainabilityRating: environmental?.sustainabilityRating || undefined,
      ethicalSourcing: environmental?.ethicalSourcing || undefined,
      lifeCycleAssessment: environmental?.lifeCycleAssessment || undefined,
      disposalMethod: environmental?.disposalMethod || undefined,
      recyclingPotential: environmental?.recyclingPotential || undefined
    };
  }

  private normalizeResearchData(research?: Partial<ResearchData>): ResearchData {
    return {
      researchNotes: research?.researchNotes || undefined,
      developmentHistory: research?.developmentHistory || undefined,
      patentStatus: research?.patentStatus || undefined,
      patentNumber: research?.patentNumber || undefined,
      innovationLevel: research?.innovationLevel || undefined,
      technologyUsed: research?.technologyUsed || undefined,
      processingMethod: research?.processingMethod || undefined,
      developmentPotential: research?.developmentPotential || undefined,
      researchPriorities: research?.researchPriorities || undefined,
      collaborationOpportunities: research?.collaborationOpportunities || undefined
    };
  }

  private normalizeAnalyticsData(analytics?: Partial<AnalyticsData>): AnalyticsData {
    return {
      usageCount: analytics?.usageCount || undefined,
      popularityScore: analytics?.popularityScore || undefined,
      userRatings: analytics?.userRatings || undefined,
      performanceMetrics: analytics?.performanceMetrics || undefined,
      usageTrend: analytics?.usageTrend || undefined,
      marketShare: analytics?.marketShare || undefined,
      competitorAnalysis: analytics?.competitorAnalysis || undefined
    };
  }

  private normalizeHierarchy(hierarchy?: Partial<IngredientHierarchy>): IngredientHierarchy {
    return {
      parentId: hierarchy?.parentId || undefined,
      childIds: hierarchy?.childIds || undefined,
      category: hierarchy?.category || undefined,
      subcategory: hierarchy?.subcategory || undefined,
      classification: hierarchy?.classification || undefined,
      hierarchyLevel: hierarchy?.hierarchyLevel || undefined,
      isLeaf: hierarchy?.isLeaf || undefined
    };
  }

  private convertDensity(value: number, from: string, to: string): number {
    // Convert density between metric (g/cm³) and imperial (lb/ft³)
    if (from === 'metric' && to === 'imperial') {
      return value * 62.42796; // g/cm³ to lb/ft³
    } else if (from === 'imperial' && to === 'metric') {
      return value / 62.42796; // lb/ft³ to g/cm³
    }
    return value;
  }

  private convertTemperature(value: number, from: string, to: string): number {
    // Convert temperature between Celsius and Fahrenheit
    if (from === 'celsius' && to === 'fahrenheit') {
      return (value * 9/5) + 32;
    } else if (from === 'fahrenheit' && to === 'celsius') {
      return (value - 32) * 5/9;
    }
    return value;
  }

  private convertCost(value: number, from: string, to: string): number {
    // Convert cost between different units
    if (from === 'kg' && to === 'lb') {
      return value * 2.20462; // kg to lb
    } else if (from === 'lb' && to === 'kg') {
      return value / 2.20462; // lb to kg
    } else if (from === 'liter' && to === 'gallon') {
      return value * 0.264172; // liter to gallon
    } else if (from === 'gallon' && to === 'liter') {
      return value / 0.264172; // gallon to liter
    }
    return value;
  }

  private migrateFromV1ToV2(data: any): any {
    // Example migration logic
    const migrated = { ...data };
    
    // Add new fields with default values
    migrated.version = '2.0';
    migrated.analytics = {
      usageCount: 0,
      popularityScore: 5,
      userRatings: [],
      performanceMetrics: [],
      usageTrend: 'stable',
      marketShare: 0,
      competitorAnalysis: ''
    };
    
    return migrated;
  }

  private migrateFromV2ToV3(data: any): any {
    // Example migration logic
    const migrated = { ...data };
    
    // Update version
    migrated.version = '3.0';
    
    // Add new fields
    migrated.environmental = {
      renewableSource: false,
      biodegradable: false,
      ecoFriendly: false,
      carbonFootprint: 0,
      sourcingMethod: 'unknown',
      originCountry: '',
      cultivationMethod: '',
      harvestSeason: [],
      environmentalConcerns: [],
      sustainabilityRating: 1,
      ethicalSourcing: false,
      lifeCycleAssessment: '',
      disposalMethod: '',
      recyclingPotential: 'low'
    };
    
    return migrated;
  }

  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => {
      return current && current[key] !== undefined ? current[key] : undefined;
    }, obj);
  }

  private setNestedValue(obj: any, path: string, value: any): void {
    const keys = path.split('.');
    const lastKey = keys.pop()!;
    
    const target = keys.reduce((current, key) => {
      if (!current[key]) {
        current[key] = {};
      }
      return current[key];
    }, obj);
    
    target[lastKey] = value;
  }

  private escapeXML(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  private escapeYAML(str: string): string {
    if (str.includes('\n') || str.includes('"') || str.includes("'")) {
      return `"${str.replace(/"/g, '\\"')}"`;
    }
    return str;
  }

  private generateId(): string {
    return `ing-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

// Export transformer instance factory
export const createDataTransformer = (options?: TransformOptions): DataTransformer => {
  return new DataTransformer(options);
};

// Export default transformer instance
export const dataTransformer = new DataTransformer();


