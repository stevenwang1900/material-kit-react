// Product service layer - mock implementation for now
import type { Category, Brand, Attribute, Product, ProductSku } from '@/types/product';

// Mock data
const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    parent_id: '0',
    level: 1,
    sort_order: 1,
    is_enabled: true,
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    id: '2',
    name: 'Mobile Phones',
    parent_id: '1',
    level: 2,
    sort_order: 1,
    is_enabled: true,
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    id: '3',
    name: 'Headphones',
    parent_id: '1',
    level: 2,
    sort_order: 2,
    is_enabled: true,
    created_at: new Date(),
    updated_at: new Date(),
  },
];

const mockBrands: Brand[] = [
  {
    id: '1',
    name: 'Apple',
    logo_url: '/assets/logo-apple.png',
    initial: 'A',
    is_enabled: true,
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    id: '2',
    name: 'Samsung',
    logo_url: '/assets/logo-samsung.png',
    initial: 'S',
    is_enabled: true,
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    id: '3',
    name: 'Sony',
    logo_url: '/assets/logo-sony.png',
    initial: 'S',
    is_enabled: true,
    created_at: new Date(),
    updated_at: new Date(),
  },
];

const mockAttributes: Attribute[] = [
  {
    id: '1',
    name: 'Model',
    type: 'key',
    is_required: true,
    is_searchable: true,
    value_type: 'text',
    optional_values: [],
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    id: '2',
    name: 'Color',
    type: 'sale',
    is_required: true,
    is_searchable: true,
    value_type: 'enum',
    optional_values: ['Red', 'Blue', 'Black', 'White'],
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    id: '3',
    name: 'Storage',
    type: 'sale',
    is_required: true,
    is_searchable: true,
    value_type: 'enum',
    optional_values: ['64GB', '128GB', '256GB', '512GB'],
    created_at: new Date(),
    updated_at: new Date(),
  },
];

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 14 Pro',
    category_id: '2',
    brand_id: '1',
    description: 'The latest iPhone from Apple',
    main_image: '/assets/product-1.png',
    image_gallery: ['/assets/product-1.png', '/assets/product-2.png'],
    status: 1,
    created_at: new Date(),
    updated_at: new Date(),
  },
];

const mockSkus: ProductSku[] = [
  {
    id: '1',
    product_id: '1',
    sku_code: 'IP14PRO-RED-128GB',
    sale_attributes: { color: 'Red', storage: '128GB' },
    sale_price: 999.99,
    market_price: 1099.99,
    stock: 50,
    warning_stock: 5,
    thumb_image: '/assets/product-1.png',
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    id: '2',
    product_id: '1',
    sku_code: 'IP14PRO-BLUE-256GB',
    sale_attributes: { color: 'Blue', storage: '256GB' },
    sale_price: 1099.99,
    market_price: 1199.99,
    stock: 30,
    warning_stock: 5,
    thumb_image: '/assets/product-2.png',
    created_at: new Date(),
    updated_at: new Date(),
  },
];

// Category service
export const getCategories = async (): Promise<Category[]> => {
  // Simulate API call
  return new Promise((resolve) => setTimeout(() => resolve(mockCategories), 500));
};

export const getCategoryById = async (id: string): Promise<Category | null> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockCategories.find((cat) => cat.id === id) || null), 500);
  });
};

// Brand service
export const getBrands = async (): Promise<Brand[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(mockBrands), 500));
};

export const getBrandById = async (id: string): Promise<Brand | null> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockBrands.find((brand) => brand.id === id) || null), 500);
  });
};

// Attribute service
export const getAttributes = async (): Promise<Attribute[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(mockAttributes), 500));
};

export const getAttributesByCategoryId = async (categoryId: string): Promise<Attribute[]> => {
  // Simulate API call that returns attributes for a specific category
  return new Promise((resolve) => setTimeout(() => resolve(mockAttributes), 500));
};

// Product service
export const getProducts = async (): Promise<Product[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(mockProducts), 500));
};

export const getProductById = async (id: string): Promise<Product | null> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProducts.find((product) => product.id === id) || null), 500);
  });
};

export const createProduct = async (product: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<Product> => {
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
    created_at: new Date(),
    updated_at: new Date(),
  };
  mockProducts.push(newProduct);
  return new Promise((resolve) => setTimeout(() => resolve(newProduct), 500));
};

export const updateProduct = async (id: string, product: Partial<Product>): Promise<Product | null> => {
  const index = mockProducts.findIndex((p) => p.id === id);
  if (index === -1) return null;
  
  const updatedProduct = { ...mockProducts[index], ...product, updated_at: new Date() };
  mockProducts[index] = updatedProduct;
  return new Promise((resolve) => setTimeout(() => resolve(updatedProduct), 500));
};

// Sku service
export const getSkusByProductId = async (productId: string): Promise<ProductSku[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockSkus.filter((sku) => sku.product_id === productId)), 500);
  });
};

export const createSku = async (sku: Omit<ProductSku, 'id' | 'created_at' | 'updated_at'>): Promise<ProductSku> => {
  const newSku: ProductSku = {
    ...sku,
    id: Date.now().toString(),
    created_at: new Date(),
    updated_at: new Date(),
  };
  mockSkus.push(newSku);
  return new Promise((resolve) => setTimeout(() => resolve(newSku), 500));
};

export const updateSku = async (id: string, sku: Partial<ProductSku>): Promise<ProductSku | null> => {
  const index = mockSkus.findIndex((s) => s.id === id);
  if (index === -1) return null;
  
  const updatedSku = { ...mockSkus[index], ...sku, updated_at: new Date() };
  mockSkus[index] = updatedSku;
  return new Promise((resolve) => setTimeout(() => resolve(updatedSku), 500));
};
