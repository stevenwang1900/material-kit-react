// Product types
export interface Category {
  id: string;
  name: string;
  parent_id: string;
  level: 1 | 2 | 3;
  sort_order: number;
  is_enabled: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Brand {
  id: string;
  name: string;
  logo_url: string;
  initial: string;
  is_enabled: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Attribute {
  id: string;
  name: string;
  type: 'key' | 'sale' | 'spec';
  is_required: boolean;
  is_searchable: boolean;
  value_type: 'text' | 'number' | 'enum';
  optional_values: string[];
  created_at: Date;
  updated_at: Date;
}

export interface CategoryAttribute {
  category_id: string;
  attribute_id: string;
  sort_order: number;
}

export interface Product {
  id: string;
  name: string;
  category_id: string;
  brand_id: string;
  description: string;
  main_image: string;
  image_gallery: string[];
  status: 0 | 1 | 2; // 0: inactive, 1: active, 2: deleted
  created_at: Date;
  updated_at: Date;
}

export interface ProductSku {
  id: string;
  product_id: string;
  sku_code: string;
  sale_attributes: Record<string, string>;
  sale_price: number;
  market_price: number;
  stock: number;
  warning_stock: number;
  thumb_image: string;
  created_at: Date;
  updated_at: Date;
}
