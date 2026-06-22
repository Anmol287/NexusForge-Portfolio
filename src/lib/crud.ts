/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";
import { revalidatePath } from "next/cache";
import { prisma as db } from "./prisma";
import bcrypt from "bcryptjs";

/**
 * Ye file humara "Server-side Controller" hai.
 * Isme 'as any' use kiya hai taaki Prisma models ko dynamically access kiya ja sake.
 */

const VALID_MODELS = ["profile", "education", "experience", "project", "skill", "message", "admin"] as const;
type ValidModel = typeof VALID_MODELS[number];

function validateModel(model: string): asserts model is ValidModel {
  if (!VALID_MODELS.includes(model as any)) {
    throw new Error(`Unauthorized or invalid model: ${model}`);
  }
}

// 1. READ (with Pagination)
export async function getAllRecords(
  model: string,
  page: number = 0,
  limit: number = 10,
  filters: Record<string, any>,
) {
  validateModel(model);
  try {
    const whereClause: any = {};
    //search logic
    Object.keys(filters).forEach((key) => {
      const value = filters[key];

      // Sirf unhi fields ko handle karenge jinme user ne kuch bhara/select kiya hai
      if (value !== undefined && value !== null && value !== "") {
        // Agar value string hai (like name, title, description), toh SEARCH mode
        if (typeof value === "string") {
          whereClause[key] = {
            contains: value,
            mode: "insensitive", // Case (Capital/Small) ki tension khatam
          };
        } else {
          // Agar value dropdown/boolean hai, toh EXACT MATCH mode
          whereClause[key] = value;
        }
      }
    });

    // db call
    const [data, total] = await Promise.all([
      (db as any)[model].findMany({
        where: whereClause,
        skip: page * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      (db as any)[model].count({ where: whereClause }),
    ]);
    return { data, total, success: true };
  } catch (error) {
    console.error(`Fetch Error [${model}]:`, error);
    return { data: [], total: 0, success: false };
  }
}

// 2. CREATE
export async function createRecord(model: string, data: any, path: string) {
  validateModel(model);
  try {
    if (model === "admin" && data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    const result = await (db as any)[model].create({ data });
    revalidatePath(path);
    return { success: true, 
      // message: "Created successfully! 🚀", 
      data: result };
  } catch (error) {
    return { success: false, 
      // message: "Failed to create! ❌", 
      error: `Error- ${error}` };
  }
}

// 3. UPDATE
export async function updateRecord(model: string, id: string, data: any, path: string) {
  validateModel(model);
  try {
    if (model === "admin" && data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    const result = await (db as any)[model].update({
      where: { id },
      data,
    });
    revalidatePath(path);
    return { success: true, data: result };
  } catch (error) {
    return { success: false, error: `Update Error- ${error}` };
  }
}

// 4. DELETE
export async function deleteRecord(model: string, id: string, path: string) {
  validateModel(model);
  try {
    await (db as any)[model].delete({ where: { id } });
    revalidatePath(path);
    return { success: true };
  } catch (error) {
    return { success: false, error: `Deletion Error- ${error}` };
  }
}
