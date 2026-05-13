/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";
import { revalidatePath } from "next/cache";
import { prisma as db } from "./prisma";

/**
 * Ye file humara "Server-side Controller" hai. 
 * Isme 'as any' use kiya hai taaki Prisma models ko dynamically access kiya ja sake.
 */

// 1. READ (with Pagination)
export async function getAllRecords(model: string, page: number = 0, limit: number = 10) {
  try {
    const [data, total] = await Promise.all([
      (db as any)[model].findMany({
        skip: page * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      (db as any)[model].count(),
    ]);
    return { data, total, success: true };
  } catch (error) {
    console.error(`Fetch Error [${model}]:`, error);
    return { data: [], total: 0, success: false };
  }
}

// 2. CREATE
export async function createRecord(model: string, data: any, path: string) {
  try {
    const result = await (db as any)[model].create({ data });
    revalidatePath(path);
    return { success: true, data: result };
  } catch (error) {
    return { success: false, error: "Creation failed" };
  }
}

// 3. UPDATE
export async function updateRecord(model: string, id: string, data: any, path: string) {
  try {
    const result = await (db as any)[model].update({
      where: { id },
      data,
    });
    revalidatePath(path);
    return { success: true, data: result };
  } catch (error) {
    return { success: false, error: "Update failed" };
  }
}

// 4. DELETE
export async function deleteRecord(model: string, id: string, path: string) {
  try {
    await (db as any)[model].delete({ where: { id } });
    revalidatePath(path);
    return { success: true };
  } catch (error) {
    return { success: false, error: "Deletion failed" };
  }
}