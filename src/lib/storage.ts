import { supabase } from "./supabase";

export async function uploadFile(file: File, folder: string) {
  try {
    // 5MB Validation
    if (file.size > 5 * 1024 * 1024) throw new Error("File too big!");

    const fileExt = file.name.split(".").pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    const { data, error } = await supabase.storage.from("assets").upload(filePath, file);

    if (error) throw error;

    const {
      data: { publicUrl },
    } = supabase.storage.from("assets").getPublicUrl(filePath);

    return publicUrl;
  } catch (error) {
    console.error("Upload Error:", error);
    return null;
  }
}

// --- NEW DELETE LOGIC ---
export async function deleteFile(fileUrl: string) {
  try {
    if (!fileUrl) return;

    // 1. URL se File Path nikalna
    // Humne bucket ka naam 'assets' rakha hai, toh hum 'assets/' ke baad wala part nikalenge
    const parts = fileUrl.split("/assets/");
    if (parts.length < 2) {
      console.error("Invalid Supabase URL format");
      return;
    }

    const filePath = parts[1]; // e.g., "projects/random-name.jpg"

    // 2. Supabase Storage se remove karna
    const { error } = await supabase.storage.from("assets").remove([filePath]);

    if (error) throw error;

    console.log("File successfully deleted from Storage");
    return { success: true };
  } catch (error) {
    console.error("Delete Error:", error);
    return { success: false, error };
  }
}
