import { 
  serial, 
  text, 
  pgTable, 
  timestamp, 
  numeric, 
  integer, 
  boolean, 
  pgEnum
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const userRoleEnum = pgEnum('user_role', ['ADMIN', 'KASIR', 'SALES', 'PELANGGAN']);
export const itemStatusEnum = pgEnum('item_status', ['FOR_SALE', 'NOT_FOR_SALE', 'CAN_BUY_NOT_SELL']);
export const unitTypeEnum = pgEnum('unit_type', ['BASE_UNIT', 'CONVERSION']);
export const transactionStatusEnum = pgEnum('transaction_status', ['PENDING', 'COMPLETED', 'CANCELLED']);
export const paymentMethodEnum = pgEnum('payment_method', ['CASH', 'TRANSFER', 'CREDIT_CARD', 'DEBIT_CARD', 'E_WALLET']);
export const priceLevelTypeEnum = pgEnum('price_level_type', ['RETAIL', 'SALES']);

// Company Profile table
export const companyProfileTable = pgTable('company_profiles', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  history: text('history'),
  products: text('products'),
  services: text('services'),
  clients_partners: text('clients_partners'),
  contact_info: text('contact_info'),
  additional_info: text('additional_info'),
  logo_url: text('logo_url'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  email: text('email').notNull().unique(),
  password_hash: text('password_hash').notNull(),
  full_name: text('full_name').notNull(),
  role: userRoleEnum('role').notNull(),
  is_active: boolean('is_active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Brands table
export const brandsTable = pgTable('brands', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Categories table
export const categoriesTable = pgTable('categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  parent_id: integer('parent_id'),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Units table
export const unitsTable = pgTable('units', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  description: text('description'),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Items table
export const itemsTable = pgTable('items', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  barcode: text('barcode'),
  sku: text('sku'),
  name: text('name').notNull(),
  type: text('type'),
  variant: text('variant'),
  stock_quantity: integer('stock_quantity').notNull().default(0),
  unit_id: integer('unit_id').notNull(),
  category_id: integer('category_id'),
  brand_id: integer('brand_id'),
  rack_code: text('rack_code'),
  cost_price: numeric('cost_price', { precision: 15, scale: 2 }).notNull(),
  discount_percentage_1: numeric('discount_percentage_1', { precision: 5, scale: 2 }),
  discount_percentage_2: numeric('discount_percentage_2', { precision: 5, scale: 2 }),
  discount_percentage_3: numeric('discount_percentage_3', { precision: 5, scale: 2 }),
  discount_percentage_4: numeric('discount_percentage_4', { precision: 5, scale: 2 }),
  discount_rupiah: numeric('discount_rupiah', { precision: 15, scale: 2 }),
  net_weight: numeric('net_weight', { precision: 10, scale: 3 }),
  status: itemStatusEnum('status').notNull(),
  description: text('description'),
  display_on_website: boolean('display_on_website').default(false).notNull(),
  shopee_link: text('shopee_link'),
  tiktok_link: text('tiktok_link'),
  lazada_link: text('lazada_link'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Item Unit Conversions table
export const itemUnitConversionsTable = pgTable('item_unit_conversions', {
  id: serial('id').primaryKey(),
  item_id: integer('item_id').notNull(),
  unit_id: integer('unit_id').notNull(),
  unit_type: unitTypeEnum('unit_type').notNull(),
  conversion_quantity: numeric('conversion_quantity', { precision: 10, scale: 4 }).notNull(),
  barcode: text('barcode'),
  sku: text('sku'),
  points: numeric('points', { precision: 10, scale: 2 }),
  commission: numeric('commission', { precision: 10, scale: 2 }),
  cost_price: numeric('cost_price', { precision: 15, scale: 2 }).notNull(),
  profit_percentage: numeric('profit_percentage', { precision: 5, scale: 2 }),
  selling_price: numeric('selling_price', { precision: 15, scale: 2 }).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Item Price Levels table (for retail and sales levels 1-15)
export const itemPriceLevelsTable = pgTable('item_price_levels', {
  id: serial('id').primaryKey(),
  item_id: integer('item_id').notNull(),
  level_type: priceLevelTypeEnum('level_type').notNull(),
  level_number: integer('level_number').notNull(),
  price: numeric('price', { precision: 15, scale: 2 }).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Suppliers table
export const suppliersTable = pgTable('suppliers', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  address: text('address'),
  city_district: text('city_district'),
  regency_municipality: text('regency_municipality'),
  province: text('province'),
  phone_number: text('phone_number'),
  mobile_number: text('mobile_number'),
  npwp: text('npwp'),
  bank_name: text('bank_name'),
  account_number_1: text('account_number_1'),
  account_number_2: text('account_number_2'),
  account_holder_name_1: text('account_holder_name_1'),
  account_holder_name_2: text('account_holder_name_2'),
  due_date: integer('due_date'),
  notes: text('notes'),
  google_maps_link: text('google_maps_link'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Customers table
export const customersTable = pgTable('customers', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  address: text('address'),
  city_district: text('city_district'),
  regency_municipality: text('regency_municipality'),
  mobile_number: text('mobile_number'),
  phone_number: text('phone_number'),
  email: text('email'),
  postal_code: text('postal_code'),
  customer_points: integer('customer_points').default(0).notNull(),
  shipping_freight: numeric('shipping_freight', { precision: 10, scale: 2 }),
  notes: text('notes'),
  google_maps_link: text('google_maps_link'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Salespersons table
export const salespersonsTable = pgTable('salespersons', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  address: text('address'),
  city_district: text('city_district'),
  regency_municipality: text('regency_municipality'),
  province: text('province'),
  mobile_number_1: text('mobile_number_1'),
  mobile_number_2: text('mobile_number_2'),
  work_area: text('work_area'),
  google_maps_link: text('google_maps_link'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Banks table
export const banksTable = pgTable('banks', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  account_number: text('account_number').notNull(),
  account_holder_name: text('account_holder_name').notNull(),
  is_active: boolean('is_active').default(true).notNull(),
  description: text('description'),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Purchase Transactions table
export const purchaseTransactionsTable = pgTable('purchase_transactions', {
  id: serial('id').primaryKey(),
  transaction_number: text('transaction_number').notNull().unique(),
  supplier_id: integer('supplier_id').notNull(),
  transaction_date: timestamp('transaction_date').notNull(),
  total_amount: numeric('total_amount', { precision: 15, scale: 2 }).notNull(),
  discount_amount: numeric('discount_amount', { precision: 15, scale: 2 }),
  tax_amount: numeric('tax_amount', { precision: 15, scale: 2 }),
  net_amount: numeric('net_amount', { precision: 15, scale: 2 }).notNull(),
  notes: text('notes'),
  status: transactionStatusEnum('status').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Purchase Transaction Items table
export const purchaseTransactionItemsTable = pgTable('purchase_transaction_items', {
  id: serial('id').primaryKey(),
  purchase_transaction_id: integer('purchase_transaction_id').notNull(),
  item_id: integer('item_id').notNull(),
  quantity: numeric('quantity', { precision: 10, scale: 4 }).notNull(),
  unit_id: integer('unit_id').notNull(),
  unit_price: numeric('unit_price', { precision: 15, scale: 2 }).notNull(),
  discount_percentage: numeric('discount_percentage', { precision: 5, scale: 2 }),
  discount_amount: numeric('discount_amount', { precision: 15, scale: 2 }),
  total_price: numeric('total_price', { precision: 15, scale: 2 }).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Sales Transactions table
export const salesTransactionsTable = pgTable('sales_transactions', {
  id: serial('id').primaryKey(),
  transaction_number: text('transaction_number').notNull().unique(),
  customer_id: integer('customer_id'),
  salesperson_id: integer('salesperson_id'),
  transaction_date: timestamp('transaction_date').notNull(),
  total_amount: numeric('total_amount', { precision: 15, scale: 2 }).notNull(),
  discount_amount: numeric('discount_amount', { precision: 15, scale: 2 }),
  tax_amount: numeric('tax_amount', { precision: 15, scale: 2 }),
  net_amount: numeric('net_amount', { precision: 15, scale: 2 }).notNull(),
  payment_method: paymentMethodEnum('payment_method').notNull(),
  notes: text('notes'),
  status: transactionStatusEnum('status').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Sales Transaction Items table
export const salesTransactionItemsTable = pgTable('sales_transaction_items', {
  id: serial('id').primaryKey(),
  sales_transaction_id: integer('sales_transaction_id').notNull(),
  item_id: integer('item_id').notNull(),
  quantity: numeric('quantity', { precision: 10, scale: 4 }).notNull(),
  unit_id: integer('unit_id').notNull(),
  unit_price: numeric('unit_price', { precision: 15, scale: 2 }).notNull(),
  discount_percentage: numeric('discount_percentage', { precision: 5, scale: 2 }),
  discount_amount: numeric('discount_amount', { precision: 15, scale: 2 }),
  total_price: numeric('total_price', { precision: 15, scale: 2 }).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Articles table (for company profile)
export const articlesTable = pgTable('articles', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  content: text('content').notNull(),
  summary: text('summary'),
  image_url: text('image_url'),
  is_published: boolean('is_published').default(false).notNull(),
  published_at: timestamp('published_at'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Relations
export const categoriesRelations = relations(categoriesTable, ({ one, many }) => ({
  parent: one(categoriesTable, {
    fields: [categoriesTable.parent_id],
    references: [categoriesTable.id],
    relationName: 'CategoryParent'
  }),
  children: many(categoriesTable, { relationName: 'CategoryParent' }),
  items: many(itemsTable)
}));

export const itemsRelations = relations(itemsTable, ({ one, many }) => ({
  unit: one(unitsTable, {
    fields: [itemsTable.unit_id],
    references: [unitsTable.id]
  }),
  category: one(categoriesTable, {
    fields: [itemsTable.category_id],
    references: [categoriesTable.id]
  }),
  brand: one(brandsTable, {
    fields: [itemsTable.brand_id],
    references: [brandsTable.id]
  }),
  unitConversions: many(itemUnitConversionsTable),
  priceLevels: many(itemPriceLevelsTable),
  purchaseTransactionItems: many(purchaseTransactionItemsTable),
  salesTransactionItems: many(salesTransactionItemsTable)
}));

export const itemUnitConversionsRelations = relations(itemUnitConversionsTable, ({ one }) => ({
  item: one(itemsTable, {
    fields: [itemUnitConversionsTable.item_id],
    references: [itemsTable.id]
  }),
  unit: one(unitsTable, {
    fields: [itemUnitConversionsTable.unit_id],
    references: [unitsTable.id]
  })
}));

export const itemPriceLevelsRelations = relations(itemPriceLevelsTable, ({ one }) => ({
  item: one(itemsTable, {
    fields: [itemPriceLevelsTable.item_id],
    references: [itemsTable.id]
  })
}));

export const purchaseTransactionsRelations = relations(purchaseTransactionsTable, ({ one, many }) => ({
  supplier: one(suppliersTable, {
    fields: [purchaseTransactionsTable.supplier_id],
    references: [suppliersTable.id]
  }),
  items: many(purchaseTransactionItemsTable)
}));

export const purchaseTransactionItemsRelations = relations(purchaseTransactionItemsTable, ({ one }) => ({
  purchaseTransaction: one(purchaseTransactionsTable, {
    fields: [purchaseTransactionItemsTable.purchase_transaction_id],
    references: [purchaseTransactionsTable.id]
  }),
  item: one(itemsTable, {
    fields: [purchaseTransactionItemsTable.item_id],
    references: [itemsTable.id]
  }),
  unit: one(unitsTable, {
    fields: [purchaseTransactionItemsTable.unit_id],
    references: [unitsTable.id]
  })
}));

export const salesTransactionsRelations = relations(salesTransactionsTable, ({ one, many }) => ({
  customer: one(customersTable, {
    fields: [salesTransactionsTable.customer_id],
    references: [customersTable.id]
  }),
  salesperson: one(salespersonsTable, {
    fields: [salesTransactionsTable.salesperson_id],
    references: [salespersonsTable.id]
  }),
  items: many(salesTransactionItemsTable)
}));

export const salesTransactionItemsRelations = relations(salesTransactionItemsTable, ({ one }) => ({
  salesTransaction: one(salesTransactionsTable, {
    fields: [salesTransactionItemsTable.sales_transaction_id],
    references: [salesTransactionsTable.id]
  }),
  item: one(itemsTable, {
    fields: [salesTransactionItemsTable.item_id],
    references: [itemsTable.id]
  }),
  unit: one(unitsTable, {
    fields: [salesTransactionItemsTable.unit_id],
    references: [unitsTable.id]
  })
}));

export const suppliersRelations = relations(suppliersTable, ({ many }) => ({
  purchaseTransactions: many(purchaseTransactionsTable)
}));

export const customersRelations = relations(customersTable, ({ many }) => ({
  salesTransactions: many(salesTransactionsTable)
}));

export const salespersonsRelations = relations(salespersonsTable, ({ many }) => ({
  salesTransactions: many(salesTransactionsTable)
}));

export const brandsRelations = relations(brandsTable, ({ many }) => ({
  items: many(itemsTable)
}));

export const unitsRelations = relations(unitsTable, ({ many }) => ({
  items: many(itemsTable),
  itemUnitConversions: many(itemUnitConversionsTable),
  purchaseTransactionItems: many(purchaseTransactionItemsTable),
  salesTransactionItems: many(salesTransactionItemsTable)
}));

// Export all tables for proper query building
export const tables = {
  companyProfile: companyProfileTable,
  users: usersTable,
  brands: brandsTable,
  categories: categoriesTable,
  units: unitsTable,
  items: itemsTable,
  itemUnitConversions: itemUnitConversionsTable,
  itemPriceLevels: itemPriceLevelsTable,
  suppliers: suppliersTable,
  customers: customersTable,
  salespersons: salespersonsTable,
  banks: banksTable,
  purchaseTransactions: purchaseTransactionsTable,
  purchaseTransactionItems: purchaseTransactionItemsTable,
  salesTransactions: salesTransactionsTable,
  salesTransactionItems: salesTransactionItemsTable,
  articles: articlesTable
};