import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  createCompanyProfileInputSchema,
  createUserInputSchema,
  createBrandInputSchema,
  createCategoryInputSchema,
  createUnitInputSchema,
  createItemInputSchema,
  createItemUnitConversionInputSchema,
  createItemPriceLevelInputSchema,
  createSupplierInputSchema,
  createCustomerInputSchema,
  createSalespersonInputSchema,
  createBankInputSchema,
  createPurchaseTransactionInputSchema,
  createPurchaseTransactionItemInputSchema,
  createSalesTransactionInputSchema,
  createSalesTransactionItemInputSchema,
  createArticleInputSchema,
  getDashboardSummaryInputSchema
} from './schema';

// Import handlers
import { createCompanyProfile } from './handlers/create_company_profile';
import { getCompanyProfile } from './handlers/get_company_profile';
import { createUser } from './handlers/create_user';
import { getUsers } from './handlers/get_users';
import { createBrand } from './handlers/create_brand';
import { getBrands } from './handlers/get_brands';
import { createCategory } from './handlers/create_category';
import { getCategories } from './handlers/get_categories';
import { createUnit } from './handlers/create_unit';
import { getUnits } from './handlers/get_units';
import { createItem } from './handlers/create_item';
import { getItems } from './handlers/get_items';
import { duplicateItem } from './handlers/duplicate_item';
import { createItemUnitConversion } from './handlers/create_item_unit_conversion';
import { getItemUnitConversions } from './handlers/get_item_unit_conversions';
import { createItemPriceLevel } from './handlers/create_item_price_level';
import { getItemPriceLevels } from './handlers/get_item_price_levels';
import { createSupplier } from './handlers/create_supplier';
import { getSuppliers } from './handlers/get_suppliers';
import { createCustomer } from './handlers/create_customer';
import { getCustomers } from './handlers/get_customers';
import { createSalesperson } from './handlers/create_salesperson';
import { getSalespersons } from './handlers/get_salespersons';
import { createBank } from './handlers/create_bank';
import { getBanks } from './handlers/get_banks';
import { createPurchaseTransaction } from './handlers/create_purchase_transaction';
import { getPurchaseTransactions } from './handlers/get_purchase_transactions';
import { createPurchaseTransactionItem } from './handlers/create_purchase_transaction_item';
import { createSalesTransaction } from './handlers/create_sales_transaction';
import { getSalesTransactions } from './handlers/get_sales_transactions';
import { createSalesTransactionItem } from './handlers/create_sales_transaction_item';
import { createArticle } from './handlers/create_article';
import { getArticles } from './handlers/get_articles';
import { getDashboardSummary } from './handlers/get_dashboard_summary';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Company Profile Management
  createCompanyProfile: publicProcedure
    .input(createCompanyProfileInputSchema)
    .mutation(({ input }) => createCompanyProfile(input)),
  
  getCompanyProfile: publicProcedure
    .query(() => getCompanyProfile()),

  // User Management
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),
  
  getUsers: publicProcedure
    .query(() => getUsers()),

  // Brand Management
  createBrand: publicProcedure
    .input(createBrandInputSchema)
    .mutation(({ input }) => createBrand(input)),
  
  getBrands: publicProcedure
    .query(() => getBrands()),

  // Category Management
  createCategory: publicProcedure
    .input(createCategoryInputSchema)
    .mutation(({ input }) => createCategory(input)),
  
  getCategories: publicProcedure
    .query(() => getCategories()),

  // Unit Management
  createUnit: publicProcedure
    .input(createUnitInputSchema)
    .mutation(({ input }) => createUnit(input)),
  
  getUnits: publicProcedure
    .query(() => getUnits()),

  // Item Management
  createItem: publicProcedure
    .input(createItemInputSchema)
    .mutation(({ input }) => createItem(input)),
  
  getItems: publicProcedure
    .query(() => getItems()),
  
  duplicateItem: publicProcedure
    .input(z.object({ itemId: z.number() }))
    .mutation(({ input }) => duplicateItem(input.itemId)),

  // Item Unit Conversions
  createItemUnitConversion: publicProcedure
    .input(createItemUnitConversionInputSchema)
    .mutation(({ input }) => createItemUnitConversion(input)),
  
  getItemUnitConversions: publicProcedure
    .input(z.object({ itemId: z.number().optional() }))
    .query(({ input }) => getItemUnitConversions(input.itemId)),

  // Item Price Levels
  createItemPriceLevel: publicProcedure
    .input(createItemPriceLevelInputSchema)
    .mutation(({ input }) => createItemPriceLevel(input)),
  
  getItemPriceLevels: publicProcedure
    .input(z.object({ itemId: z.number().optional() }))
    .query(({ input }) => getItemPriceLevels(input.itemId)),

  // Supplier Management
  createSupplier: publicProcedure
    .input(createSupplierInputSchema)
    .mutation(({ input }) => createSupplier(input)),
  
  getSuppliers: publicProcedure
    .query(() => getSuppliers()),

  // Customer Management
  createCustomer: publicProcedure
    .input(createCustomerInputSchema)
    .mutation(({ input }) => createCustomer(input)),
  
  getCustomers: publicProcedure
    .query(() => getCustomers()),

  // Salesperson Management
  createSalesperson: publicProcedure
    .input(createSalespersonInputSchema)
    .mutation(({ input }) => createSalesperson(input)),
  
  getSalespersons: publicProcedure
    .query(() => getSalespersons()),

  // Bank Management
  createBank: publicProcedure
    .input(createBankInputSchema)
    .mutation(({ input }) => createBank(input)),
  
  getBanks: publicProcedure
    .query(() => getBanks()),

  // Purchase Transactions
  createPurchaseTransaction: publicProcedure
    .input(createPurchaseTransactionInputSchema)
    .mutation(({ input }) => createPurchaseTransaction(input)),
  
  getPurchaseTransactions: publicProcedure
    .query(() => getPurchaseTransactions()),
  
  createPurchaseTransactionItem: publicProcedure
    .input(createPurchaseTransactionItemInputSchema)
    .mutation(({ input }) => createPurchaseTransactionItem(input)),

  // Sales Transactions
  createSalesTransaction: publicProcedure
    .input(createSalesTransactionInputSchema)
    .mutation(({ input }) => createSalesTransaction(input)),
  
  getSalesTransactions: publicProcedure
    .query(() => getSalesTransactions()),
  
  createSalesTransactionItem: publicProcedure
    .input(createSalesTransactionItemInputSchema)
    .mutation(({ input }) => createSalesTransactionItem(input)),

  // Article Management
  createArticle: publicProcedure
    .input(createArticleInputSchema)
    .mutation(({ input }) => createArticle(input)),
  
  getArticles: publicProcedure
    .input(z.object({ publishedOnly: z.boolean().optional() }))
    .query(({ input }) => getArticles(input.publishedOnly)),

  // Dashboard
  getDashboardSummary: publicProcedure
    .input(getDashboardSummaryInputSchema)
    .query(({ input }) => getDashboardSummary(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();