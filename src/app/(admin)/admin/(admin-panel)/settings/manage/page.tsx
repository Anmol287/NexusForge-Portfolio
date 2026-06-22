"use client";

import { useState } from "react";
import InputWithButtons from "@/components/admin/shared/InputWithButtons";
import ReusableTable, { TableColumn } from "@/components/admin/shared/ReusableTable";
import { useResources } from "@/hooks/useResources";
import { Users, UserPlus, Trash2, Edit3 } from "lucide-react";

interface AdminItem {
  id: string;
  username: string;
  email: string;
  createdAt: string;
}

interface AdminForm {
  username: string;
  email: string;
  password?: string;
}

const initialAdminState: AdminForm = {
  username: "",
  email: "",
  password: "",
};

export default function ManageAdmins() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const {
    formData,
    tableData,
    handleInputChange,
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
  } = useResources<AdminForm, AdminItem>("admin", initialAdminState, "/admin/settings/manage");

  const handleEditClick = (admin: AdminItem) => {
    // Populate form data and switch to the form tab
    handleEdit(admin);
    setActiveTab(1);
  };

  const columns: TableColumn<AdminItem>[] = [
    { header: "Sr.", accessor: "id" },
    { header: "Username", accessor: "username", width: 250 },
    { header: "Email Address", accessor: "email", width: 250 },
    {
      header: "Created At",
      accessor: (row: AdminItem) => new Date(row.createdAt).toLocaleDateString(),
    },
    {
      header: "Actions",
      accessor: (row: AdminItem) => (
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => handleEditClick(row)}
            className="text-slate-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors cursor-pointer"
            title="Edit Admin"
          >
            <Edit3 size={18} />
          </button>
          <button
            onClick={() => handleRemove(row.id)}
            className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
            title="Delete Admin"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ),
      width: 120,
    },
  ];

  const handleAdminSubmit = () => {
    // Submit using standard useResources submit
    handleSubmit();
    // After saving, redirect to list tab if successful
    setTimeout(() => {
      setActiveTab(0);
    }, 1200);
  };

  return (
    <div className="mx-auto px-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="title !mb-1 text-3xl font-bold tracking-tight">Admin Accounts</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Manage system administrator access credentials and security roles.
        </p>
      </div>

      {/* Tabs */}
      <div className="relative flex p-1 bg-slate-100 dark:bg-slate-900/60 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 max-w-md w-full mb-8">
        {/* Sliding Indicator */}
        <div
          className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-white dark:bg-slate-800 rounded-xl shadow-sm transition-transform duration-300 ease-in-out"
          style={{
            transform: `translateX(${activeTab * 100}%)`,
          }}
        />
        {/* Tab Buttons */}
        <button
          onClick={() => setActiveTab(0)}
          className={`relative z-10 w-1/2 py-3 flex items-center justify-center gap-2 text-sm font-semibold rounded-xl transition-colors duration-300 cursor-pointer ${
            activeTab === 0
              ? "text-slate-900 dark:text-white"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
          }`}
        >
          <Users size={16} />
          <span>Admin List</span>
        </button>
        <button
          onClick={() => {
            setActiveTab(1);
            if (!isEditing) handleClear(); // Clear form when navigating to "Add Admin" clean
          }}
          className={`relative z-10 w-1/2 py-3 flex items-center justify-center gap-2 text-sm font-semibold rounded-xl transition-colors duration-300 cursor-pointer ${
            activeTab === 1
              ? "text-slate-900 dark:text-white"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
          }`}
        >
          <UserPlus size={16} />
          <span>{isEditing ? "Edit Admin" : "Add Admin"}</span>
        </button>
      </div>

      {/* Panels */}
      <div className="relative">
        {activeTab === 0 ? (
          <div className="animate-fade-in-up my-6">
            {isLoading ? (
              <div className="text-center py-10 text-slate-500 dark:text-slate-400">Loading admin accounts...</div>
            ) : (
              <ReusableTable
                data={tableData}
                columns={columns}
                keyExtractor={(item) => item.id}
                pagination={pagination}
                onChangePage={handleChangePage}
                onChangeRowsPerPage={handleChangeRowsPerPage}
              />
            )}
          </div>
        ) : (
          <div className="animate-fade-in-up bg-[var(--card-bg)] border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-6">
              {isEditing ? "Edit Administrator Details" : "Create New Administrator"}
            </h2>
            <InputWithButtons
              fields={[
                {
                  label: "Username",
                  name: "username",
                  type: "text",
                  value: formData.username,
                  placeholder: "e.g. admin_nexus",
                  required: true,
                  onChange: handleInputChange,
                },
                {
                  label: "Email Address",
                  name: "email",
                  type: "text",
                  value: formData.email,
                  placeholder: "e.g. admin@nexus.com",
                  required: true,
                  onChange: handleInputChange,
                },
                {
                  label: isEditing ? "Password (Leave blank to keep current)" : "Password",
                  name: "password",
                  type: "password",
                  value: formData.password || "",
                  placeholder: "••••••••",
                  required: !isEditing, // Only required when registering a new account
                  onChange: handleInputChange,
                },
              ]}
              buttons={[
                {
                  text: isEditing ? "Update Account" : "Forge Account",
                  onClick: handleAdminSubmit,
                  className: "SubmitButton",
                  disabled: isLoading || isSaving,
                },
                {
                  text: "Cancel",
                  onClick: () => {
                    handleClear();
                    setActiveTab(0);
                  },
                  className: "ClearButton",
                  disabled: isLoading || isSaving,
                },
              ]}
              gridClass="grid-cols-1 md:grid-cols-3"
            />
          </div>
        )}
      </div>
    </div>
  );
}