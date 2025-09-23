/**
 * Data Validation Utilities
 * 
 * This file contains comprehensive data validation utilities that validate
 * ingredient data, API responses, user inputs, and data integrity across the application.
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
import { VALIDATION_CONSTANTS } from '../constants';

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

export interface ValidationError {
  field: string;
  code: string;
  message: string;
  value?: any;
  constraint?: string;
}

export interface ValidationWarning {
  field: string;
  code: string;
  message: string;
  value?: any;
  suggestion?: string;
}

export interface ValidationRule {
  field: string;
  required?: boolean;
  type?: 'string' | 'number' | 'boolean' | 'array' | 'object' | 'date';
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: RegExp;
  enum?: any[];
  custom?: (value: any) => ValidationResult;
}

export class DataValidator {
  private rules: Map<string, ValidationRule[]> = new Map();

  constructor() {
    this.setupDefaultRules();
  }

  /**
   * Validate ingredient data
   */
  validateIngredient(ingredient: Partial<Ingredient>): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    // Validate basic fields
    this.validateBasicFields(ingredient, errors, warnings);

    // Validate physical properties
    if (ingredient.physical) {
      this.validatePhysicalProperties(ingredient.physical, errors, warnings);
    }

    // Validate chemical properties
    if (ingredient.chemical) {
      this.validateChemicalProperties(ingredient.chemical, errors, warnings);
    }

    // Validate sensory properties
    if (ingredient.sensory) {
      this.validateSensoryProperties(ingredient.sensory, errors, warnings);
    }

    // Validate commercial properties
    if (ingredient.commercial) {
      this.validateCommercialProperties(ingredient.commercial, errors, warnings);
    }

    // Validate suppliers
    if (ingredient.suppliers) {
      this.validateSuppliers(ingredient.suppliers, errors, warnings);
    }

    // Validate usage properties
    if (ingredient.usage) {
      this.validateUsageProperties(ingredient.usage, errors, warnings);
    }

    // Validate regulatory info
    if (ingredient.regulatory) {
      this.validateRegulatoryInfo(ingredient.regulatory, errors, warnings);
    }

    // Validate quality control
    if (ingredient.qualityControl) {
      this.validateQualityControl(ingredient.qualityControl, errors, warnings);
    }

    // Validate environmental impact
    if (ingredient.environmental) {
      this.validateEnvironmentalImpact(ingredient.environmental, errors, warnings);
    }

    // Validate research data
    if (ingredient.research) {
      this.validateResearchData(ingredient.research, errors, warnings);
    }

    // Validate analytics data
    if (ingredient.analytics) {
      this.validateAnalyticsData(ingredient.analytics, errors, warnings);
    }

    // Validate hierarchy
    if (ingredient.hierarchy) {
      this.validateHierarchy(ingredient.hierarchy, errors, warnings);
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate API response
   */
  validateApiResponse(response: any): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    // Check if response is an object
    if (typeof response !== 'object' || response === null) {
      errors.push({
        field: 'response',
        code: 'INVALID_TYPE',
        message: 'Response must be an object',
        value: response
      });
      return { isValid: false, errors, warnings };
    }

    // Check required fields
    if (!response.success && response.success !== false) {
      errors.push({
        field: 'success',
        code: 'MISSING_FIELD',
        message: 'Response must have a success field',
        value: response.success
      });
    }

    if (!response.status) {
      errors.push({
        field: 'status',
        code: 'MISSING_FIELD',
        message: 'Response must have a status field',
        value: response.status
      });
    }

    if (!response.timestamp) {
      errors.push({
        field: 'timestamp',
        code: 'MISSING_FIELD',
        message: 'Response must have a timestamp field',
        value: response.timestamp
      });
    }

    // Validate timestamp format
    if (response.timestamp && !this.isValidDate(response.timestamp)) {
      errors.push({
        field: 'timestamp',
        code: 'INVALID_DATE',
        message: 'Timestamp must be a valid date',
        value: response.timestamp
      });
    }

    // Validate status values
    if (response.status && !['success', 'error', 'warning', 'info'].includes(response.status)) {
      errors.push({
        field: 'status',
        code: 'INVALID_VALUE',
        message: 'Status must be one of: success, error, warning, info',
        value: response.status
      });
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate user input
   */
  validateUserInput(input: any, rules: ValidationRule[]): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    for (const rule of rules) {
      const value = this.getNestedValue(input, rule.field);
      const result = this.validateField(value, rule);
      
      errors.push(...result.errors);
      warnings.push(...result.warnings);
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate email address
   */
  validateEmail(email: string): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    if (!email) {
      errors.push({
        field: 'email',
        code: 'REQUIRED',
        message: 'Email is required',
        value: email
      });
      return { isValid: false, errors, warnings };
    }

    if (!VALIDATION_CONSTANTS.EMAIL_PATTERN.test(email)) {
      errors.push({
        field: 'email',
        code: 'INVALID_FORMAT',
        message: 'Email format is invalid',
        value: email,
        constraint: 'Valid email format'
      });
    }

    if (email.length > VALIDATION_CONSTANTS.NAME_MAX_LENGTH) {
      errors.push({
        field: 'email',
        code: 'TOO_LONG',
        message: 'Email is too long',
        value: email,
        constraint: `Maximum ${VALIDATION_CONSTANTS.NAME_MAX_LENGTH} characters`
      });
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate phone number
   */
  validatePhone(phone: string): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    if (!phone) {
      errors.push({
        field: 'phone',
        code: 'REQUIRED',
        message: 'Phone number is required',
        value: phone
      });
      return { isValid: false, errors, warnings };
    }

    if (!VALIDATION_CONSTANTS.PHONE_PATTERN.test(phone)) {
      errors.push({
        field: 'phone',
        code: 'INVALID_FORMAT',
        message: 'Phone number format is invalid',
        value: phone,
        constraint: 'Valid phone number format'
      });
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate URL
   */
  validateUrl(url: string): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    if (!url) {
      errors.push({
        field: 'url',
        code: 'REQUIRED',
        message: 'URL is required',
        value: url
      });
      return { isValid: false, errors, warnings };
    }

    if (!VALIDATION_CONSTANTS.URL_PATTERN.test(url)) {
      errors.push({
        field: 'url',
        code: 'INVALID_FORMAT',
        message: 'URL format is invalid',
        value: url,
        constraint: 'Valid URL format'
      });
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate password
   */
  validatePassword(password: string): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    if (!password) {
      errors.push({
        field: 'password',
        code: 'REQUIRED',
        message: 'Password is required',
        value: password
      });
      return { isValid: false, errors, warnings };
    }

    if (password.length < VALIDATION_CONSTANTS.PASSWORD_MIN_LENGTH) {
      errors.push({
        field: 'password',
        code: 'TOO_SHORT',
        message: 'Password is too short',
        value: password,
        constraint: `Minimum ${VALIDATION_CONSTANTS.PASSWORD_MIN_LENGTH} characters`
      });
    }

    if (password.length > VALIDATION_CONSTANTS.PASSWORD_MAX_LENGTH) {
      errors.push({
        field: 'password',
        code: 'TOO_LONG',
        message: 'Password is too long',
        value: password,
        constraint: `Maximum ${VALIDATION_CONSTANTS.PASSWORD_MAX_LENGTH} characters`
      });
    }

    // Check for at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
      warnings.push({
        field: 'password',
        code: 'WEAK_PASSWORD',
        message: 'Password should contain at least one uppercase letter',
        value: password,
        suggestion: 'Add uppercase letters for better security'
      });
    }

    // Check for at least one lowercase letter
    if (!/[a-z]/.test(password)) {
      warnings.push({
        field: 'password',
        code: 'WEAK_PASSWORD',
        message: 'Password should contain at least one lowercase letter',
        value: password,
        suggestion: 'Add lowercase letters for better security'
      });
    }

    // Check for at least one number
    if (!/\d/.test(password)) {
      warnings.push({
        field: 'password',
        code: 'WEAK_PASSWORD',
        message: 'Password should contain at least one number',
        value: password,
        suggestion: 'Add numbers for better security'
      });
    }

    // Check for at least one special character
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      warnings.push({
        field: 'password',
        code: 'WEAK_PASSWORD',
        message: 'Password should contain at least one special character',
        value: password,
        suggestion: 'Add special characters for better security'
      });
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate data integrity
   */
  validateDataIntegrity(data: any[]): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    if (!Array.isArray(data)) {
      errors.push({
        field: 'data',
        code: 'INVALID_TYPE',
        message: 'Data must be an array',
        value: data
      });
      return { isValid: false, errors, warnings };
    }

    // Check for duplicate IDs
    const ids = new Set();
    const duplicates: string[] = [];

    for (const item of data) {
      if (item.id) {
        if (ids.has(item.id)) {
          duplicates.push(item.id);
        } else {
          ids.add(item.id);
        }
      }
    }

    if (duplicates.length > 0) {
      errors.push({
        field: 'data',
        code: 'DUPLICATE_IDS',
        message: `Duplicate IDs found: ${duplicates.join(', ')}`,
        value: duplicates
      });
    }

    // Check for missing required fields
    const requiredFields = ['id', 'name', 'createdAt', 'updatedAt'];
    const missingFields: string[] = [];

    for (const item of data) {
      for (const field of requiredFields) {
        if (!item[field]) {
          missingFields.push(`${item.id || 'unknown'}.${field}`);
        }
      }
    }

    if (missingFields.length > 0) {
      errors.push({
        field: 'data',
        code: 'MISSING_REQUIRED_FIELDS',
        message: `Missing required fields: ${missingFields.join(', ')}`,
        value: missingFields
      });
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  // Private methods

  private validateBasicFields(ingredient: Partial<Ingredient>, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate ID
    if (!ingredient.id) {
      errors.push({
        field: 'id',
        code: 'REQUIRED',
        message: 'Ingredient ID is required',
        value: ingredient.id
      });
    } else if (typeof ingredient.id !== 'string') {
      errors.push({
        field: 'id',
        code: 'INVALID_TYPE',
        message: 'Ingredient ID must be a string',
        value: ingredient.id
      });
    }

    // Validate name
    if (!ingredient.name) {
      errors.push({
        field: 'name',
        code: 'REQUIRED',
        message: 'Ingredient name is required',
        value: ingredient.name
      });
    } else if (typeof ingredient.name !== 'string') {
      errors.push({
        field: 'name',
        code: 'INVALID_TYPE',
        message: 'Ingredient name must be a string',
        value: ingredient.name
      });
    } else if (ingredient.name.length > VALIDATION_CONSTANTS.NAME_MAX_LENGTH) {
      errors.push({
        field: 'name',
        code: 'TOO_LONG',
        message: 'Ingredient name is too long',
        value: ingredient.name,
        constraint: `Maximum ${VALIDATION_CONSTANTS.NAME_MAX_LENGTH} characters`
      });
    }

    // Validate description
    if (ingredient.description && ingredient.description.length > VALIDATION_CONSTANTS.DESCRIPTION_MAX_LENGTH) {
      errors.push({
        field: 'description',
        code: 'TOO_LONG',
        message: 'Description is too long',
        value: ingredient.description,
        constraint: `Maximum ${VALIDATION_CONSTANTS.DESCRIPTION_MAX_LENGTH} characters`
      });
    }

    // Validate dates
    if (ingredient.createdAt && !this.isValidDate(ingredient.createdAt)) {
      errors.push({
        field: 'createdAt',
        code: 'INVALID_DATE',
        message: 'Created date must be a valid date',
        value: ingredient.createdAt
      });
    }

    if (ingredient.updatedAt && !this.isValidDate(ingredient.updatedAt)) {
      errors.push({
        field: 'updatedAt',
        code: 'INVALID_DATE',
        message: 'Updated date must be a valid date',
        value: ingredient.updatedAt
      });
    }
  }

  private validatePhysicalProperties(physical: PhysicalProperties, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate molecular weight
    if (physical.molecularWeight !== undefined) {
      if (typeof physical.molecularWeight !== 'number' || physical.molecularWeight <= 0) {
        errors.push({
          field: 'physical.molecularWeight',
          code: 'INVALID_VALUE',
          message: 'Molecular weight must be a positive number',
          value: physical.molecularWeight
        });
      }
    }

    // Validate density
    if (physical.density !== undefined) {
      if (typeof physical.density !== 'number' || physical.density <= 0) {
        errors.push({
          field: 'physical.density',
          code: 'INVALID_VALUE',
          message: 'Density must be a positive number',
          value: physical.density
        });
      }
    }

    // Validate temperature values
    if (physical.meltingPoint !== undefined) {
      if (typeof physical.meltingPoint !== 'number') {
        errors.push({
          field: 'physical.meltingPoint',
          code: 'INVALID_TYPE',
          message: 'Melting point must be a number',
          value: physical.meltingPoint
        });
      }
    }

    if (physical.boilingPoint !== undefined) {
      if (typeof physical.boilingPoint !== 'number') {
        errors.push({
          field: 'physical.boilingPoint',
          code: 'INVALID_TYPE',
          message: 'Boiling point must be a number',
          value: physical.boilingPoint
        });
      }
    }

    if (physical.flashPoint !== undefined) {
      if (typeof physical.flashPoint !== 'number') {
        errors.push({
          field: 'physical.flashPoint',
          code: 'INVALID_TYPE',
          message: 'Flash point must be a number',
          value: physical.flashPoint
        });
      }
    }
  }

  private validateChemicalProperties(chemical: ChemicalProperties, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate pH value
    if (chemical.phValue !== undefined) {
      if (typeof chemical.phValue !== 'number' || chemical.phValue < 0 || chemical.phValue > 14) {
        errors.push({
          field: 'chemical.phValue',
          code: 'INVALID_VALUE',
          message: 'pH value must be a number between 0 and 14',
          value: chemical.phValue
        });
      }
    }

    // Validate functional groups
    if (chemical.functionalGroups && !Array.isArray(chemical.functionalGroups)) {
      errors.push({
        field: 'chemical.functionalGroups',
        code: 'INVALID_TYPE',
        message: 'Functional groups must be an array',
        value: chemical.functionalGroups
      });
    }
  }

  private validateSensoryProperties(sensory: SensoryProperties, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate fragrance strength
    if (sensory.fragranceStrength !== undefined) {
      if (typeof sensory.fragranceStrength !== 'number' || sensory.fragranceStrength < 1 || sensory.fragranceStrength > 10) {
        errors.push({
          field: 'sensory.fragranceStrength',
          code: 'INVALID_VALUE',
          message: 'Fragrance strength must be a number between 1 and 10',
          value: sensory.fragranceStrength
        });
      }
    }

    // Validate fragrance profile
    if (sensory.fragranceProfile && !Array.isArray(sensory.fragranceProfile)) {
      errors.push({
        field: 'sensory.fragranceProfile',
        code: 'INVALID_TYPE',
        message: 'Fragrance profile must be an array',
        value: sensory.fragranceProfile
      });
    }
  }

  private validateCommercialProperties(commercial: CommercialProperties, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate cost values
    if (commercial.costPerKg !== undefined) {
      if (typeof commercial.costPerKg !== 'number' || commercial.costPerKg < 0) {
        errors.push({
          field: 'commercial.costPerKg',
          code: 'INVALID_VALUE',
          message: 'Cost per kg must be a non-negative number',
          value: commercial.costPerKg
        });
      }
    }

    if (commercial.costPerLiter !== undefined) {
      if (typeof commercial.costPerLiter !== 'number' || commercial.costPerLiter < 0) {
        errors.push({
          field: 'commercial.costPerLiter',
          code: 'INVALID_VALUE',
          message: 'Cost per liter must be a non-negative number',
          value: commercial.costPerLiter
        });
      }
    }

    // Validate purity
    if (commercial.purity !== undefined) {
      if (typeof commercial.purity !== 'number' || commercial.purity < 0 || commercial.purity > 100) {
        errors.push({
          field: 'commercial.purity',
          code: 'INVALID_VALUE',
          message: 'Purity must be a number between 0 and 100',
          value: commercial.purity
        });
      }
    }

    // Validate lead time
    if (commercial.leadTime !== undefined) {
      if (typeof commercial.leadTime !== 'number' || commercial.leadTime < 0) {
        errors.push({
          field: 'commercial.leadTime',
          code: 'INVALID_VALUE',
          message: 'Lead time must be a non-negative number',
          value: commercial.leadTime
        });
      }
    }
  }

  private validateSuppliers(suppliers: SupplierInfo[], errors: ValidationError[], warnings: ValidationWarning[]): void {
    if (!Array.isArray(suppliers)) {
      errors.push({
        field: 'suppliers',
        code: 'INVALID_TYPE',
        message: 'Suppliers must be an array',
        value: suppliers
      });
      return;
    }

    for (let i = 0; i < suppliers.length; i++) {
      const supplier = suppliers[i];
      const prefix = `suppliers[${i}]`;

      // Validate supplier ID
      if (!supplier.supplierId) {
        errors.push({
          field: `${prefix}.supplierId`,
          code: 'REQUIRED',
          message: 'Supplier ID is required',
          value: supplier.supplierId
        });
      }

      // Validate supplier name
      if (!supplier.supplierName) {
        errors.push({
          field: `${prefix}.supplierName`,
          code: 'REQUIRED',
          message: 'Supplier name is required',
          value: supplier.supplierName
        });
      }

      // Validate email if provided
      if (supplier.email && !VALIDATION_CONSTANTS.EMAIL_PATTERN.test(supplier.email)) {
        errors.push({
          field: `${prefix}.email`,
          code: 'INVALID_FORMAT',
          message: 'Supplier email format is invalid',
          value: supplier.email,
          constraint: 'Valid email format'
        });
      }

      // Validate phone if provided
      if (supplier.phone && !VALIDATION_CONSTANTS.PHONE_PATTERN.test(supplier.phone)) {
        errors.push({
          field: `${prefix}.phone`,
          code: 'INVALID_FORMAT',
          message: 'Supplier phone format is invalid',
          value: supplier.phone,
          constraint: 'Valid phone format'
        });
      }

      // Validate website if provided
      if (supplier.website && !VALIDATION_CONSTANTS.URL_PATTERN.test(supplier.website)) {
        errors.push({
          field: `${prefix}.website`,
          code: 'INVALID_FORMAT',
          message: 'Supplier website format is invalid',
          value: supplier.website,
          constraint: 'Valid URL format'
        });
      }

      // Validate quality rating
      if (supplier.qualityRating !== undefined) {
        if (typeof supplier.qualityRating !== 'number' || supplier.qualityRating < 1 || supplier.qualityRating > 5) {
          errors.push({
            field: `${prefix}.qualityRating`,
            code: 'INVALID_VALUE',
            message: 'Quality rating must be a number between 1 and 5',
            value: supplier.qualityRating
          });
        }
      }
    }
  }

  private validateUsageProperties(usage: UsageProperties, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate applications
    if (usage.applications && !Array.isArray(usage.applications)) {
      errors.push({
        field: 'usage.applications',
        code: 'INVALID_TYPE',
        message: 'Applications must be an array',
        value: usage.applications
      });
    }

    // Validate concentration range
    if (usage.concentrationRange) {
      const { min, max, unit } = usage.concentrationRange;
      
      if (typeof min !== 'number' || min < 0) {
        errors.push({
          field: 'usage.concentrationRange.min',
          code: 'INVALID_VALUE',
          message: 'Minimum concentration must be a non-negative number',
          value: min
        });
      }

      if (typeof max !== 'number' || max < 0) {
        errors.push({
          field: 'usage.concentrationRange.max',
          code: 'INVALID_VALUE',
          message: 'Maximum concentration must be a non-negative number',
          value: max
        });
      }

      if (min > max) {
        errors.push({
          field: 'usage.concentrationRange',
          code: 'INVALID_RANGE',
          message: 'Minimum concentration cannot be greater than maximum',
          value: { min, max }
        });
      }

      if (!unit || typeof unit !== 'string') {
        errors.push({
          field: 'usage.concentrationRange.unit',
          code: 'REQUIRED',
          message: 'Concentration unit is required',
          value: unit
        });
      }
    }
  }

  private validateRegulatoryInfo(regulatory: RegulatoryInfo, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate SDS date
    if (regulatory.sdsDate && !this.isValidDate(regulatory.sdsDate)) {
      errors.push({
        field: 'regulatory.sdsDate',
        code: 'INVALID_DATE',
        message: 'SDS date must be a valid date',
        value: regulatory.sdsDate
      });
    }

    // Validate hazard symbols
    if (regulatory.hazardSymbols && !Array.isArray(regulatory.hazardSymbols)) {
      errors.push({
        field: 'regulatory.hazardSymbols',
        code: 'INVALID_TYPE',
        message: 'Hazard symbols must be an array',
        value: regulatory.hazardSymbols
      });
    }

    // Validate precautionary statements
    if (regulatory.precautionaryStatements && !Array.isArray(regulatory.precautionaryStatements)) {
      errors.push({
        field: 'regulatory.precautionaryStatements',
        code: 'INVALID_TYPE',
        message: 'Precautionary statements must be an array',
        value: regulatory.precautionaryStatements
      });
    }
  }

  private validateQualityControl(qualityControl: QualityControl, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate test methods
    if (qualityControl.testMethods && !Array.isArray(qualityControl.testMethods)) {
      errors.push({
        field: 'qualityControl.testMethods',
        code: 'INVALID_TYPE',
        message: 'Test methods must be an array',
        value: qualityControl.testMethods
      });
    }

    // Validate test results
    if (qualityControl.testResults && !Array.isArray(qualityControl.testResults)) {
      errors.push({
        field: 'qualityControl.testResults',
        code: 'INVALID_TYPE',
        message: 'Test results must be an array',
        value: qualityControl.testResults
      });
    }

    // Validate specifications
    if (qualityControl.specifications && !Array.isArray(qualityControl.specifications)) {
      errors.push({
        field: 'qualityControl.specifications',
        code: 'INVALID_TYPE',
        message: 'Specifications must be an array',
        value: qualityControl.specifications
      });
    }

    // Validate dates
    if (qualityControl.lastTestDate && !this.isValidDate(qualityControl.lastTestDate)) {
      errors.push({
        field: 'qualityControl.lastTestDate',
        code: 'INVALID_DATE',
        message: 'Last test date must be a valid date',
        value: qualityControl.lastTestDate
      });
    }

    if (qualityControl.batchDate && !this.isValidDate(qualityControl.batchDate)) {
      errors.push({
        field: 'qualityControl.batchDate',
        code: 'INVALID_DATE',
        message: 'Batch date must be a valid date',
        value: qualityControl.batchDate
      });
    }

    if (qualityControl.expiryDate && !this.isValidDate(qualityControl.expiryDate)) {
      errors.push({
        field: 'qualityControl.expiryDate',
        code: 'INVALID_DATE',
        message: 'Expiry date must be a valid date',
        value: qualityControl.expiryDate
      });
    }
  }

  private validateEnvironmentalImpact(environmental: EnvironmentalImpact, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate carbon footprint
    if (environmental.carbonFootprint !== undefined) {
      if (typeof environmental.carbonFootprint !== 'number' || environmental.carbonFootprint < 0) {
        errors.push({
          field: 'environmental.carbonFootprint',
          code: 'INVALID_VALUE',
          message: 'Carbon footprint must be a non-negative number',
          value: environmental.carbonFootprint
        });
      }
    }

    // Validate sustainability rating
    if (environmental.sustainabilityRating !== undefined) {
      if (typeof environmental.sustainabilityRating !== 'number' || environmental.sustainabilityRating < 1 || environmental.sustainabilityRating > 5) {
        errors.push({
          field: 'environmental.sustainabilityRating',
          code: 'INVALID_VALUE',
          message: 'Sustainability rating must be a number between 1 and 5',
          value: environmental.sustainabilityRating
        });
      }
    }

    // Validate harvest season
    if (environmental.harvestSeason && !Array.isArray(environmental.harvestSeason)) {
      errors.push({
        field: 'environmental.harvestSeason',
        code: 'INVALID_TYPE',
        message: 'Harvest season must be an array',
        value: environmental.harvestSeason
      });
    }
  }

  private validateResearchData(research: ResearchData, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate research notes length
    if (research.researchNotes && research.researchNotes.length > VALIDATION_CONSTANTS.NOTES_MAX_LENGTH) {
      errors.push({
        field: 'research.researchNotes',
        code: 'TOO_LONG',
        message: 'Research notes are too long',
        value: research.researchNotes,
        constraint: `Maximum ${VALIDATION_CONSTANTS.NOTES_MAX_LENGTH} characters`
      });
    }

    // Validate development history length
    if (research.developmentHistory && research.developmentHistory.length > VALIDATION_CONSTANTS.NOTES_MAX_LENGTH) {
      errors.push({
        field: 'research.developmentHistory',
        code: 'TOO_LONG',
        message: 'Development history is too long',
        value: research.developmentHistory,
        constraint: `Maximum ${VALIDATION_CONSTANTS.NOTES_MAX_LENGTH} characters`
      });
    }

    // Validate research priorities
    if (research.researchPriorities && !Array.isArray(research.researchPriorities)) {
      errors.push({
        field: 'research.researchPriorities',
        code: 'INVALID_TYPE',
        message: 'Research priorities must be an array',
        value: research.researchPriorities
      });
    }

    // Validate collaboration opportunities
    if (research.collaborationOpportunities && !Array.isArray(research.collaborationOpportunities)) {
      errors.push({
        field: 'research.collaborationOpportunities',
        code: 'INVALID_TYPE',
        message: 'Collaboration opportunities must be an array',
        value: research.collaborationOpportunities
      });
    }
  }

  private validateAnalyticsData(analytics: AnalyticsData, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate usage count
    if (analytics.usageCount !== undefined) {
      if (typeof analytics.usageCount !== 'number' || analytics.usageCount < 0) {
        errors.push({
          field: 'analytics.usageCount',
          code: 'INVALID_VALUE',
          message: 'Usage count must be a non-negative number',
          value: analytics.usageCount
        });
      }
    }

    // Validate popularity score
    if (analytics.popularityScore !== undefined) {
      if (typeof analytics.popularityScore !== 'number' || analytics.popularityScore < 1 || analytics.popularityScore > 10) {
        errors.push({
          field: 'analytics.popularityScore',
          code: 'INVALID_VALUE',
          message: 'Popularity score must be a number between 1 and 10',
          value: analytics.popularityScore
        });
      }
    }

    // Validate market share
    if (analytics.marketShare !== undefined) {
      if (typeof analytics.marketShare !== 'number' || analytics.marketShare < 0 || analytics.marketShare > 100) {
        errors.push({
          field: 'analytics.marketShare',
          code: 'INVALID_VALUE',
          message: 'Market share must be a number between 0 and 100',
          value: analytics.marketShare
        });
      }
    }

    // Validate user ratings
    if (analytics.userRatings && !Array.isArray(analytics.userRatings)) {
      errors.push({
        field: 'analytics.userRatings',
        code: 'INVALID_TYPE',
        message: 'User ratings must be an array',
        value: analytics.userRatings
      });
    }

    // Validate performance metrics
    if (analytics.performanceMetrics && !Array.isArray(analytics.performanceMetrics)) {
      errors.push({
        field: 'analytics.performanceMetrics',
        code: 'INVALID_TYPE',
        message: 'Performance metrics must be an array',
        value: analytics.performanceMetrics
      });
    }
  }

  private validateHierarchy(hierarchy: IngredientHierarchy, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate hierarchy level
    if (hierarchy.hierarchyLevel !== undefined) {
      if (typeof hierarchy.hierarchyLevel !== 'number' || hierarchy.hierarchyLevel < 0) {
        errors.push({
          field: 'hierarchy.hierarchyLevel',
          code: 'INVALID_VALUE',
          message: 'Hierarchy level must be a non-negative number',
          value: hierarchy.hierarchyLevel
        });
      }
    }

    // Validate child IDs
    if (hierarchy.childIds && !Array.isArray(hierarchy.childIds)) {
      errors.push({
        field: 'hierarchy.childIds',
        code: 'INVALID_TYPE',
        message: 'Child IDs must be an array',
        value: hierarchy.childIds
      });
    }
  }

  private validateField(value: any, rule: ValidationRule): ValidationResult {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];

    // Check required field
    if (rule.required && (value === undefined || value === null || value === '')) {
      errors.push({
        field: rule.field,
        code: 'REQUIRED',
        message: `${rule.field} is required`,
        value
      });
      return { isValid: false, errors, warnings };
    }

    // Skip validation if value is empty and not required
    if (value === undefined || value === null || value === '') {
      return { isValid: true, errors, warnings };
    }

    // Check type
    if (rule.type && typeof value !== rule.type) {
      errors.push({
        field: rule.field,
        code: 'INVALID_TYPE',
        message: `${rule.field} must be of type ${rule.type}`,
        value,
        constraint: `Type: ${rule.type}`
      });
    }

    // Check string length
    if (rule.type === 'string' && typeof value === 'string') {
      if (rule.minLength !== undefined && value.length < rule.minLength) {
        errors.push({
          field: rule.field,
          code: 'TOO_SHORT',
          message: `${rule.field} is too short`,
          value,
          constraint: `Minimum ${rule.minLength} characters`
        });
      }

      if (rule.maxLength !== undefined && value.length > rule.maxLength) {
        errors.push({
          field: rule.field,
          code: 'TOO_LONG',
          message: `${rule.field} is too long`,
          value,
          constraint: `Maximum ${rule.maxLength} characters`
        });
      }
    }

    // Check number range
    if (rule.type === 'number' && typeof value === 'number') {
      if (rule.min !== undefined && value < rule.min) {
        errors.push({
          field: rule.field,
          code: 'TOO_SMALL',
          message: `${rule.field} is too small`,
          value,
          constraint: `Minimum ${rule.min}`
        });
      }

      if (rule.max !== undefined && value > rule.max) {
        errors.push({
          field: rule.field,
          code: 'TOO_LARGE',
          message: `${rule.field} is too large`,
          value,
          constraint: `Maximum ${rule.max}`
        });
      }
    }

    // Check pattern
    if (rule.pattern && typeof value === 'string' && !rule.pattern.test(value)) {
      errors.push({
        field: rule.field,
        code: 'INVALID_FORMAT',
        message: `${rule.field} format is invalid`,
        value,
        constraint: 'Valid format required'
      });
    }

    // Check enum
    if (rule.enum && !rule.enum.includes(value)) {
      errors.push({
        field: rule.field,
        code: 'INVALID_VALUE',
        message: `${rule.field} must be one of: ${rule.enum.join(', ')}`,
        value,
        constraint: `Valid values: ${rule.enum.join(', ')}`
      });
    }

    // Custom validation
    if (rule.custom) {
      const customResult = rule.custom(value);
      errors.push(...customResult.errors);
      warnings.push(...customResult.warnings);
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => {
      return current && current[key] !== undefined ? current[key] : undefined;
    }, obj);
  }

  private isValidDate(date: any): boolean {
    if (date instanceof Date) {
      return !isNaN(date.getTime());
    }
    
    if (typeof date === 'string') {
      const parsed = new Date(date);
      return !isNaN(parsed.getTime());
    }
    
    return false;
  }

  private setupDefaultRules(): void {
    // Add default validation rules here if needed
  }
}

// Export validator instance factory
export const createDataValidator = (): DataValidator => {
  return new DataValidator();
};

// Export default validator instance
export const dataValidator = new DataValidator();


