/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllRecords, createRecord, updateRecord, deleteRecord } from "@/lib/crud";
import { toast } from "sonner";

/**
 * NEXUSFORGE RESOURCE HOOK
 * TForm: Form state ka type (e.g. includes File objects)
 * TTable: Database records ka type (e.g. includes IDs, string URLs)
 */

export function useResources<TForm, TTable = any>(
    modelName: string,
    initialState: TForm,
    path?: string
) {
    const queryClient = useQueryClient();

    // --- 1. STATES ---
    const [formData, setFormData] = useState<TForm>(initialState);
    const [isEditing, setIsEditing] = useState<string | null>(null); // Track kar raha hai ki hum edit mode mein hain ya nahi
    const [pagination, setPagination] = useState({ page: 0, rowsPerPage: 10 });

    // --- 2. FETCHING (The "R" in CRUD) ---
    const { data, isLoading } = useQuery({
        // QueryKey mein pagination isliye hai taaki page badalne par auto-fetch ho
        queryKey: [modelName, pagination.page, pagination.rowsPerPage],
        queryFn: () => getAllRecords(modelName, pagination.page, pagination.rowsPerPage),
    });

    // --- 3. MUTATIONS (C, U, D in CRUD) ---

    // Save Mutation: Handle karta hai Create aur Update dono ko
    const saveMutation = useMutation({
        mutationFn: (payload: any) => {
            const { id, ...cleanData } = payload; // Prisma create mein 'id' allow nahi karta, isliye remove kiya
            return isEditing
                ? updateRecord(modelName, isEditing, cleanData, path || "")
                : createRecord(modelName, cleanData, path || "");
        },
        onSuccess: (res) => {
            if (res.success) {
                toast.success(isEditing ? "Updated Successfully!" : "Forged Successfully!");
                handleClear(); // Form saaf aur UI reset
                queryClient.invalidateQueries({ queryKey: [modelName] }); // Table refresh
            } else {
                toast.error(res.error || "Action failed");
            }
        },
    });

    // Delete Mutation
    const deleteMutation = useMutation({
        mutationFn: (id: string) => deleteRecord(modelName, id, path || ""),
        onSuccess: (res) => {
            if (res.success) {
                toast.success("Record Removed!");
                queryClient.invalidateQueries({ queryKey: [modelName] });
            } else {
                toast.error(res.error || "Delete failed");
            }
        },
    });

    // --- 4. HANDLERS ---

    // Input change handler for text/select/textarea
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // File handler (e.g. for thumbnails)
    const handleFileChange = (file: File, name = "thumbnail") => {
        setFormData((prev) => ({ ...prev, [name]: file }));
    };

    // Unified Clear & Reset: Sab saaf kar deta hai (States + DOM)
    const handleClear = () => {
        setFormData(initialState);
        setIsEditing(null);
        // DOM Reset: Browser ke file input field ko saaf karne ke liye
        const fileInputs = document.querySelectorAll('input[type="file"]') as NodeListOf<HTMLInputElement>;
        fileInputs.forEach((input) => (input.value = ""));
    };

    // Edit button click hone par data form mein load karega
    const handleEdit = (record: TTable & { id: string }) => {
        setIsEditing(record.id);
        setFormData(record as unknown as TForm);
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Form ke paas le jayega
    };

    // Delete button click logic
    const handleRemove = (id: string) => {
        if (confirm("Bhai, pakka udaana hai ye record?")) {
            deleteMutation.mutate(id);
        }
    };

    // Form submit helper
    const handleSubmit = () => {
        saveMutation.mutate(formData);
    };

    return {
        // Current States
        formData,
        setFormData,
        isEditing,
        isLoading,
        isSaving: saveMutation.isPending,
        isDeleting: deleteMutation.isPending,
        tableData: (data?.data || []) as TTable[],

        // Actions
        handleInputChange,
        handleFileChange,
        handleClear,
        handleEdit,
        handleRemove,
        handleSubmit,

        // Pagination Logic
        pagination: { ...pagination, totalItems: data?.total || 0 },
        handleChangePage: (_: any, p: number) => setPagination(prev => ({ ...prev, page: p })),
        handleChangeRowsPerPage: (e: any) => setPagination({ page: 0, rowsPerPage: parseInt(e.target.value, 10) }),
    };
}