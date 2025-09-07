import { z } from 'zod';

// Enum schemas
export const userRoleSchema = z.enum(['ADMIN', 'KASIR', 'SALES', 'PELANGGAN']);
export const itemStatusSchema = z.enum(['FOR_SALE', 'NOT_FOR_SALE', 'CAN_BUY_NOT_SELL']);
export const unitTypeSchema = z.enum(['BASE_UNIT', 'CONVERSION']);

// Company Profile schemas
export const companyProfileSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  history: z.string().nullable(),
  products: z.string().nullable(),
  services: z.string().nullable(),
  clients_partners: z.string().nullable(),
  contact_info: z.string().nullable(),
  additional_info: z.string().nullable(),
  logo_url: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type CompanyProfile = z.infer<typeof companyProfileSchema>;

export const createCompanyProfileInputSchema = z.object({
  name: z.string(),
  description: z.string().nullable().optional(),
  history: z.string().nullable().optional(),
  products: z.string().nullable().optional(),
  services: z.string().nullable().optional(),
  clients_partners: z.string().nullable().optional(),
  contact_info: z.string().nullable().optional(),
  additional_info: z.string().nullable().optional(),
  logo_url: z.string().nullable().optional()
});

export type CreateCompanyProfileInput = z.infer<typeof createCompanyProfileInputSchema>;

// User schemas
export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string(),
  password_hash: z.string(),
  full_name: z.string(),
  role: userRoleSchema,
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

export const createUserInputSchema = z.object({
  username: z.string(),
  email: z.string().email(),
  password: z.string().min(6),
  full_name: z.string(),
  role: userRoleSchema,
  is_active: z.boolean().default(true)
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

// Brand schemas
export const brandSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.coerce.date()
});

export type Brand = z.infer<typeof brandSchema>;

export const createBrandInputSchema = z.object({
  name: z.string(),
  description: z.string().nullable().optional()
});

export type CreateBrandInput = z.infer<typeof createBrandInputSchema>;

// Category schemas
export const categorySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  parent_id: z.number().nullable(),
  created_at: z.coerce.date()
});

export type Category = z.infer<typeof categorySchema>;

export const createCategoryInputSchema = z.object({
  name: z.string(),
  description: z.string().nullable().optional(),
  parent_id: z.number().nullable().optional()
});

export type CreateCategoryInput = z.infer<typeof createCategoryInputSchema>;

// Unit schemas
export const unitSchema = z.object({
  id: z.number(),
  code: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.coerce.date()
});

export type Unit = z.infer<typeof unitSchema>;

export const createUnitInputSchema = z.object({
  code: z.string(),
  name: z.string(),
  description: z.string().nullable().optional()
});

export type CreateUnitInput = z.infer<typeof createUnitInputSchema>;

