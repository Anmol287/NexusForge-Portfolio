/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllRecords, createRecord, updateRecord, deleteRecord } from "@/lib/crud";
import { toast } from "sonner";

export function useResources<TForm, TTable = any>(modelName: string, initialState: TForm, path?: string) {
  const queryClient = useQueryClient();

  // --- 1. STATES ---
  const [formData, setFormData] = useState<TForm>(initialState);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ page: 0, rowsPerPage: 10 });
  const [filters, setFilters] = useState<Record<string, any>>({});

  // --- 2. FETCHING ---
  const { data, isLoading } = useQuery({
    queryKey: [modelName, pagination.page, pagination.rowsPerPage, filters],
    queryFn: () => getAllRecords(modelName, pagination.page, pagination.rowsPerPage, filters),
    placeholderData: (previousData) => previousData,
  });

  // --- 3. MUTATIONS (CREATE/UPDATE/DELETE) ---
  const saveMutation = useMutation({
    mutationFn: (payload: any) => {
      const { id, ...cleanData } = payload;
      return isEditing
        ? updateRecord(modelName, isEditing, cleanData, path || "")
        : createRecord(modelName, cleanData, path || "");
    },
    onSuccess: (res) => {
      if (res.success) {
        toast.success(isEditing ? "Updated Successfully!" : "Forged Successfully!");
        handleClear();
        queryClient.invalidateQueries({ queryKey: [modelName] });
      } else {
        toast.error(res.error || "Action failed");
      }
    },
  });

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

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (file: File, name = "thumbnail") => {
    setFormData((prev) => ({ ...prev, [name]: file }));
  };

  const handleClear = () => {
    setFormData(initialState);
    setIsEditing(null);
    const fileInputs = document.querySelectorAll('input[type="file"]') as NodeListOf<HTMLInputElement>;
    fileInputs.forEach((input) => (input.value = ""));
  };

  const handleEdit = (record: TTable & { id: string }) => {
    setIsEditing(record.id);
    setFormData(record as unknown as TForm);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRemove = (id: string) => {
    // if (confirm("Bhai, pakka udaana hai ye record?")) {
    // }
    deleteMutation.mutate(id);
  };

  const handleSubmit = async (data?: TForm) => {
    const finalPayload = data || formData;
    saveMutation.mutate(finalPayload);
  };

  const handleSearch = (filters: Record<string, any>) => {
    setFilters(filters);
    setPagination((prev) => ({ ...prev, page: 0 }));
  };

  return {
    formData,
    setFormData,
    isEditing,
    isLoading,
    isSaving: saveMutation.isPending,
    isDeleting: deleteMutation.isPending,
    tableData: (data?.data || []) as TTable[],
    handleInputChange,
    handleFileChange,
    handleClear,
    handleEdit,
    handleRemove,
    handleSubmit,
    handleSearch,
    pagination: { ...pagination, totalItems: data?.total || 0 },
    handleChangePage: (_: any, p: number) => setPagination((prev) => ({ ...prev, page: p })),
    handleChangeRowsPerPage: (e: any) =>
      setPagination({ page: 0, rowsPerPage: parseInt(e.target.value, 10) }),
  };
}
