/**
 * Validators Utility
 * 
 * Utility functions for data validation, form validation, and input
 * sanitization with comprehensive validation rules and error handling.
 */

// Validation result interface
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

// Validation rule interface
export interface ValidationRule<T = any> {
  validate: (value: T) => boolean;
  message: string;
  severity?: 'error' | 'warning';
}

// Validation options
export interface ValidationOptions {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: RegExp;
  custom?: ValidationRule[];
  allowEmpty?: boolean;
  trim?: boolean;
}

// Email validation
export function validateEmail(email: string, options: ValidationOptions = {}): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  if (options.required && (!email || email.trim() === '')) {
    errors.push('Email is required');
    return { isValid: false, errors, warnings };
  }
  
  if (!email || email.trim() === '') {
    return { isValid: true, errors, warnings };
  }
  
  const trimmedEmail = options.trim ? email.trim() : email;
  
  // Basic email pattern
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.push('Invalid email format');
  }
  
  // Length validation
  if (options.minLength && trimmedEmail.length < options.minLength) {
    errors.push(`Email must be at least ${options.minLength} characters long`);
  }
  
  if (options.maxLength && trimmedEmail.length > options.maxLength) {
    errors.push(`Email must be no more than ${options.maxLength} characters long`);
  }
  
  // Custom validations
  if (options.custom) {
    options.custom.forEach(rule => {
      if (!rule.validate(trimmedEmail)) {
        if (rule.severity === 'warning') {
          warnings.push(rule.message);
        } else {
          errors.push(rule.message);
        }
      }
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// Password validation
export function validatePassword(password: string, options: ValidationOptions = {}): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  if (options.required && (!password || password.trim() === '')) {
    errors.push('Password is required');
    return { isValid: false, errors, warnings };
  }
  
  if (!password || password.trim() === '') {
    return { isValid: true, errors, warnings };
  }
  
  // Length validation
  if (options.minLength && password.length < options.minLength) {
    errors.push(`Password must be at least ${options.minLength} characters long`);
  }
  
  if (options.maxLength && password.length > options.maxLength) {
    errors.push(`Password must be no more than ${options.maxLength} characters long`);
  }
  
  // Strength validation
  if (password.length < 8) {
    warnings.push('Password should be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    warnings.push('Password should contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    warnings.push('Password should contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    warnings.push('Password should contain at least one number');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    warnings.push('Password should contain at least one special character');
  }
  
  // Custom validations
  if (options.custom) {
    options.custom.forEach(rule => {
      if (!rule.validate(password)) {
        if (rule.severity === 'warning') {
          warnings.push(rule.message);
        } else {
          errors.push(rule.message);
        }
      }
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// Phone number validation
export function validatePhoneNumber(phoneNumber: string, options: ValidationOptions = {}): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  if (options.required && (!phoneNumber || phoneNumber.trim() === '')) {
    errors.push('Phone number is required');
    return { isValid: false, errors, warnings };
  }
  
  if (!phoneNumber || phoneNumber.trim() === '') {
    return { isValid: true, errors, warnings };
  }
  
  const trimmedPhone = options.trim ? phoneNumber.trim() : phoneNumber;
  
  // Remove all non-digit characters for validation
  const digits = trimmedPhone.replace(/\D/g, '');
  
  // Length validation
  if (digits.length < 10) {
    errors.push('Phone number must have at least 10 digits');
  }
  
  if (digits.length > 15) {
    errors.push('Phone number must have no more than 15 digits');
  }
  
  // Pattern validation
  if (options.pattern && !options.pattern.test(trimmedPhone)) {
    errors.push('Invalid phone number format');
  }
  
  // Custom validations
  if (options.custom) {
    options.custom.forEach(rule => {
      if (!rule.validate(trimmedPhone)) {
        if (rule.severity === 'warning') {
          warnings.push(rule.message);
        } else {
          errors.push(rule.message);
        }
      }
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// URL validation
export function validateUrl(url: string, options: ValidationOptions = {}): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  if (options.required && (!url || url.trim() === '')) {
    errors.push('URL is required');
    return { isValid: false, errors, warnings };
  }
  
  if (!url || url.trim() === '') {
    return { isValid: true, errors, warnings };
  }
  
  const trimmedUrl = options.trim ? url.trim() : url;
  
  try {
    new URL(trimmedUrl);
  } catch {
    errors.push('Invalid URL format');
  }
  
  // Length validation
  if (options.minLength && trimmedUrl.length < options.minLength) {
    errors.push(`URL must be at least ${options.minLength} characters long`);
  }
  
  if (options.maxLength && trimmedUrl.length > options.maxLength) {
    errors.push(`URL must be no more than ${options.maxLength} characters long`);
  }
  
  // Custom validations
  if (options.custom) {
    options.custom.forEach(rule => {
      if (!rule.validate(trimmedUrl)) {
        if (rule.severity === 'warning') {
          warnings.push(rule.message);
        } else {
          errors.push(rule.message);
        }
      }
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// Number validation
export function validateNumber(value: number | string, options: ValidationOptions = {}): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  if (options.required && (value === null || value === undefined || value === '')) {
    errors.push('Number is required');
    return { isValid: false, errors, warnings };
  }
  
  if (value === null || value === undefined || value === '') {
    return { isValid: true, errors, warnings };
  }
  
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    errors.push('Invalid number format');
    return { isValid: false, errors, warnings };
  }
  
  // Range validation
  if (options.min !== undefined && numValue < options.min) {
    errors.push(`Number must be at least ${options.min}`);
  }
  
  if (options.max !== undefined && numValue > options.max) {
    errors.push(`Number must be no more than ${options.max}`);
  }
  
  // Custom validations
  if (options.custom) {
    options.custom.forEach(rule => {
      if (!rule.validate(numValue)) {
        if (rule.severity === 'warning') {
          warnings.push(rule.message);
        } else {
          errors.push(rule.message);
        }
      }
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// Text validation
export function validateText(text: string, options: ValidationOptions = {}): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  if (options.required && (!text || text.trim() === '')) {
    errors.push('Text is required');
    return { isValid: false, errors, warnings };
  }
  
  if (!text || text.trim() === '') {
    return { isValid: true, errors, warnings };
  }
  
  const trimmedText = options.trim ? text.trim() : text;
  
  // Length validation
  if (options.minLength && trimmedText.length < options.minLength) {
    errors.push(`Text must be at least ${options.minLength} characters long`);
  }
  
  if (options.maxLength && trimmedText.length > options.maxLength) {
    errors.push(`Text must be no more than ${options.maxLength} characters long`);
  }
  
  // Pattern validation
  if (options.pattern && !options.pattern.test(trimmedText)) {
    errors.push('Text does not match required pattern');
  }
  
  // Custom validations
  if (options.custom) {
    options.custom.forEach(rule => {
      if (!rule.validate(trimmedText)) {
        if (rule.severity === 'warning') {
          warnings.push(rule.message);
        } else {
          errors.push(rule.message);
        }
      }
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// Date validation
export function validateDate(date: Date | string, options: ValidationOptions = {}): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  if (options.required && (!date || date === '')) {
    errors.push('Date is required');
    return { isValid: false, errors, warnings };
  }
  
  if (!date || date === '') {
    return { isValid: true, errors, warnings };
  }
  
  const dateObj = new Date(date);
  
  if (isNaN(dateObj.getTime())) {
    errors.push('Invalid date format');
    return { isValid: false, errors, warnings };
  }
  
  // Range validation
  if (options.min !== undefined) {
    const minDate = new Date(options.min);
    if (dateObj < minDate) {
      errors.push(`Date must be after ${minDate.toLocaleDateString()}`);
    }
  }
  
  if (options.max !== undefined) {
    const maxDate = new Date(options.max);
    if (dateObj > maxDate) {
      errors.push(`Date must be before ${maxDate.toLocaleDateString()}`);
    }
  }
  
  // Custom validations
  if (options.custom) {
    options.custom.forEach(rule => {
      if (!rule.validate(dateObj)) {
        if (rule.severity === 'warning') {
          warnings.push(rule.message);
        } else {
          errors.push(rule.message);
        }
      }
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// File validation
export function validateFile(file: File, options: {
  required?: boolean;
  maxSize?: number; // in bytes
  allowedTypes?: string[];
  allowedExtensions?: string[];
} = {}): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  if (options.required && !file) {
    errors.push('File is required');
    return { isValid: false, errors, warnings };
  }
  
  if (!file) {
    return { isValid: true, errors, warnings };
  }
  
  // Size validation
  if (options.maxSize && file.size > options.maxSize) {
    errors.push(`File size must be no more than ${options.maxSize} bytes`);
  }
  
  // Type validation
  if (options.allowedTypes && !options.allowedTypes.includes(file.type)) {
    errors.push(`File type must be one of: ${options.allowedTypes.join(', ')}`);
  }
  
  // Extension validation
  if (options.allowedExtensions) {
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!extension || !options.allowedExtensions.includes(extension)) {
      errors.push(`File extension must be one of: ${options.allowedExtensions.join(', ')}`);
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// Form validation
export function validateForm(data: Record<string, any>, rules: Record<string, ValidationOptions>): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  let isValid = true;
  
  Object.entries(rules).forEach(([field, rule]) => {
    const value = data[field];
    let result: ValidationResult;
    
    // Determine validation function based on field type or rule
    if (rule.pattern?.source.includes('@')) {
      result = validateEmail(value, rule);
    } else if (field.toLowerCase().includes('password')) {
      result = validatePassword(value, rule);
    } else if (field.toLowerCase().includes('phone')) {
      result = validatePhoneNumber(value, rule);
    } else if (field.toLowerCase().includes('url')) {
      result = validateUrl(value, rule);
    } else if (typeof value === 'number' || (typeof value === 'string' && !isNaN(Number(value)))) {
      result = validateNumber(value, rule);
    } else if (value instanceof Date || (typeof value === 'string' && !isNaN(Date.parse(value)))) {
      result = validateDate(value, rule);
    } else {
      result = validateText(value, rule);
    }
    
    if (!result.isValid) {
      isValid = false;
    }
    
    errors.push(...result.errors.map(error => `${field}: ${error}`));
    warnings.push(...result.warnings.map(warning => `${field}: ${warning}`));
  });
  
  return {
    isValid,
    errors,
    warnings,
  };
}

// Input sanitization
export function sanitizeInput(input: string, options: {
  trim?: boolean;
  removeHtml?: boolean;
  removeScripts?: boolean;
  maxLength?: number;
  allowedTags?: string[];
} = {}): string {
  let sanitized = input;
  
  if (options.trim) {
    sanitized = sanitized.trim();
  }
  
  if (options.removeHtml) {
    sanitized = sanitized.replace(/<[^>]*>/g, '');
  }
  
  if (options.removeScripts) {
    sanitized = sanitized.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  }
  
  if (options.maxLength) {
    sanitized = sanitized.substring(0, options.maxLength);
  }
  
  return sanitized;
}

// Validation utilities
export const validationUtils = {
  // Check if value is empty
  isEmpty: (value: any): boolean => {
    if (value === null || value === undefined) return true;
    if (typeof value === 'string') return value.trim() === '';
    if (Array.isArray(value)) return value.length === 0;
    if (typeof value === 'object') return Object.keys(value).length === 0;
    return false;
  },
  
  // Check if value is not empty
  isNotEmpty: (value: any): boolean => {
    return !validationUtils.isEmpty(value);
  },
  
  // Check if value is a valid email
  isEmail: (value: string): boolean => {
    return validateEmail(value).isValid;
  },
  
  // Check if value is a valid URL
  isUrl: (value: string): boolean => {
    return validateUrl(value).isValid;
  },
  
  // Check if value is a valid phone number
  isPhoneNumber: (value: string): boolean => {
    return validatePhoneNumber(value).isValid;
  },
  
  // Check if value is a valid number
  isNumber: (value: any): boolean => {
    return validateNumber(value).isValid;
  },
  
  // Check if value is a valid date
  isDate: (value: any): boolean => {
    return validateDate(value).isValid;
  },
  
  // Get validation error message
  getErrorMessage: (result: ValidationResult): string => {
    return result.errors.join(', ');
  },
  
  // Get validation warning message
  getWarningMessage: (result: ValidationResult): string => {
    return result.warnings.join(', ');
  },
};

// Export all validators
export {
  validateEmail,
  validatePassword,
  validatePhoneNumber,
  validateUrl,
  validateNumber,
  validateText,
  validateDate,
  validateFile,
  validateForm,
  sanitizeInput,
  validationUtils,
};