// Item schemas
export const itemSchema = z.object({
  id: z.number(),
  code: z.string(),
  barcode: z.string().nullable(),
  sku: z.string().nullable(),
  name: z.string(),
  type: z.string().nullable(),
  variant: z.string().nullable(),
  stock_quantity: z.number().int(),
  unit_id: z.number(),
  category_id: z.number().nullable(),
  brand_id: z.number().nullable(),
  rack_code: z.string().nullable(),
  cost_price: z.number(),
  discount_percentage_1: z.number().nullable(),
  discount_percentage_2: z.number().nullable(),
  discount_percentage_3: z.number().nullable(),
  discount_percentage_4: z.number().nullable(),
  discount_rupiah: z.number().nullable(),
  net_weight: z.number().nullable(),
  status: itemStatusSchema,
  description: z.string().nullable(),
  display_on_website: z.boolean().default(false),
  shopee_link: z.string().nullable(),
  tiktok_link: z.string().nullable(),
  lazada_link: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Item = z.infer<typeof itemSchema>;

export const createItemInputSchema = z.object({
  code: z.string(),
  barcode: z.string().nullable().optional(),
  sku: z.string().nullable().optional(),
  name: z.string(),
  type: z.string().nullable().optional(),
  variant: z.string().nullable().optional(),
  stock_quantity: z.number().int().nonnegative(),
  unit_id: z.number(),
  category_id: z.number().nullable().optional(),
  brand_id: z.number().nullable().optional(),
  rack_code: z.string().nullable().optional(),
  cost_price: z.number().positive(),
  discount_percentage_1: z.number().min(0).max(100).nullable().optional(),
  discount_percentage_2: z.number().min(0).max(100).nullable().optional(),
  discount_percentage_3: z.number().min(0).max(100).nullable().optional(),
  discount_percentage_4: z.number().min(0).max(100).nullable().optional(),
  discount_rupiah: z.number().nonnegative().nullable().optional(),
  net_weight: z.number().positive().nullable().optional(),
  status: itemStatusSchema,
  description: z.string().nullable().optional(),
  display_on_website: z.boolean().optional(),
  shopee_link: z.string().nullable().optional(),
  tiktok_link: z.string().nullable().optional(),
  lazada_link: z.string().nullable().optional()
});

export type CreateItemInput = z.infer<typeof createItemInputSchema>;

// Item Unit Conversion schemas
export const itemUnitConversionSchema = z.object({
  id: z.number(),
  item_id: z.number(),
  unit_id: z.number(),
  unit_type: unitTypeSchema,
  conversion_quantity: z.number(),
  barcode: z.string().nullable(),
  sku: z.string().nullable(),
  points: z.number().nullable(),
  commission: z.number().nullable(),
  cost_price: z.number(),
  profit_percentage: z.number().nullable(),
  selling_price: z.number(),
  created_at: z.coerce.date()
});

export type ItemUnitConversion = z.infer<typeof itemUnitConversionSchema>;

export const createItemUnitConversionInputSchema = z.object({
  item_id: z.number(),
  unit_id: z.number(),
  unit_type: unitTypeSchema,
  conversion_quantity: z.number().positive(),
  barcode: z.string().nullable().optional(),
  sku: z.string().nullable().optional(),
  points: z.number().nonnegative().nullable().optional(),
  commission: z.number().nonnegative().nullable().optional(),
  cost_price: z.number().positive(),
  profit_percentage: z.number().min(0).max(100).nullable().optional(),
  selling_price: z.number().positive()
});

export type CreateItemUnitConversionInput = z.infer<typeof createItemUnitConversionInputSchema>;

// Item Price Level schemas (for retail and sales levels 1-15)
export const itemPriceLevelSchema = z.object({
  id: z.number(),
  item_id: z.number(),
  level_type: z.enum(['RETAIL', 'SALES']),
  level_number: z.number().int().min(1).max(15),
  price: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type ItemPriceLevel = z.infer<typeof itemPriceLevelSchema>;

export const createItemPriceLevelInputSchema = z.object({
  item_id: z.number(),
  level_type: z.enum(['RETAIL', 'SALES']),
  level_number: z.number().int().min(1).max(15),
  price: z.number().positive()
});

export type CreateItemPriceLevelInput = z.infer<typeof createItemPriceLevelInputSchema>;

// Supplier schemas
export const supplierSchema = z.object({
  id: z.number(),
  code: z.string(),
  name: z.string(),
  address: z.string().nullable(),
  city_district: z.string().nullable(),
  regency_municipality: z.string().nullable(),
  province: z.string().nullable(),
  phone_number: z.string().nullable(),
  mobile_number: z.string().nullable(),
  npwp: z.string().nullable(),
  bank_name: z.string().nullable(),
  account_number_1: z.string().nullable(),
  account_number_2: z.string().nullable(),
  account_holder_name_1: z.string().nullable(),
  account_holder_name_2: z.string().nullable(),
  due_date: z.number().int().nullable(),
  notes: z.string().nullable(),
  google_maps_link: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Supplier = z.infer<typeof supplierSchema>;

export const createSupplierInputSchema = z.object({
  code: z.string(),
  name: z.string(),
  address: z.string().nullable().optional(),
  city_district: z.string().nullable().optional(),
  regency_municipality: z.string().nullable().optional(),
  province: z.string().nullable().optional(),
  phone_number: z.string().nullable().optional(),
  mobile_number: z.string().nullable().optional(),
  npwp: z.string().nullable().optional(),
  bank_name: z.string().nullable().optional(),
  account_number_1: z.string().nullable().optional(),
  account_number_2: z.string().nullable().optional(),
  account_holder_name_1: z.string().nullable().optional(),
  account_holder_name_2: z.string().nullable().optional(),
  due_date: z.number().int().positive().nullable().optional(),
  notes: z.string().nullable().optional(),
  google_maps_link: z.string().nullable().optional()
});

export type CreateSupplierInput = z.infer<typeof createSupplierInputSchema>;

// Customer schemas
export const customerSchema = z.object({
  id: z.number(),
  code: z.string(),
  name: z.string(),
  address: z.string().nullable(),
  city_district: z.string().nullable(),
  regency_municipality: z.string().nullable(),
  mobile_number: z.string().nullable(),
  phone_number: z.string().nullable(),
  email: z.string().nullable(),
  postal_code: z.string().nullable(),
  customer_points: z.number().int().default(0),
  shipping_freight: z.number().nullable(),
  notes: z.string().nullable(),
  google_maps_link: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Customer = z.infer<typeof customerSchema>;

export const createCustomerInputSchema = z.object({
  code: z.string(),
  name: z.string(),
  address: z.string().nullable().optional(),
  city_district: z.string().nullable().optional(),
  regency_municipality: z.string().nullable().optional(),
  mobile_number: z.string().nullable().optional(),
  phone_number: z.string().nullable().optional(),
  email: z.string().email().nullable().optional(),
  postal_code: z.string().nullable().optional(),
  customer_points: z.number().int().nonnegative().optional(),
  shipping_freight: z.number().nonnegative().nullable().optional(),
  notes: z.string().nullable().optional(),
  google_maps_link: z.string().nullable().optional()
});

export type CreateCustomerInput = z.infer<typeof createCustomerInputSchema>;

// Salesperson schemas
export const salespersonSchema = z.object({
  id: z.number(),
  code: z.string(),
  name: z.string(),
  address: z.string().nullable(),
  city_district: z.string().nullable(),
  regency_municipality: z.string().nullable(),
  province: z.string().nullable(),
  mobile_number_1: z.string().nullable(),
  mobile_number_2: z.string().nullable(),
  work_area: z.string().nullable(),
  google_maps_link: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Salesperson = z.infer<typeof salespersonSchema>;

export const createSalespersonInputSchema = z.object({
  code: z.string(),
  name: z.string(),
  address: z.string().nullable().optional(),
  city_district: z.string().nullable().optional(),
  regency_municipality: z.string().nullable().optional(),
  province: z.string().nullable().optional(),
  mobile_number_1: z.string().nullable().optional(),
  mobile_number_2: z.string().nullable().optional(),
  work_area: z.string().nullable().optional(),
  google_maps_link: z.string().nullable().optional()
});

export type CreateSalespersonInput = z.infer<typeof createSalespersonInputSchema>;

// Bank schemas
export const bankSchema = z.object({
  id: z.number(),
  name: z.string(),
  account_number: z.string(),
  account_holder_name: z.string(),
  is_active: z.boolean().default(true),
  description: z.string().nullable(),
  created_at: z.coerce.date()
});

export type Bank = z.infer<typeof bankSchema>;

export const createBankInputSchema = z.object({
  name: z.string(),
  account_number: z.string(),
  account_holder_name: z.string(),
  is_active: z.boolean().optional(),
  description: z.string().nullable().optional()
});

export type CreateBankInput = z.infer<typeof createBankInputSchema>;

// Purchase Transaction schemas
export const purchaseTransactionSchema = z.object({
  id: z.number(),
  transaction_number: z.string(),
  supplier_id: z.number(),
  transaction_date: z.coerce.date(),
  total_amount: z.number(),
  discount_amount: z.number().nullable(),
  tax_amount: z.number().nullable(),
  net_amount: z.number(),
  notes: z.string().nullable(),
  status: z.enum(['PENDING', 'COMPLETED', 'CANCELLED']),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type PurchaseTransaction = z.infer<typeof purchaseTransactionSchema>;

export const createPurchaseTransactionInputSchema = z.object({
  transaction_number: z.string(),
  supplier_id: z.number(),
  transaction_date: z.coerce.date(),
  total_amount: z.number().positive(),
  discount_amount: z.number().nonnegative().nullable().optional(),
  tax_amount: z.number().nonnegative().nullable().optional(),
  net_amount: z.number().positive(),
  notes: z.string().nullable().optional(),
  status: z.enum(['PENDING', 'COMPLETED', 'CANCELLED']).default('PENDING')
});

export type CreatePurchaseTransactionInput = z.infer<typeof createPurchaseTransactionInputSchema>;

// Purchase Transaction Item schemas
export const purchaseTransactionItemSchema = z.object({
  id: z.number(),
  purchase_transaction_id: z.number(),
  item_id: z.number(),
  quantity: z.number(),
  unit_id: z.number(),
  unit_price: z.number(),
  discount_percentage: z.number().nullable(),
  discount_amount: z.number().nullable(),
  total_price: z.number(),
  created_at: z.coerce.date()
});

export type PurchaseTransactionItem = z.infer<typeof purchaseTransactionItemSchema>;

export const createPurchaseTransactionItemInputSchema = z.object({
  purchase_transaction_id: z.number(),
  item_id: z.number(),
  quantity: z.number().positive(),
  unit_id: z.number(),
  unit_price: z.number().positive(),
  discount_percentage: z.number().min(0).max(100).nullable().optional(),
  discount_amount: z.number().nonnegative().nullable().optional(),
  total_price: z.number().positive()
});

export type CreatePurchaseTransactionItemInput = z.infer<typeof createPurchaseTransactionItemInputSchema>;

// Sales Transaction schemas
export const salesTransactionSchema = z.object({
  id: z.number(),
  transaction_number: z.string(),
  customer_id: z.number().nullable(),
  salesperson_id: z.number().nullable(),
  transaction_date: z.coerce.date(),
  total_amount: z.number(),
  discount_amount: z.number().nullable(),
  tax_amount: z.number().nullable(),
  net_amount: z.number(),
  payment_method: z.enum(['CASH', 'TRANSFER', 'CREDIT_CARD', 'DEBIT_CARD', 'E_WALLET']),
  notes: z.string().nullable(),
  status: z.enum(['PENDING', 'COMPLETED', 'CANCELLED']),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type SalesTransaction = z.infer<typeof salesTransactionSchema>;

export const createSalesTransactionInputSchema = z.object({
  transaction_number: z.string(),
  customer_id: z.number().nullable().optional(),
  salesperson_id: z.number().nullable().optional(),
  transaction_date: z.coerce.date(),
  total_amount: z.number().positive(),
  discount_amount: z.number().nonnegative().nullable().optional(),
  tax_amount: z.number().nonnegative().nullable().optional(),
  net_amount: z.number().positive(),
  payment_method: z.enum(['CASH', 'TRANSFER', 'CREDIT_CARD', 'DEBIT_CARD', 'E_WALLET']),
  notes: z.string().nullable().optional(),
  status: z.enum(['PENDING', 'COMPLETED', 'CANCELLED']).default('PENDING')
});

export type CreateSalesTransactionInput = z.infer<typeof createSalesTransactionInputSchema>;

// Sales Transaction Item schemas
export const salesTransactionItemSchema = z.object({
  id: z.number(),
  sales_transaction_id: z.number(),
  item_id: z.number(),
  quantity: z.number(),
  unit_id: z.number(),
  unit_price: z.number(),
  discount_percentage: z.number().nullable(),
  discount_amount: z.number().nullable(),
  total_price: z.number(),
  created_at: z.coerce.date()
});

export type SalesTransactionItem = z.infer<typeof salesTransactionItemSchema>;

export const createSalesTransactionItemInputSchema = z.object({
  sales_transaction_id: z.number(),
  item_id: z.number(),
  quantity: z.number().positive(),
  unit_id: z.number(),
  unit_price: z.number().positive(),
  discount_percentage: z.number().min(0).max(100).nullable().optional(),
  discount_amount: z.number().nonnegative().nullable().optional(),
  total_price: z.number().positive()
});

export type CreateSalesTransactionItemInput = z.infer<typeof createSalesTransactionItemInputSchema>;

// Article schemas (for company profile)
export const articleSchema = z.object({
  id: z.number(),
  title: z.string(),
  content: z.string(),
  summary: z.string().nullable(),
  image_url: z.string().nullable(),
  is_published: z.boolean().default(false),
  published_at: z.coerce.date().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Article = z.infer<typeof articleSchema>;

export const createArticleInputSchema = z.object({
  title: z.string(),
  content: z.string(),
  summary: z.string().nullable().optional(),
  image_url: z.string().nullable().optional(),
  is_published: z.boolean().optional()
});

export type CreateArticleInput = z.infer<typeof createArticleInputSchema>;

// Dashboard summary schemas
export const dashboardSummarySchema = z.object({
  total_sales: z.number(),
  total_purchases: z.number(),
  total_profit: z.number(),
  total_costs: z.number(),
  active_stores: z.number().int(),
  website_visits: z.number().int(),
  period_start: z.coerce.date(),
  period_end: z.coerce.date()
});

export type DashboardSummary = z.infer<typeof dashboardSummarySchema>;

export const getDashboardSummaryInputSchema = z.object({
  year: z.number().int().min(2000).max(2100),
  month: z.number().int().min(1).max(12).optional()
});

export type GetDashboardSummaryInput = z.infer<typeof getDashboardSummaryInputSchema>;