import { pool } from '../database';
import * as createUsersTable from "./001_create_table";
import * as createProductsTable from './002_create_product_table';
import * as createOrdersTable from './003_create_orders_table';
import * as createOrderItemsTable from './004_create_orders_item_table';

const migrations = [
    createUsersTable,
    createProductsTable,
    createOrdersTable,
    createOrderItemsTable
];

export async function runMigrations(): Promise<void> {
  console.log('📝 Migration lar boshlanmoqda...\n');

    try {
    for (const migration of migrations) {
      await migration.up(pool);
    }
    console.log('\n🎉 Barcha migration\'lar muvaffaqiyatli bajarildi!');
}
  
   catch (error) {
    console.error('❌ Migration xatosi:', error);
    throw error;
  }
}