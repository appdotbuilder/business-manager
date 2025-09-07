import { type CreateSalespersonInput, type Salesperson } from '../schema';

export const createSalesperson = async (input: CreateSalespersonInput): Promise<Salesperson> => {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is to create a new salesperson and persist it in the database.
    // Salespersons are linked to sales transactions for commission tracking and territory management.
    return Promise.resolve({
        id: 0, // Placeholder ID
        code: input.code,
        name: input.name,
        address: input.address || null,
        city_district: input.city_district || null,
        regency_municipality: input.regency_municipality || null,
        province: input.province || null,
        mobile_number_1: input.mobile_number_1 || null,
        mobile_number_2: input.mobile_number_2 || null,
        work_area: input.work_area || null,
        google_maps_link: input.google_maps_link || null,
        created_at: new Date(),
        updated_at: new Date()
    } as Salesperson);
};