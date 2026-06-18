"use client";
import InputWithButtons from "@/components/admin/shared/InputWithButtons";
import ReusableTable, { TableColumn } from "@/components/admin/shared/ReusableTable";
import { useResources } from "@/hooks/useResources";
import { uploadFile } from "@/lib/storage";
import { Trash2 } from "lucide-react";

// Shape of data coming FROM the database (used in the table)
interface TResTable {
  id: string;
  thumbnail: string;
  projectName: string;
  category: string;
  technologies: string[];
  isFeatured: string;
  description: string;
  liveUrl: string;
  githubUrl: string;
}

interface TResForm {
  projectName: string;
  slug: string;
  category: string;
  shortDesc: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  technologies: string[];
  isFeatured: string;
  thumbnail: File | null;
}

const initialState: TResForm = {
  projectName: "",
  slug: "",
  category: "",
  shortDesc: "",
  description: "",
  githubUrl: "",
  liveUrl: "",
  technologies: [],
  isFeatured: "No",
  thumbnail: null,
};

const Projects = () => {
  const {
    formData,
    setFormData,
    tableData,
    handleInputChange,
    handleFileChange,
    handleClear,
    // handleEdit,
    handleRemove,
    handleSubmit,
    pagination,
    handleChangePage,
    handleChangeRowsPerPage,
    isLoading,
    // isSaving,
    // isEditing,
  } = useResources<TResForm, TResTable>("project", initialState, "/admin/projects");

  const columns: TableColumn<TResTable>[] = [
    { header: "Sr.", accessor: "id" },
    { header: "Preview", accessor: "thumbnail", type: "image", width: 80 },
    { header: "Project Name", accessor: "projectName", width: 200 },
    {
      header: "Category",
      accessor: (row: TResTable) => (
        <span className="capitalize bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md text-[10px] font-semibold text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-700/50 transition-colors">
          {row.category}
        </span>
      ),
    },
    {
      header: "Technologies",
      accessor: (row: TResTable) => (
        <div className="flex flex-wrap gap-1.5">
          {row.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider"
            >
              {tech}
            </span>
          ))}
        </div>
      ),
    },
    {
      header: "Featured",
      accessor: (row: TResTable) => (
        <span
          className={`px-2 py-1 rounded-full text-[10px] font-bold ${
            row.isFeatured === "Yes" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
          }`}
        >
          {row.isFeatured}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: (row: TResTable) => (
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

  const handleForge = async () => {
    if (isLoading) return;
    console.log("Current Form Data:", formData);
    let finalThumbnailUrl = (formData as any).thumbnail;

    try {
      // 1. Agar thumbnail ek File object hai (matlab user ne nayi image select ki hai)
      if (formData.thumbnail instanceof File) {
        const uploadedUrl = await uploadFile(formData.thumbnail, "projects");
        if (uploadedUrl) {
          finalThumbnailUrl = uploadedUrl;
        } else {
          return; // Agar upload fail hua toh aage mat badho
        }
      }

      // 2. Final data prepare karo (technologies string/array handling)
      const finalData = {
        ...formData,
        thumbnail: finalThumbnailUrl,
      };

      // 3. Final call to useResources handleSubmit
      handleSubmit(finalData);
    } catch (error) {
      console.error("Error in handleForge:", error);
    }
  };

  return (
    <div>
      <h1 className="title">Projects Section</h1>
      <InputWithButtons
        fields={[
          {
            label: "Project Title",
            name: "projectName",
            type: "text",
            value: formData.projectName,
            placeholder: "e.g. NexusForge Admin",
            required: true,
            onChange: (e) => {
              const title = e.target.value;
              const slug = title
                .toLowerCase()
                .replace(/\s+/g, "-")
                .replace(/[^\w-]+/g, "");

              setFormData((prev) => ({ ...prev, projectName: title, slug }));
            },
          },
          {
            label: "Slug (Auto-URL)",
            name: "slug",
            type: "text",
            value: formData.slug,
            placeholder: "nexusforge-admin",
            disabledInput: true, // Auto-generate ho raha hai toh manually kyun chhedna
          },
          {
            label: "Category",
            name: "category",
            type: "dropdown",
            value: formData.category,
            placeholder: "Select Category",
            options: [
              { label: "Full Stack", value: "fullstack" },
              { label: "Frontend", value: "frontend" },
              { label: "UI/UX", value: "uiux" },
            ],
            onChange: handleInputChange,
          },
          {
            label: "Technologies (Press Enter)",
            name: "technologies",
            type: "tags",
            value: formData.technologies,
            placeholder: "React, Nextjs...",
            onTagsChange: (tags) => setFormData((prev) => ({ ...prev, technologies: tags })),
          },
          {
            label: "Featured?",
            name: "isFeatured",
            type: "dropdown",
            value: formData.isFeatured,
            options: [
              { label: "Yes", value: "Yes" },
              { label: "No", value: "No" },
            ],
            onChange: handleInputChange,
          },
          {
            label: "Short Catchy Desc",
            name: "shortDesc",
            type: "text",
            value: formData.shortDesc,
            placeholder: "Brief intro of your project",
            onChange: handleInputChange,
          },
          {
            label: "GitHub Repo URL",
            name: "githubUrl",
            type: "text",
            value: formData.githubUrl,
            placeholder: "https://github.com/...",
            onChange: handleInputChange,
          },
          {
            label: "Live Site URL",
            name: "liveUrl",
            type: "text",
            value: formData.liveUrl,
            placeholder: "https://project.com",
            onChange: handleInputChange,
          },
          {
            label: "Main Thumbnail",
            name: "thumbnail",
            type: "file",
            accept: "image/*",
            onFileChange: handleFileChange,
          },
          {
            label: "Full Description / Case Study",
            name: "description",
            type: "textarea",
            value: formData.description,
            placeholder: "Detail mein likho bhai project ke baare mein...",
            rows: 5,
            onChange: handleInputChange,
          },
        ]}
        buttons={[
          { text: "Forge Project", onClick: handleForge, className: "SubmitButton", disabled: isLoading },
          { text: "Clear Form", onClick: handleClear, className: "ClearButton" },
        ]}
        gridClass="grid-cols-1 md:grid-cols-3 lg:grid-cols-4"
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
    </div>
  );
};

export default Projects;
