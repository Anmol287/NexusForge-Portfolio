"use client";

import { useState } from "react";
import { Briefcase, GraduationCap, Calendar, MapPin, Plus, Trash2, Edit3, X } from "lucide-react";
import { useResources } from "@/hooks/useResources";
import InputWithButtons from "@/components/admin/shared/InputWithButtons";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
}

interface ExperienceForm {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
}

const initialExperienceState: ExperienceForm = {
  role: "",
  company: "",
  location: "",
  period: "",
  description: "",
};

interface EducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  period: string;
  grade?: string;
}

interface EducationForm {
  degree: string;
  school: string;
  location: string;
  period: string;
  grade: string;
}

const initialEducationState: EducationForm = {
  degree: "",
  school: "",
  location: "",
  period: "",
  grade: "",
};

export default function CareerHub() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [showForm, setShowForm] = useState<boolean>(false);

  // Hook up Experience API
  const expHub = useResources<ExperienceForm, ExperienceItem>(
    "experience",
    initialExperienceState,
    "/admin/career-hub",
  );

  // Hook up Education API
  const eduHub = useResources<EducationForm, EducationItem>(
    "education",
    initialEducationState,
    "/admin/career-hub",
  );

  const handleEditClick = (item: any) => {
    setShowForm(true);
    if (activeTab === 0) {
      expHub.handleEdit(item);
    } else {
      eduHub.handleEdit(item);
    }
  };

  const handleAddClick = () => {
    setShowForm(!showForm);
    if (activeTab === 0) {
      expHub.handleClear();
    } else {
      eduHub.handleClear();
    }
  };

  return (
    <div className="mx-auto px-4">
      {/* Header and Add Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="title mb-1! text-3xl font-bold tracking-tight">Career Hub</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage your professional journey, timeline experiences, and credentials.
          </p>
        </div>
        <button
          onClick={handleAddClick}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-xl transition-all shadow-md hover:shadow-blue-500/20 active:scale-98 text-sm self-start sm:self-auto cursor-pointer"
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          <span>{showForm ? "Cancel" : `Add ${activeTab === 0 ? "Experience" : "Education"}`}</span>
        </button>
      </div>

      {/* Modern Sliding Tabs */}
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
          onClick={() => {
            setActiveTab(0);
            setShowForm(false);
          }}
          className={`relative z-10 w-1/2 py-3 flex items-center justify-center gap-2 text-sm font-semibold rounded-xl transition-colors duration-300 cursor-pointer ${
            activeTab === 0
              ? "text-slate-900 dark:text-white"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
          }`}
        >
          <Briefcase size={16} />
          <span>Experience</span>
        </button>
        <button
          onClick={() => {
            setActiveTab(1);
            setShowForm(false);
          }}
          className={`relative z-10 w-1/2 py-3 flex items-center justify-center gap-2 text-sm font-semibold rounded-xl transition-colors duration-300 cursor-pointer ${
            activeTab === 1
              ? "text-slate-900 dark:text-white"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
          }`}
        >
          <GraduationCap size={16} />
          <span>Education</span>
        </button>
      </div>

      {/* Expandable Form section */}
      {showForm && (
        <div className="mb-8 p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl shadow-sm animate-fade-in-up">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4">
            {activeTab === 0
              ? expHub.isEditing
                ? "Edit Experience"
                : "Add Experience"
              : eduHub.isEditing
                ? "Edit Education"
                : "Add Education"}
          </h2>
          {activeTab === 0 ? (
            <InputWithButtons
              fields={[
                {
                  label: "Role / Position",
                  name: "role",
                  type: "text",
                  value: expHub.formData.role,
                  placeholder: "e.g. Senior Software Engineer",
                  required: true,
                  onChange: expHub.handleInputChange,
                },
                {
                  label: "Company",
                  name: "company",
                  type: "text",
                  value: expHub.formData.company,
                  placeholder: "e.g. Google",
                  required: true,
                  onChange: expHub.handleInputChange,
                },
                {
                  label: "Location",
                  name: "location",
                  type: "text",
                  value: expHub.formData.location,
                  placeholder: "e.g. Mountain View, CA (Remote)",
                  required: true,
                  onChange: expHub.handleInputChange,
                },
                {
                  label: "Period / Duration",
                  name: "period",
                  type: "text",
                  value: expHub.formData.period,
                  placeholder: "e.g. Oct 2024 - Present",
                  required: true,
                  onChange: expHub.handleInputChange,
                },
                {
                  label: "Job Description",
                  name: "description",
                  type: "textarea",
                  value: expHub.formData.description,
                  placeholder: "Explain your role, contributions, and achievements...",
                  required: true,
                  onChange: expHub.handleInputChange,
                  rows: 4,
                },
              ]}
              buttons={[
                {
                  text: expHub.isEditing ? "Update Experience" : "Forge Experience",
                  onClick: () => expHub.handleSubmit(),
                  className: "SubmitButton",
                  disabled: expHub.isLoading || expHub.isSaving,
                },
                {
                  text: "Clear",
                  onClick: expHub.handleClear,
                  className: "ClearButton",
                },
              ]}
              gridClass="grid-cols-1 md:grid-cols-2"
            />
          ) : (
            <InputWithButtons
              fields={[
                {
                  label: "Degree / Qualification",
                  name: "degree",
                  type: "text",
                  value: eduHub.formData.degree,
                  placeholder: "e.g. B.Tech in Computer Science",
                  required: true,
                  onChange: eduHub.handleInputChange,
                },
                {
                  label: "School / College",
                  name: "school",
                  type: "text",
                  value: eduHub.formData.school,
                  placeholder: "e.g. Apex Institute of Technology",
                  required: true,
                  onChange: eduHub.handleInputChange,
                },
                {
                  label: "Location",
                  name: "location",
                  type: "text",
                  value: eduHub.formData.location,
                  placeholder: "e.g. New Delhi, India",
                  required: true,
                  onChange: eduHub.handleInputChange,
                },
                {
                  label: "Period / Duration",
                  name: "period",
                  type: "text",
                  value: eduHub.formData.period,
                  placeholder: "e.g. 2018 - 2022",
                  required: true,
                  onChange: eduHub.handleInputChange,
                },
                {
                  label: "Grade / GPA (Optional)",
                  name: "grade",
                  type: "text",
                  value: eduHub.formData.grade,
                  placeholder: "e.g. 9.2 CGPA or 94.5%",
                  onChange: eduHub.handleInputChange,
                },
              ]}
              buttons={[
                {
                  text: eduHub.isEditing ? "Update Education" : "Forge Education",
                  onClick: () => eduHub.handleSubmit(),
                  className: "SubmitButton",
                  disabled: eduHub.isLoading || eduHub.isSaving,
                },
                {
                  text: "Clear",
                  onClick: eduHub.handleClear,
                  className: "ClearButton",
                },
              ]}
              gridClass="grid-cols-1 md:grid-cols-2"
            />
          )}
        </div>
      )}

      {/* Tab Panels */}
      <div className="relative">
        {activeTab === 0 && (
          <div className="animate-fade-in-up space-y-6">
            {expHub.isLoading ? (
              <div className="text-center py-10 text-slate-500 dark:text-slate-400">
                Loading experiences...
              </div>
            ) : expHub.tableData.length === 0 ? (
              <div className="text-center py-10 text-slate-500 dark:text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                No experiences found. Click Add Experience to forge a new record.
              </div>
            ) : (
              expHub.tableData.map((exp) => (
                <div
                  key={exp.id}
                  className="group relative flex flex-col md:flex-row justify-between gap-4 p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-all duration-300 shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">{exp.role}</h3>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-100/50 dark:border-blue-800/30">
                        {exp.company}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-slate-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-slate-400" />
                        {exp.location}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl whitespace-pre-wrap">
                      {exp.description}
                    </p>
                  </div>

                  {/* Edit / Delete Actions */}
                  <div className="flex items-center gap-3 self-end md:self-center">
                    <button
                      onClick={() => handleEditClick(exp)}
                      className="p-2 rounded-lg text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 bg-slate-50 dark:bg-slate-800/40 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all cursor-pointer"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => expHub.handleRemove(exp.id)}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-500 dark:hover:text-red-400 bg-slate-50 dark:bg-slate-800/40 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 1 && (
          <div className="animate-fade-in-up space-y-6">
            {eduHub.isLoading ? (
              <div className="text-center py-10 text-slate-500 dark:text-slate-400">
                Loading education items...
              </div>
            ) : eduHub.tableData.length === 0 ? (
              <div className="text-center py-10 text-slate-500 dark:text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                No education items found. Click Add Education to forge a new record.
              </div>
            ) : (
              eduHub.tableData.map((edu) => (
                <div
                  key={edu.id}
                  className="group relative flex flex-col md:flex-row justify-between gap-4 p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-all duration-300 shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">{edu.degree}</h3>
                      {edu.grade && (
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-100/50 dark:border-emerald-800/30">
                          {edu.grade}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
                      <span className="text-slate-700 dark:text-slate-300 font-semibold">{edu.school}</span>
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-slate-400" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-slate-400" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  {/* Edit / Delete Actions */}
                  <div className="flex items-center gap-3 self-end md:self-center">
                    <button
                      onClick={() => handleEditClick(edu)}
                      className="p-2 rounded-lg text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 bg-slate-50 dark:bg-slate-800/40 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all cursor-pointer"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => eduHub.handleRemove(edu.id)}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-500 dark:hover:text-red-400 bg-slate-50 dark:bg-slate-800/40 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
