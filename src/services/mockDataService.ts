/**
 * Mock Data Service
 * 
 * This service generates realistic sample data for development and testing.
 * It includes data generators for all ingredient types, hierarchical structures,
 * and various data scenarios to support comprehensive testing of the table functionality.
 */

import { 
  Ingredient, 
  IngredientSearchCriteria, 
  IngredientSearchResult,
  IngredientCategory,
  SubIngredient,
  IngredientBatch,
  IngredientUsage,
  IngredientComparison,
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
import { 
  ApiSuccessResponse, 
  ApiPaginatedResponse, 
  ApiPagination 
} from '../models/api';
import { sampleIngredients } from '../data/sampleIngredients';
import { sampleSuppliers } from '../data/sampleSuppliers';
import { sampleCategories } from '../data/sampleCategories';

export interface MockDataServiceConfig {
  enableRandomization?: boolean;
  delaySimulation?: boolean;
  delayRange?: [number, number];
  errorSimulation?: boolean;
  errorRate?: number;
}

export class MockDataService {
  private config: MockDataServiceConfig;
  private ingredients: Ingredient[];
  private suppliers: SupplierInfo[];
  private categories: IngredientCategory[];

  constructor(config: MockDataServiceConfig = {}) {
    this.config = {
      enableRandomization: true,
      delaySimulation: true,
      delayRange: [100, 500],
      errorSimulation: false,
      errorRate: 0.05, // 5% error rate
      ...config
    };

    this.ingredients = sampleIngredients;
    this.suppliers = sampleSuppliers;
    this.categories = sampleCategories;
  }

  /**
   * Get ingredients with pagination and filtering
   */
  async getIngredients(criteria: IngredientSearchCriteria = {}): Promise<ApiPaginatedResponse<Ingredient>> {
    await this.simulateDelay();
    this.simulateError();

    let filteredIngredients = [...this.ingredients];

    // Apply filters
    filteredIngredients = this.applyFilters(filteredIngredients, criteria);

    // Apply sorting
    filteredIngredients = this.applySorting(filteredIngredients, criteria);

    // Apply pagination
    const pagination = this.createPagination(filteredIngredients.length, criteria);
    const paginatedIngredients = this.applyPagination(filteredIngredients, pagination);

    return {
      success: true,
      status: 'success',
      data: paginatedIngredients,
      meta: {
        pagination,
        version: '1.0.0',
        environment: 'development',
        processingTime: Math.random() * 100
      },
      timestamp: new Date()
    };
  }

  /**
   * Get a single ingredient by ID
   */
  async getIngredient(id: string): Promise<ApiSuccessResponse<Ingredient>> {
    await this.simulateDelay();
    this.simulateError();

    const ingredient = this.ingredients.find(ing => ing.id === id);
    
    if (!ingredient) {
      throw new Error(`Ingredient with ID ${id} not found`);
    }

    return {
      success: true,
      status: 'success',
      data: ingredient,
      meta: {
        version: '1.0.0',
        environment: 'development',
        processingTime: Math.random() * 50
      },
      timestamp: new Date()
    };
  }

  /**
   * Search ingredients with advanced criteria
   */
  async searchIngredients(criteria: IngredientSearchCriteria): Promise<ApiSuccessResponse<IngredientSearchResult>> {
    await this.simulateDelay();
    this.simulateError();

    let filteredIngredients = [...this.ingredients];

    // Apply filters
    filteredIngredients = this.applyFilters(filteredIngredients, criteria);

    // Apply sorting
    filteredIngredients = this.applySorting(filteredIngredients, criteria);

    // Create facets
    const facets = this.createFacets(filteredIngredients);

    // Apply pagination
    const pagination = this.createPagination(filteredIngredients.length, criteria);
    const paginatedIngredients = this.applyPagination(filteredIngredients, pagination);

    const result: IngredientSearchResult = {
      ingredients: paginatedIngredients,
      totalCount: filteredIngredients.length,
      hasMore: pagination.hasNext,
      facets
    };

    return {
      success: true,
      status: 'success',
      data: result,
      meta: {
        version: '1.0.0',
        environment: 'development',
        processingTime: Math.random() * 200
      },
      timestamp: new Date()
    };
  }

  /**
   * Get ingredient categories
   */
  async getCategories(): Promise<ApiSuccessResponse<IngredientCategory[]>> {
    await this.simulateDelay();
    this.simulateError();

    return {
      success: true,
      status: 'success',
      data: this.categories,
      meta: {
        version: '1.0.0',
        environment: 'development',
        processingTime: Math.random() * 50
      },
      timestamp: new Date()
    };
  }

  /**
   * Get sub-ingredients for a parent ingredient
   */
  async getSubIngredients(parentId: string): Promise<ApiSuccessResponse<SubIngredient[]>> {
    await this.simulateDelay();
    this.simulateError();

    const parentIngredient = this.ingredients.find(ing => ing.id === parentId);
    if (!parentIngredient) {
      throw new Error(`Parent ingredient with ID ${parentId} not found`);
    }

    const subIngredients: SubIngredient[] = parentIngredient.hierarchy.childIds?.map(childId => {
      const child = this.ingredients.find(ing => ing.id === childId);
      if (!child) return null;
      
      return {
        id: child.id,
        name: child.name,
        description: child.description,
        createdAt: child.createdAt,
        updatedAt: child.updatedAt,
        createdBy: child.createdBy,
        updatedBy: child.updatedBy,
        parentIngredientId: parentId,
        concentration: Math.random() * 100,
        concentrationUnit: 'ppm',
        role: ['primary', 'secondary', 'modifier', 'fixative'][Math.floor(Math.random() * 4)] as any,
        contribution: `Contributes to ${child.sensory.fragranceProfile?.[0] || 'fragrance profile'}`
      };
    }).filter(Boolean) as SubIngredient[] || [];

    return {
      success: true,
      status: 'success',
      data: subIngredients,
      meta: {
        version: '1.0.0',
        environment: 'development',
        processingTime: Math.random() * 100
      },
      timestamp: new Date()
    };
  }

  /**
   * Get ingredient batches
   */
  async getIngredientBatches(ingredientId: string): Promise<ApiSuccessResponse<IngredientBatch[]>> {
    await this.simulateDelay();
    this.simulateError();

    const batches: IngredientBatch[] = Array.from({ length: Math.floor(Math.random() * 5) + 1 }, (_, i) => ({
      id: `batch-${ingredientId}-${i + 1}`,
      ingredientId,
      batchNumber: `B${Date.now()}-${i + 1}`,
      lotNumber: `L${Date.now()}-${i + 1}`,
      quantity: Math.random() * 1000 + 100,
      unit: 'kg',
      receivedDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
      expiryDate: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000),
      supplier: this.suppliers[Math.floor(Math.random() * this.suppliers.length)],
      qualityControl: this.generateQualityControl(),
      status: ['pending', 'approved', 'rejected', 'quarantined'][Math.floor(Math.random() * 4)] as any,
      notes: `Batch ${i + 1} notes`
    }));

    return {
      success: true,
      status: 'success',
      data: batches,
      meta: {
        version: '1.0.0',
        environment: 'development',
        processingTime: Math.random() * 100
      },
      timestamp: new Date()
    };
  }

  /**
   * Get ingredient usage history
   */
  async getIngredientUsage(ingredientId: string): Promise<ApiSuccessResponse<IngredientUsage[]>> {
    await this.simulateDelay();
    this.simulateError();

    const usage: IngredientUsage[] = Array.from({ length: Math.floor(Math.random() * 10) + 1 }, (_, i) => ({
      id: `usage-${ingredientId}-${i + 1}`,
      ingredientId,
      projectId: `project-${Math.floor(Math.random() * 100)}`,
      formulationId: `formulation-${Math.floor(Math.random() * 100)}`,
      quantityUsed: Math.random() * 100 + 1,
      unit: 'g',
      usageDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      usedBy: `user-${Math.floor(Math.random() * 10)}`,
      purpose: ['fragrance', 'fixative', 'modifier', 'enhancer'][Math.floor(Math.random() * 4)],
      notes: `Usage ${i + 1} notes`
    }));

    return {
      success: true,
      status: 'success',
      data: usage,
      meta: {
        version: '1.0.0',
        environment: 'development',
        processingTime: Math.random() * 100
      },
      timestamp: new Date()
    };
  }

  /**
   * Compare multiple ingredients
   */
  async compareIngredients(
    ingredientIds: string[], 
    criteria: string[]
  ): Promise<ApiSuccessResponse<IngredientComparison>> {
    await this.simulateDelay();
    this.simulateError();

    const comparison: IngredientComparison = {
      id: `compare-${Date.now()}`,
      name: `Comparison of ${ingredientIds.length} ingredients`,
      ingredients: ingredientIds,
      comparisonCriteria: criteria,
      createdAt: new Date(),
      createdBy: 'mock-user'
    };

    return {
      success: true,
      status: 'success',
      data: comparison,
      meta: {
        version: '1.0.0',
        environment: 'development',
        processingTime: Math.random() * 200
      },
      timestamp: new Date()
    };
  }

  /**
   * Get ingredient analytics
   */
  async getIngredientAnalytics(ingredientId: string): Promise<ApiSuccessResponse<any>> {
    await this.simulateDelay();
    this.simulateError();

    const analytics = {
      usageStats: {
        totalUsage: Math.floor(Math.random() * 1000),
        averageUsage: Math.random() * 100,
        peakUsage: Math.random() * 200,
        usageTrend: ['increasing', 'stable', 'decreasing'][Math.floor(Math.random() * 3)]
      },
      performanceMetrics: {
        popularityScore: Math.random() * 10,
        userRating: Math.random() * 5,
        marketShare: Math.random() * 100,
        costEfficiency: Math.random() * 10
      },
      trends: {
        monthlyUsage: Array.from({ length: 12 }, () => Math.random() * 100),
        seasonalPattern: ['spring', 'summer', 'autumn', 'winter'][Math.floor(Math.random() * 4)],
        marketTrend: ['growing', 'stable', 'declining'][Math.floor(Math.random() * 3)]
      }
    };

    return {
      success: true,
      status: 'success',
      data: analytics,
      meta: {
        version: '1.0.0',
        environment: 'development',
        processingTime: Math.random() * 150
      },
      timestamp: new Date()
    };
  }

  /**
   * Apply filters to ingredients
   */
  private applyFilters(ingredients: Ingredient[], criteria: IngredientSearchCriteria): Ingredient[] {
    let filtered = [...ingredients];

    // Text search
    if (criteria.query) {
      const query = criteria.query.toLowerCase();
      filtered = filtered.filter(ingredient =>
        ingredient.name.toLowerCase().includes(query) ||
        ingredient.description?.toLowerCase().includes(query) ||
        ingredient.tags?.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (criteria.categories?.length) {
      filtered = filtered.filter(ingredient =>
        criteria.categories!.includes(ingredient.hierarchy.category || '')
      );
    }

    // Supplier filter
    if (criteria.suppliers?.length) {
      filtered = filtered.filter(ingredient =>
        ingredient.suppliers.some(supplier =>
          criteria.suppliers!.includes(supplier.supplierId)
        )
      );
    }

    // Application filter
    if (criteria.applications?.length) {
      filtered = filtered.filter(ingredient =>
        ingredient.usage.applications?.some(app =>
          criteria.applications!.includes(app)
        )
      );
    }

    // Olfactory family filter
    if (criteria.olfactoryFamilies?.length) {
      filtered = filtered.filter(ingredient =>
        criteria.olfactoryFamilies!.includes(ingredient.sensory.olfactoryFamily || '')
      );
    }

    // Price range filter
    if (criteria.priceRange) {
      filtered = filtered.filter(ingredient => {
        const price = ingredient.commercial.costPerKg || 0;
        return price >= criteria.priceRange!.min && price <= criteria.priceRange!.max;
      });
    }

    // Availability filter
    if (criteria.availability?.length) {
      filtered = filtered.filter(ingredient =>
        criteria.availability!.includes(ingredient.commercial.availability || '')
      );
    }

    // Quality grade filter
    if (criteria.qualityGrade?.length) {
      filtered = filtered.filter(ingredient =>
        criteria.qualityGrade!.includes(ingredient.commercial.qualityGrade || '')
      );
    }

    // Regulatory status filter
    if (criteria.regulatoryStatus?.length) {
      filtered = filtered.filter(ingredient =>
        criteria.regulatoryStatus!.includes(ingredient.regulatory.reachStatus || '')
      );
    }

    // Tags filter
    if (criteria.tags?.length) {
      filtered = filtered.filter(ingredient =>
        ingredient.tags?.some(tag => criteria.tags!.includes(tag))
      );
    }

    return filtered;
  }

  /**
   * Apply sorting to ingredients
   */
  private applySorting(ingredients: Ingredient[], criteria: IngredientSearchCriteria): Ingredient[] {
    const sortBy = criteria.sortBy || 'name';
    const sortOrder = criteria.sortOrder || 'asc';

    return [...ingredients].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'price':
          aValue = a.commercial.costPerKg || 0;
          bValue = b.commercial.costPerKg || 0;
          break;
        case 'popularity':
          aValue = a.analytics.popularityScore || 0;
          bValue = b.analytics.popularityScore || 0;
          break;
        case 'date_added':
          aValue = a.createdAt.getTime();
          bValue = b.createdAt.getTime();
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }

  /**
   * Apply pagination to ingredients
   */
  private applyPagination(ingredients: Ingredient[], pagination: ApiPagination): Ingredient[] {
    const startIndex = (pagination.page - 1) * pagination.pageSize;
    const endIndex = startIndex + pagination.pageSize;
    return ingredients.slice(startIndex, endIndex);
  }

  /**
   * Create pagination metadata
   */
  private createPagination(totalItems: number, criteria: IngredientSearchCriteria): ApiPagination {
    const pageSize = criteria.limit || 25;
    const page = Math.floor((criteria.offset || 0) / pageSize) + 1;
    const totalPages = Math.ceil(totalItems / pageSize);

    return {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNext: page < totalPages,
      hasPrevious: page > 1,
      nextPage: page < totalPages ? page + 1 : undefined,
      previousPage: page > 1 ? page - 1 : undefined
    };
  }

  /**
   * Create search facets
   */
  private createFacets(ingredients: Ingredient[]): IngredientSearchResult['facets'] {
    const categoryCounts = new Map<string, number>();
    const supplierCounts = new Map<string, number>();
    const applicationCounts = new Map<string, number>();
    const olfactoryFamilyCounts = new Map<string, number>();

    ingredients.forEach(ingredient => {
      // Categories
      const category = ingredient.hierarchy.category;
      if (category) {
        categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
      }

      // Suppliers
      ingredient.suppliers.forEach(supplier => {
        supplierCounts.set(supplier.supplierName, (supplierCounts.get(supplier.supplierName) || 0) + 1);
      });

      // Applications
      ingredient.usage.applications?.forEach(app => {
        applicationCounts.set(app, (applicationCounts.get(app) || 0) + 1);
      });

      // Olfactory families
      const olfactoryFamily = ingredient.sensory.olfactoryFamily;
      if (olfactoryFamily) {
        olfactoryFamilyCounts.set(olfactoryFamily, (olfactoryFamilyCounts.get(olfactoryFamily) || 0) + 1);
      }
    });

    return {
      categories: Array.from(categoryCounts.entries()).map(([name, count]) => ({ name, count })),
      suppliers: Array.from(supplierCounts.entries()).map(([name, count]) => ({ name, count })),
      applications: Array.from(applicationCounts.entries()).map(([name, count]) => ({ name, count })),
      olfactoryFamilies: Array.from(olfactoryFamilyCounts.entries()).map(([name, count]) => ({ name, count }))
    };
  }

  /**
   * Generate quality control data
   */
  private generateQualityControl(): QualityControl {
    return {
      testMethods: ['GC-MS', 'HPLC', 'IR Spectroscopy'],
      testFrequency: ['batch', 'monthly', 'quarterly', 'annually'][Math.floor(Math.random() * 4)] as any,
      lastTestDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      testResults: Array.from({ length: 5 }, (_, i) => ({
        parameter: `Parameter ${i + 1}`,
        value: Math.random() * 100,
        unit: 'ppm',
        specification: '< 100 ppm',
        status: ['pass', 'fail', 'pending'][Math.floor(Math.random() * 3)] as any
      })),
      specifications: Array.from({ length: 3 }, (_, i) => ({
        parameter: `Spec ${i + 1}`,
        minValue: Math.random() * 50,
        maxValue: Math.random() * 100 + 50,
        targetValue: Math.random() * 75 + 25,
        unit: 'ppm'
      })),
      batchNumber: `B${Date.now()}`,
      batchDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      expiryDate: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000),
      lotNumber: `L${Date.now()}`,
      qualityIssues: []
    };
  }

  /**
   * Simulate network delay
   */
  private async simulateDelay(): Promise<void> {
    if (!this.config.delaySimulation) return;

    const [min, max] = this.config.delayRange!;
    const delay = Math.random() * (max - min) + min;
    await new Promise(resolve => setTimeout(resolve, delay));
  }

  /**
   * Simulate random errors
   */
  private simulateError(): void {
    if (!this.config.errorSimulation) return;

    if (Math.random() < this.config.errorRate!) {
      throw new Error('Simulated API error');
    }
  }

  /**
   * Update service configuration
   */
  updateConfig(config: Partial<MockDataServiceConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Get service configuration
   */
  getConfig(): MockDataServiceConfig {
    return { ...this.config };
  }
}

// Export service instance factory
export const createMockDataService = (config?: MockDataServiceConfig): MockDataService => {
  return new MockDataService(config);
};

// Export default service instance
export const mockDataService = new MockDataService();


