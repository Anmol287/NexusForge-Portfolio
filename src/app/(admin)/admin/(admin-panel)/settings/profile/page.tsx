"use client";

import { useEffect } from "react";
import InputWithButtons from "@/components/admin/shared/InputWithButtons";
import { useResources } from "@/hooks/useResources";
import { uploadFile } from "@/lib/storage";
import { toast } from "sonner";
import { FileText, Image as ImageIcon } from "lucide-react";

interface ProfileItem {
  id: string;
  name: string;
  email: string;
  bio: string | null;
  avatarUrl: string | null;
  resumeUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  twitterUrl: string | null;
}

interface ProfileForm {
  name: string;
  email: string;
  bio: string;
  avatarUrl: File | string | null;
  resumeUrl: File | string | null;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
}

const initialProfileState: ProfileForm = {
  name: "",
  email: "",
  bio: "",
  avatarUrl: null,
  resumeUrl: null,
  githubUrl: "",
  linkedinUrl: "",
  twitterUrl: "",
};

export default function ProfileSettings() {
  const {
    formData,
    tableData,
    handleInputChange,
    handleFileChange,
    handleClear,
    handleEdit,
    handleSubmit,
    isLoading,
    isSaving,
    isEditing,
  } = useResources<ProfileForm, ProfileItem>("profile", initialProfileState, "/admin/settings/profile");

  // Load existing profile into form if it exists
  useEffect(() => {
    if (tableData && tableData.length > 0 && !isEditing) {
      const dbProfile = tableData[0];
      handleEdit(dbProfile);
    }
  }, [tableData, isEditing, handleEdit]);

  const handleProfileSave = async () => {
    if (isLoading || isSaving) return;

    let finalAvatarUrl = formData.avatarUrl;
    let finalResumeUrl = formData.resumeUrl;

    try {
      // 1. Upload Avatar if it is a new File object
      if (formData.avatarUrl instanceof File) {
        toast.info("Uploading profile avatar...");
        const url = await uploadFile(formData.avatarUrl, "profile");
        if (url) {
          finalAvatarUrl = url;
        } else {
          toast.error("Avatar upload failed");
          return;
        }
      }

      // 2. Upload Resume if it is a new File object
      if (formData.resumeUrl instanceof File) {
        toast.info("Uploading resume PDF...");
        const url = await uploadFile(formData.resumeUrl, "profile");
        if (url) {
          finalResumeUrl = url;
        } else {
          toast.error("Resume upload failed");
          return;
        }
      }

      // 3. Prepare final data payload
      const finalData = {
        ...formData,
        avatarUrl: finalAvatarUrl,
        resumeUrl: finalResumeUrl,
      };

      // 4. Submit to create or update
      handleSubmit(finalData);
    } catch (error) {
      console.error("Error in handleProfileSave:", error);
      toast.error("An error occurred while saving profile settings.");
    }
  };

  return (
    <div className="mx-auto px-4 max-w-5xl">
      <div className="mb-8">
        <h1 className="title !mb-1 text-3xl font-bold tracking-tight">Profile Details</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Manage your personal information, upload your resume/avatar, and configure social links.
        </p>
      </div>

      <div className="bg-[var(--card-bg)] border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-6 sm:p-8 shadow-sm">
        {/* Preview Assets section */}
        {(formData.avatarUrl || formData.resumeUrl) && (
          <div className="flex flex-wrap gap-6 mb-8 p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-900">
            {formData.avatarUrl && typeof formData.avatarUrl === "string" && (
              <div className="flex items-center gap-3">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-blue-500/20 shadow-sm bg-slate-100 dark:bg-slate-800">
                  <img
                    src={formData.avatarUrl}
                    alt="Avatar Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Avatar Picture</span>
                  <a
                    href={formData.avatarUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-blue-500 hover:underline flex items-center gap-1 mt-0.5"
                  >
                    <ImageIcon size={12} /> View Full
                  </a>
                </div>
              </div>
            )}

            {formData.resumeUrl && typeof formData.resumeUrl === "string" && (
              <div className="flex items-center gap-3 border-l border-slate-200 dark:border-slate-800 pl-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/10 border border-blue-500/20 text-blue-500">
                  <FileText size={22} />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Uploaded Resume</span>
                  <a
                    href={formData.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-blue-500 hover:underline flex items-center gap-1 mt-0.5 font-semibold"
                  >
                    Download PDF
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        <InputWithButtons
          fields={[
            {
              label: "Full Name",
              name: "name",
              type: "text",
              value: formData.name,
              placeholder: "e.g. Anmol Kansal",
              required: true,
              onChange: handleInputChange,
            },
            {
              label: "Email Address",
              name: "email",
              type: "text",
              value: formData.email,
              placeholder: "e.g. anmol@example.com",
              required: true,
              onChange: handleInputChange,
            },
            {
              label: "GitHub Link",
              name: "githubUrl",
              type: "text",
              value: formData.githubUrl,
              placeholder: "e.g. https://github.com/kansalanmol",
              onChange: handleInputChange,
            },
            {
              label: "LinkedIn Link",
              name: "linkedinUrl",
              type: "text",
              value: formData.linkedinUrl,
              placeholder: "e.g. https://linkedin.com/in/anmol-kansal",
              onChange: handleInputChange,
            },
            {
              label: "Twitter Link",
              name: "twitterUrl",
              type: "text",
              value: formData.twitterUrl,
              placeholder: "e.g. https://twitter.com/anmol_kansal",
              onChange: handleInputChange,
            },
            {
              label: "Profile Avatar (Image)",
              name: "avatarUrl",
              type: "file",
              accept: "image/*",
              onFileChange: (file) => handleFileChange(file, "avatarUrl"),
            },
            {
              label: "Resume File (PDF)",
              name: "resumeUrl",
              type: "file",
              accept: ".pdf,.doc,.docx",
              onFileChange: (file) => handleFileChange(file, "resumeUrl"),
            },
            {
              label: "Personal Bio",
              name: "bio",
              type: "textarea",
              value: formData.bio,
              placeholder: "Write a short personal introduction/bio details...",
              onChange: handleInputChange,
              rows: 5,
            },
          ]}
          buttons={[
            {
              text: isEditing ? "Update Details" : "Create Details",
              onClick: handleProfileSave,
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
          gridClass="grid-cols-1 md:grid-cols-2"
        />
      </div>
    </div>
  );
}
