/**
 * Data Index
 * 
 * This file exports all sample data and provides utilities for data management and access.
 */

import { sampleIngredients } from './sampleIngredients';
import { sampleSuppliers } from './sampleSuppliers';
import { sampleCategories, sampleRootCategories, sampleSubCategories, sampleLeafCategories } from './sampleCategories';

export { sampleIngredients, sampleIngredientIds, sampleIngredientNames, sampleOlfactoryFamilies, sampleApplications } from './sampleIngredients';
export { sampleSuppliers, sampleSupplierIds, sampleSupplierNames, sampleSupplierCountries, sampleSupplierRegions, sampleSupplierCities, sampleSupplierBusinessTypes, sampleSupplierCertifications, sampleSupplierQualityRatings, samplePreferredSuppliers, sampleNonPreferredSuppliers } from './sampleSuppliers';
export { sampleCategories, sampleCategoryIds, sampleCategoryNames, sampleCategoryPaths, sampleRootCategories, sampleSubCategories, sampleLeafCategories, sampleActiveCategories, sampleInactiveCategories, sampleCategoryLevels, sampleCategoryDescriptions } from './sampleCategories';
export { DataGenerator, createDataGenerator, dataGenerator } from './dataGenerators';

// Data management utilities
export const getSampleDataStats = () => ({
  ingredients: sampleIngredients.length,
  suppliers: sampleSuppliers.length,
  categories: sampleCategories.length,
  rootCategories: sampleRootCategories.length,
  subCategories: sampleSubCategories.length,
  leafCategories: sampleLeafCategories.length
});

export const getSampleDataByCategory = (categoryName: string) => {
  return sampleIngredients.filter(ingredient => 
    ingredient.hierarchy.category === categoryName
  );
};

export const getSampleDataBySupplier = (supplierName: string) => {
  return sampleIngredients.filter(ingredient =>
    ingredient.suppliers.some(supplier => supplier.supplierName === supplierName)
  );
};

export const getSampleDataByOlfactoryFamily = (family: string) => {
  return sampleIngredients.filter(ingredient =>
    ingredient.sensory.olfactoryFamily === family
  );
};
