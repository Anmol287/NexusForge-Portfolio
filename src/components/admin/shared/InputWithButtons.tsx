"use client";
import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Check, Loader2, X } from "lucide-react"; // Icons for premium feel

// --- Types & Interfaces ---
export interface FieldOption {
  value: string | number;
  label: string | number;
}

export interface Field {
  type:
    | "text"
    | "dropdown"
    | "file"
    | "date"
    | "multiselect"
    | "tel"
    | "number"
    | "textarea"
    | "password"
    | "tags";
  name: string;
  label: string;
  placeholder?: string;
  value?: string | number | string[];
  onChange?: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  options?: FieldOption[];
  dateRange?: [string, string];
  handleDateChange?: (range: [string, string]) => void;
  onFileChange?: (file: File) => void;
  onMultiSelectChange?: (selectedValues: string[]) => void;
  accept?: string;
  rows?: number;
  maxLength?: number;
  required?: boolean;
  disabledInput?: boolean;
  onTagsChange?: (tags: string[]) => void;
}

interface ButtonProps {
  text: string;
  onClick: () => void;
  className: string;
  disabled?: boolean;
}

interface InputWithButtonsProps {
  fields: Field[];
  buttons: ButtonProps[];
  gridClass?: string;
  inputBOClass?: boolean; // Toggle between Pink (true) or Blue (false) theme
}

