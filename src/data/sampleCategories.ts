/**
 * Sample Categories Data
 * 
 * This file contains sample category data with hierarchical category structures,
 * classification systems, and category relationships to support ingredient
 * organization and filtering.
 */

import { IngredientCategory } from '../models/ingredient';

export const sampleCategories: IngredientCategory[] = [
  {
    id: 'cat-001',
    name: 'Essential Oils',
    description: 'Volatile aromatic compounds extracted from plants through distillation or expression',
    parentCategoryId: undefined,
    childCategoryIds: ['cat-001a', 'cat-001b', 'cat-001c', 'cat-001d'],
    level: 1,
    path: 'Essential Oils',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001a',
    name: 'Citrus Oils',
    description: 'Essential oils extracted from citrus fruits',
    parentCategoryId: 'cat-001',
    childCategoryIds: ['cat-001a1', 'cat-001a2', 'cat-001a3'],
    level: 2,
    path: 'Essential Oils > Citrus Oils',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001a1',
    name: 'Bergamot',
    description: 'Essential oil from Citrus bergamia',
    parentCategoryId: 'cat-001a',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Citrus Oils > Bergamot',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001a2',
    name: 'Lemon',
    description: 'Essential oil from Citrus limon',
    parentCategoryId: 'cat-001a',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Citrus Oils > Lemon',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001a3',
    name: 'Orange',
    description: 'Essential oil from Citrus sinensis',
    parentCategoryId: 'cat-001a',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Citrus Oils > Orange',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001b',
    name: 'Floral Oils',
    description: 'Essential oils extracted from flowers',
    parentCategoryId: 'cat-001',
    childCategoryIds: ['cat-001b1', 'cat-001b2', 'cat-001b3'],
    level: 2,
    path: 'Essential Oils > Floral Oils',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001b1',
    name: 'Rose',
    description: 'Essential oil from Rosa damascena',
    parentCategoryId: 'cat-001b',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Floral Oils > Rose',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001b2',
    name: 'Jasmine',
    description: 'Essential oil from Jasminum grandiflorum',
    parentCategoryId: 'cat-001b',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Floral Oils > Jasmine',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001b3',
    name: 'Lavender',
    description: 'Essential oil from Lavandula angustifolia',
    parentCategoryId: 'cat-001b',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Floral Oils > Lavender',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001c',
    name: 'Wood Oils',
    description: 'Essential oils extracted from wood and bark',
    parentCategoryId: 'cat-001',
    childCategoryIds: ['cat-001c1', 'cat-001c2', 'cat-001c3'],
    level: 2,
    path: 'Essential Oils > Wood Oils',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001c1',
    name: 'Sandalwood',
    description: 'Essential oil from Santalum album',
    parentCategoryId: 'cat-001c',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Wood Oils > Sandalwood',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001c2',
    name: 'Cedarwood',
    description: 'Essential oil from Cedrus atlantica',
    parentCategoryId: 'cat-001c',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Wood Oils > Cedarwood',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001c3',
    name: 'Pine',
    description: 'Essential oil from Pinus sylvestris',
    parentCategoryId: 'cat-001c',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Wood Oils > Pine',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001d',
    name: 'Herb Oils',
    description: 'Essential oils extracted from herbs',
    parentCategoryId: 'cat-001',
    childCategoryIds: ['cat-001d1', 'cat-001d2', 'cat-001d3'],
    level: 2,
    path: 'Essential Oils > Herb Oils',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001d1',
    name: 'Rosemary',
    description: 'Essential oil from Rosmarinus officinalis',
    parentCategoryId: 'cat-001d',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Herb Oils > Rosemary',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001d2',
    name: 'Thyme',
    description: 'Essential oil from Thymus vulgaris',
    parentCategoryId: 'cat-001d',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Herb Oils > Thyme',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-001d3',
    name: 'Basil',
    description: 'Essential oil from Ocimum basilicum',
    parentCategoryId: 'cat-001d',
    childCategoryIds: [],
    level: 3,
    path: 'Essential Oils > Herb Oils > Basil',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-002',
    name: 'Absolutes',
    description: 'Concentrated aromatic extracts obtained through solvent extraction',
    parentCategoryId: undefined,
    childCategoryIds: ['cat-002a', 'cat-002b', 'cat-002c'],
    level: 1,
    path: 'Absolutes',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-002a',
    name: 'Floral Absolutes',
    description: 'Absolutes extracted from flowers',
    parentCategoryId: 'cat-002',
    childCategoryIds: ['cat-002a1', 'cat-002a2', 'cat-002a3'],
    level: 2,
    path: 'Absolutes > Floral Absolutes',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-002a1',
    name: 'Rose Absolute',
    description: 'Absolute from Rosa damascena',
    parentCategoryId: 'cat-002a',
    childCategoryIds: [],
    level: 3,
    path: 'Absolutes > Floral Absolutes > Rose Absolute',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-002a2',
    name: 'Jasmine Absolute',
    description: 'Absolute from Jasminum grandiflorum',
    parentCategoryId: 'cat-002a',
    childCategoryIds: [],
    level: 3,
    path: 'Absolutes > Floral Absolutes > Jasmine Absolute',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-002a3',
    name: 'Tuberose Absolute',
    description: 'Absolute from Polianthes tuberosa',
    parentCategoryId: 'cat-002a',
    childCategoryIds: [],
    level: 3,
    path: 'Absolutes > Floral Absolutes > Tuberose Absolute',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-002b',
    name: 'Vanilla',
    description: 'Vanilla absolutes and extracts',
    parentCategoryId: 'cat-002',
    childCategoryIds: ['cat-002b1', 'cat-002b2'],
    level: 2,
    path: 'Absolutes > Vanilla',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-002b1',
    name: 'Madagascar Vanilla',
    description: 'Vanilla absolute from Madagascar',
    parentCategoryId: 'cat-002b',
    childCategoryIds: [],
    level: 3,
    path: 'Absolutes > Vanilla > Madagascar Vanilla',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-002b2',
    name: 'Mexican Vanilla',
    description: 'Vanilla absolute from Mexico',
    parentCategoryId: 'cat-002b',
    childCategoryIds: [],
    level: 3,
    path: 'Absolutes > Vanilla > Mexican Vanilla',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-002c',
    name: 'Resin Absolutes',
    description: 'Absolutes extracted from resins',
    parentCategoryId: 'cat-002',
    childCategoryIds: ['cat-002c1', 'cat-002c2'],
    level: 2,
    path: 'Absolutes > Resin Absolutes',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-002c1',
    name: 'Benzoin',
    description: 'Benzoin absolute',
    parentCategoryId: 'cat-002c',
    childCategoryIds: [],
    level: 3,
    path: 'Absolutes > Resin Absolutes > Benzoin',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-002c2',
    name: 'Labdanum',
    description: 'Labdanum absolute',
    parentCategoryId: 'cat-002c',
    childCategoryIds: [],
    level: 3,
    path: 'Absolutes > Resin Absolutes > Labdanum',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-003',
    name: 'Synthetic Ingredients',
    description: 'Artificially created aromatic compounds',
    parentCategoryId: undefined,
    childCategoryIds: ['cat-003a', 'cat-003b', 'cat-003c'],
    level: 1,
    path: 'Synthetic Ingredients',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-003a',
    name: 'Aldehydes',
    description: 'Synthetic aldehyde compounds',
    parentCategoryId: 'cat-003',
    childCategoryIds: ['cat-003a1', 'cat-003a2'],
    level: 2,
    path: 'Synthetic Ingredients > Aldehydes',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-003a1',
    name: 'C-12 MNA',
    description: 'Dodecanal',
    parentCategoryId: 'cat-003a',
    childCategoryIds: [],
    level: 3,
    path: 'Synthetic Ingredients > Aldehydes > C-12 MNA',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-003a2',
    name: 'C-11 Undecylenic',
    description: 'Undecylenic aldehyde',
    parentCategoryId: 'cat-003a',
    childCategoryIds: [],
    level: 3,
    path: 'Synthetic Ingredients > Aldehydes > C-11 Undecylenic',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-003b',
    name: 'Esters',
    description: 'Synthetic ester compounds',
    parentCategoryId: 'cat-003',
    childCategoryIds: ['cat-003b1', 'cat-003b2'],
    level: 2,
    path: 'Synthetic Ingredients > Esters',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-003b1',
    name: 'Benzyl Acetate',
    description: 'Benzyl acetate',
    parentCategoryId: 'cat-003b',
    childCategoryIds: [],
    level: 3,
    path: 'Synthetic Ingredients > Esters > Benzyl Acetate',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-003b2',
    name: 'Linalyl Acetate',
    description: 'Linalyl acetate',
    parentCategoryId: 'cat-003b',
    childCategoryIds: [],
    level: 3,
    path: 'Synthetic Ingredients > Esters > Linalyl Acetate',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-003c',
    name: 'Alcohols',
    description: 'Synthetic alcohol compounds',
    parentCategoryId: 'cat-003',
    childCategoryIds: ['cat-003c1', 'cat-003c2'],
    level: 2,
    path: 'Synthetic Ingredients > Alcohols',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-003c1',
    name: 'Linalool',
    description: 'Linalool',
    parentCategoryId: 'cat-003c',
    childCategoryIds: [],
    level: 3,
    path: 'Synthetic Ingredients > Alcohols > Linalool',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-003c2',
    name: 'Geraniol',
    description: 'Geraniol',
    parentCategoryId: 'cat-003c',
    childCategoryIds: [],
    level: 3,
    path: 'Synthetic Ingredients > Alcohols > Geraniol',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-004',
    name: 'Fixatives',
    description: 'Ingredients that help stabilize and prolong fragrance',
    parentCategoryId: undefined,
    childCategoryIds: ['cat-004a', 'cat-004b'],
    level: 1,
    path: 'Fixatives',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-004a',
    name: 'Natural Fixatives',
    description: 'Natural ingredients used as fixatives',
    parentCategoryId: 'cat-004',
    childCategoryIds: ['cat-004a1', 'cat-004a2'],
    level: 2,
    path: 'Fixatives > Natural Fixatives',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-004a1',
    name: 'Musk',
    description: 'Natural musk fixatives',
    parentCategoryId: 'cat-004a',
    childCategoryIds: [],
    level: 3,
    path: 'Fixatives > Natural Fixatives > Musk',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-004a2',
    name: 'Amber',
    description: 'Natural amber fixatives',
    parentCategoryId: 'cat-004a',
    childCategoryIds: [],
    level: 3,
    path: 'Fixatives > Natural Fixatives > Amber',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-004b',
    name: 'Synthetic Fixatives',
    description: 'Synthetic ingredients used as fixatives',
    parentCategoryId: 'cat-004',
    childCategoryIds: ['cat-004b1', 'cat-004b2'],
    level: 2,
    path: 'Fixatives > Synthetic Fixatives',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-004b1',
    name: 'Galaxolide',
    description: 'Synthetic musk fixative',
    parentCategoryId: 'cat-004b',
    childCategoryIds: [],
    level: 3,
    path: 'Fixatives > Synthetic Fixatives > Galaxolide',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  },
  {
    id: 'cat-004b2',
    name: 'Ambroxan',
    description: 'Synthetic amber fixative',
    parentCategoryId: 'cat-004b',
    childCategoryIds: [],
    level: 3,
    path: 'Fixatives > Synthetic Fixatives > Ambroxan',
    isActive: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-12-01')
  }
];

// Export additional category data for testing
export const sampleCategoryIds = sampleCategories.map(cat => cat.id);
export const sampleCategoryNames = sampleCategories.map(cat => cat.name);
export const sampleCategoryPaths = sampleCategories.map(cat => cat.path);
export const sampleRootCategories = sampleCategories.filter(cat => cat.level === 1);
export const sampleSubCategories = sampleCategories.filter(cat => cat.level === 2);
export const sampleLeafCategories = sampleCategories.filter(cat => cat.level === 3);
export const sampleActiveCategories = sampleCategories.filter(cat => cat.isActive);
export const sampleInactiveCategories = sampleCategories.filter(cat => !cat.isActive);
export const sampleCategoryLevels = [...new Set(sampleCategories.map(cat => cat.level))];
export const sampleCategoryDescriptions = sampleCategories.map(cat => cat.description);
