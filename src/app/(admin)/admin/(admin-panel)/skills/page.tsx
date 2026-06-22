"use client";
import InputWithButtons from "@/components/admin/shared/InputWithButtons";
import ReusableTable, { TableColumn } from "@/components/admin/shared/ReusableTable";
import { useResources } from "@/hooks/useResources";
import { Trash2 } from "lucide-react";

interface TableData {
  id: string;
  skillName: string;
  category: string;
  displayOrder: number;
  iconUrl?: string;
}

interface FormData {
  skillName: string;
  category: string;
  displayOrder: number;
  iconUrl?: File | null;
}

const InitialState: FormData = {
  skillName: "",
  category: "",
  displayOrder: 0,
  iconUrl: null,
};

const Skills = () => {
  const {
    formData,
    // setFormData,
    tableData,
    handleInputChange,
    handleFileChange,
    handleClear,
    // handleEdit,
    handleRemove,
    // handleSubmit,
    pagination,
    handleChangePage,
    handleChangeRowsPerPage,
    isLoading,
    // isSaving,
    // isEditing,
  } = useResources<FormData, TableData>("skill", InitialState, "/admin/skills");

  const columns: TableColumn<TableData>[] = [
    { header: "Sr.", accessor: "id" },
    { header: "Skill Icon", accessor: "iconUrl", type: "image", width: 80 },
    { header: "Skill Name", accessor: "skillName", width: 200 },
    {
      header: "Category",
      accessor: (row: TableData) => (
        <span className="capitalize bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md text-[10px] font-semibold text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-700/50 transition-colors">
          {row.category}
        </span>
      ),
    },
    { header: "Display Order", accessor: "displayOrder", width: 200 },
    {
      header: "Actions",
      accessor: (row: TableData) => (
        <div className="flex items-center justify-center">
          <button
            onClick={() => handleRemove(row.id)}
            className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-colors"
          >
            <Trash2 size={20} />
          </button>
        </div>
      ),
      width: 120,
    },
  ];

  // const handleForge = async () => {
  //   if (isLoading) return;
  //   console.log("Current Form Data:", formData);
  //   let finalThumbnailUrl = (formData as any).thumbnail;

  //   try {
  //     // 1. Agar thumbnail ek File object hai (matlab user ne nayi image select ki hai)
  //     if (formData.thumbnail instanceof File) {
  //       const uploadedUrl = await uploadFile(formData.thumbnail, "projects");
  //       if (uploadedUrl) {
  //         finalThumbnailUrl = uploadedUrl;
  //       } else {
  //         return; // Agar upload fail hua toh aage mat badho
  //       }
  //     }

  //     // 2. Final data prepare karo (technologies string/array handling)
  //     const finalData = {
  //       ...formData,
  //       thumbnail: finalThumbnailUrl,
  //     };

  //     // 3. Final call to useResources handleSubmit
  //     handleSubmit(finalData);
  //   } catch (error) {
  //     console.error("Error in handleForge:", error);
  //   }
  // };

  const handleSubmit = async () => {};

  return (
    <>
      <h1 className="title">Skills Section</h1>
      <InputWithButtons
        fields={[
          {
            label: "Skill Name",
            name: "skillName",
            type: "text",
            value: formData.skillName,
            placeholder: "e.g. React",
            required: true,
            onChange: handleInputChange,
          },
          {
            label: "Category",
            name: "category",
            type: "dropdown",
            value: formData.category,
            placeholder: "Select Category",
            options: [
              { label: "Frontend", value: "frontend" },
              { label: "Backend", value: "backend" },
              { label: "Tools", value: "tools" },
            ],
            onChange: handleInputChange,
          },
          {
            label: "Display Order",
            name: "displayOrder",
            type: "number",
            value: formData.displayOrder,
            placeholder: "e.g. 1",
            required: true,
            onChange: handleInputChange,
          },
          {
            label: "Skill Icon",
            name: "iconUrl",
            type: "file",
            accept: "image/*",
            onFileChange: handleFileChange,
          },
        ]}
        buttons={[
          {
            text: "Forge",
            onClick: handleSubmit,
            className: "SubmitButton",
            disabled: isLoading,
          },
          {
            text: "Clear",
            onClick: handleClear,
            className: "ClearButton",
            disabled: isLoading,
          },
        ]}
      />

       <div className="my-6">
        <ReusableTable
          data={tableData}
          columns={columns}
          keyExtractor={(item) => item.id}
          pagination={pagination}
          onChangePage={handleChangePage}
          onChangeRowsPerPage={handleChangeRowsPerPage}
          // showExport={true}
          // onExportAll={handleExportAllData}
        />
      </div>
    </>
  );
};

export default Skills;