// --- MultiSelect Sub-Component ---
const MultiSelectDropdown: React.FC<{ field: Field; inputFieldClass: string }> = ({
  field,
  inputFieldClass,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const selectedValues = (field.value as string[]) || [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOptionToggle = (optionValue: string) => {
    const updated = selectedValues.includes(optionValue)
      ? selectedValues.filter((val) => val !== optionValue)
      : [...selectedValues, optionValue];
    if (field.onMultiSelectChange) field.onMultiSelectChange(updated);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`${inputFieldClass} flex items-center justify-between text-left transition-all duration-300 group`}
      >
        <span className={`truncate ${selectedValues.length === 0 ? "text-slate-400 dark:text-gray-500" : "text-slate-800 dark:text-gray-200"}`}>
          {selectedValues.length === 0
            ? field.placeholder || "Select options"
            : selectedValues.length === 1
              ? field.options?.find((o) => o.value === selectedValues[0])?.label
              : `${selectedValues.length} items selected`}
        </span>
        <ChevronDown
          size={16}
          className={`text-slate-400 dark:text-gray-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && field.options && (
        <div className="absolute z-50 mt-2 w-full bg-[var(--card-bg)] border border-slate-200 dark:border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl rounded-xl py-2 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {field.options.map((option, i) => {
              const isSelected = selectedValues.includes(option.value as string);
              return (
                <div
                  key={i}
                  onClick={() => handleOptionToggle(option.value as string)}
                  className="flex items-center px-4 py-2.5 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer transition-colors group"
                >
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center mr-3 transition-all ${
                      isSelected
                        ? "bg-blue-600 border-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.4)]"
                        : "border-slate-300 dark:border-gray-700 group-hover:border-slate-400 dark:group-hover:border-gray-500"
                    }`}
                  >
                    {isSelected && <Check size={12} className="text-white stroke-3" />}
                  </div>
                  <span className={`text-sm ${isSelected ? "text-blue-600 dark:text-blue-400 font-semibold" : "text-slate-600 dark:text-gray-400"}`}>
                    {option.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main Component ---
const InputWithButtons: React.FC<InputWithButtonsProps> = ({ fields, buttons, gridClass, inputBOClass }) => {
  // Dynamic Ring & Border Colors based on inputBOClass (Pink vs Blue)
  const themeColor = inputBOClass ? "pink" : "blue";
  const focusStyles =
    themeColor === "pink"
      ? "focus:ring-pink-500/20 focus:border-pink-500/50 focus:shadow-[0_0_20px_rgba(236,72,153,0.15)]"
      : "focus:ring-blue-500/20 focus:border-blue-500/50 focus:shadow-[0_0_20px_rgba(59,130,246,0.15)]";

  const inputFieldClass = `
    w-full h-11 px-4 py-2 
    text-slate-800 dark:text-gray-200 bg-slate-100/50 dark:bg-white/[0.03] 
    border border-slate-200 dark:border-white/10 rounded-xl 
    placeholder:text-slate-400 dark:placeholder:text-gray-600 
    transition-all duration-300 ease-in-out
    hover:bg-slate-200/50 dark:hover:bg-white/[0.06] hover:border-slate-300 dark:hover:border-white/20
    focus:outline-none focus:ring-4 ${focusStyles}
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const labelClass = "block mb-2 text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em] ml-1";

  return (
    <div className="w-full">
      {/* Grid for Fields */}
      <div className={`grid ${gridClass || "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"} gap-6 mb-10`}>
        {fields.map((field, index) => (
          <div key={index} className="flex flex-col">
            <label className={labelClass}>
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {/* --- NEW TAGS INPUT LOGIC --- */}
            {field.type === "tags" ? (
              <div
                className={`${inputFieldClass} h-auto min-h-[44px] flex flex-wrap items-center gap-2 py-2`}
              >
                {/* Render Badges */}
                {Array.isArray(field.value) &&
                  field.value.map((tag, idx) => (
                    <span
                      key={idx}
                      className="flex items-center gap-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider"
                    >
                      {tag}
                      <X
                        size={12}
                        className="cursor-pointer hover:text-red-400 transition-colors"
                        onClick={() => {
                          const updated = (field.value as string[]).filter((_, i) => i !== idx);
                          if (field.onTagsChange) field.onTagsChange(updated);
                        }}
                      />
                    </span>
                  ))}
                {/* Input for adding new tag */}
                <input
                  type="text"
                  placeholder={field.value && (field.value as string[]).length > 0 ? "" : field.placeholder}
                  className="bg-transparent border-none outline-none flex-1 min-w-[60px] text-sm text-slate-800 dark:text-gray-200"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const val = e.currentTarget.value.trim();
                      if (val && field.onTagsChange) {
                        const currentTags = (field.value as string[]) || [];
                        if (!currentTags.includes(val)) {
                          field.onTagsChange([...currentTags, val]);
                        }
                        e.currentTarget.value = "";
                      }
                    } else if (
                      e.key === "Backspace" &&
                      e.currentTarget.value === "" &&
                      (field.value as string[]).length > 0
                    ) {
                      // Backspace se last tag delete karne ka feature
                      const updated = [...(field.value as string[])];
                      updated.pop();
                      if (field.onTagsChange) field.onTagsChange(updated);
                    }
                  }}
                />
              </div>
            ) : field.type === "multiselect" ? (
              <MultiSelectDropdown field={field} inputFieldClass={inputFieldClass} />
            ) : field.type === "textarea" ? (
              <textarea
                name={field.name}
                rows={field.rows || 3}
                value={field.value as string}
                onChange={field.onChange}
                disabled={field.disabledInput}
                className={`${inputFieldClass} h-auto py-3 resize-none`}
                placeholder={field.placeholder}
              />
            ) : field.type === "dropdown" ? (
              <div className="relative">
                <select
                  name={field.name}
                  value={field.value as string}
                  onChange={field.onChange}
                  disabled={field.disabledInput}
                  className={`${inputFieldClass} appearance-none cursor-pointer`}
                >
                  {field.placeholder && (
                    <option value="" disabled className="bg-[var(--card-bg)] text-slate-500 dark:text-gray-500">
                      {field.placeholder}
                    </option>
                  )}
                  {field.options?.map((opt, i) => (
                    <option key={i} value={opt.value} className="bg-[var(--card-bg)] text-slate-800 dark:text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                />
              </div>
            ) : field.type === "file" ? (
              <input
                type="file"
                accept={field.accept}
                disabled={field.disabledInput}
                className={`${inputFieldClass} pt-2`} // pt-2 for alignment
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file && field.onFileChange) {
                    field.onFileChange(file);
                  }
                }}
              />
            ) : (
              <input
                type={field.type}
                name={field.name}
                value={field.value as string}
                onChange={field.onChange}
                disabled={field.disabledInput}
                className={inputFieldClass}
                placeholder={field.placeholder}
                required={field.required}
                maxLength={field.maxLength}
              />
            )}
          </div>
        ))}
      </div>

      {/* Buttons Container */}
      <div className="flex flex-wrap items-center gap-4">
        {buttons.map((btn, i) => (
          <button
            key={i}
            onClick={btn.onClick}
            disabled={btn.disabled}
            className={`
              ${btn.className}
              relative overflow-hidden
              px-8 py-3 rounded-xl font-bold text-sm tracking-wide
              transition-all duration-300 active:scale-95
              disabled:opacity-70 disabled:cursor-not-allowed
              flex items-center justify-center min-w-[140px]
            `}
          >
            {btn.disabled ? (
              <Loader2 className="animate-spin text-white" size={20} />
            ) : (
              <span className="relative z-10">{btn.text}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default InputWithButtons;
