"use client";
import InputWithButtons from "@/components/admin/shared/InputWithButtons";
import ReusableTable, { TableColumn } from "@/components/admin/shared/ReusableTable";
import { useResources } from "@/hooks/useResources";
import { uploadFile } from "@/lib/storage";
import { Trash2, Edit3 } from "lucide-react";

interface TableData {
  id: string;
  name: string;
  category: string;
  level: number;
  icon?: string | null;
}

interface FormData {
  name: string;
  category: string;
  level: number;
  icon?: File | string | null;
}

const InitialState: FormData = {
  name: "",
  category: "",
  level: 0,
  icon: null,
};

const Skills = () => {
  const {
    formData,
    tableData,
    handleInputChange,
    handleFileChange,
    handleClear,
    handleEdit,
    handleRemove,
    handleSubmit,
    pagination,
    handleChangePage,
    handleChangeRowsPerPage,
    isLoading,
    isSaving,
    isEditing,
  } = useResources<FormData, TableData>("skill", InitialState, "/admin/skills");

  const columns: TableColumn<TableData>[] = [
    { header: "Sr.", accessor: "id" },
    {
      header: "Skill Icon",
      accessor: (row: TableData) => (
        <span className="text-xs font-mono bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-600 dark:text-slate-400">
          {row.icon || "None"}
        </span>
      ),
      width: 150,
    },
    { header: "Skill Name", accessor: "name", width: 200 },
    {
      header: "Category",
      accessor: (row: TableData) => (
        <span className="capitalize bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md text-[10px] font-semibold text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-700/50 transition-colors">
          {row.category}
        </span>
      ),
    },
    { header: "Display Order", accessor: "level", width: 200 },
    {
      header: "Actions",
      accessor: (row: TableData) => (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => handleEdit(row)}
            className="text-slate-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            <Edit3 size={20} />
          </button>
          <button
            onClick={() => handleRemove(row.id)}
            className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
          >
            <Trash2 size={20} />
          </button>
        </div>
      ),
      width: 120,
    },
  ];

  const handleForge = async () => {
    if (isLoading || isSaving) return;
    console.log("Current Form Data:", formData);
    let finalIconUrl = (formData as any).icon;

    try {
      // 1. Upload new icon if it's a File object
      if (formData.icon instanceof File) {
        const uploadedUrl = await uploadFile(formData.icon, "skills");
        if (uploadedUrl) {
          finalIconUrl = uploadedUrl;
        } else {
          return; // Stop if upload fails
        }
      }

      // 2. Map form data to database schema fields
      const finalData = {
        ...formData,
        icon: finalIconUrl,
        level: Number(formData.level),
      };

      // 3. Submit through useResources hook
      handleSubmit(finalData);
    } catch (error) {
      console.error("Error in handleForge:", error);
    }
  };

  return (
    <>
      <h1 className="title">Skills Section</h1>
      <InputWithButtons
        fields={[
          {
            label: "Skill Name",
            name: "name",
            type: "text",
            value: formData.name,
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
            name: "level",
            type: "number",
            value: formData.level,
            placeholder: "e.g. 1",
            required: true,
            onChange: handleInputChange,
          },
          {
            label: "Skill Icon (React Icon Name)",
            name: "icon",
            type: "text",
            value: formData.icon as string || "",
            placeholder: "e.g. FaReact, SiNextdotjs",
            onChange: handleInputChange,
          },
        ]}
        buttons={[
          {
            text: isEditing ? "Update Skill" : "Forge Skill",
            onClick: handleForge,
            className: "SubmitButton",
            disabled: isLoading || isSaving,
          },
          {
            text: "Clear",
            onClick: handleClear,
            className: "ClearButton",
            disabled: isLoading || isSaving,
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
        />
      </div>
    </>
  );
};

export default Skills;
