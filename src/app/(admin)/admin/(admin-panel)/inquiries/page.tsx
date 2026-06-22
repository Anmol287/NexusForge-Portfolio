"use client";

import { useState } from "react";
import ReusableTable, { TableColumn } from "@/components/admin/shared/ReusableTable";
import { useResources } from "@/hooks/useResources";
import { Trash2, Eye, Mail, CheckCircle, X } from "lucide-react";
import { updateRecord } from "@/lib/crud";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface TableData {
  id: string;
  name: string;
  subject: string | null;
  email: string;
  content: string;
  status: string;
  createdAt: string;
}

const Inquiries = () => {
  const queryClient = useQueryClient();
  const [selectedInquiry, setSelectedInquiry] = useState<TableData | null>(null);

  const {
    tableData,
    handleRemove,
    pagination,
    handleChangePage,
    handleChangeRowsPerPage,
    isLoading,
  } = useResources<any, TableData>("message", {}, "/admin/inquiries");

  // Mark message as read/unread directly
  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "Read" ? "Unread" : "Read";
    try {
      const res = await updateRecord("message", id, { status: newStatus }, "/admin/inquiries");
      if (res.success) {
        toast.success(`Inquiry marked as ${newStatus.toLowerCase()}!`);
        queryClient.invalidateQueries({ queryKey: ["message"] });
        
        // Update local modal state if open
        if (selectedInquiry && selectedInquiry.id === id) {
          setSelectedInquiry((prev) => prev ? { ...prev, status: newStatus } : null);
        }
      } else {
        toast.error("Failed to update status.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred.");
    }
  };

  const columns: TableColumn<TableData>[] = [
    { header: "Sr.", accessor: "id" },
    { header: "Name", accessor: "name", width: 150 },
    { 
      header: "Subject", 
      accessor: (row: TableData) => row.subject || "No Subject", 
      width: 200 
    },
    { header: "Email", accessor: "email", width: 200 },
    { 
      header: "Message", 
      accessor: (row: TableData) => (
        <span className="truncate block max-w-xs">{row.content}</span>
      ) 
    },
    {
      header: "Status",
      accessor: (row: TableData) => (
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
            row.status === "Read" 
              ? "bg-green-500/10 text-green-600 dark:text-green-400" 
              : "bg-amber-500/10 text-amber-600 dark:text-amber-400 animate-pulse"
          }`}
        >
          {row.status}
        </span>
      ),
      width: 100,
    },
    {
      header: "Actions",
      accessor: (row: TableData) => (
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setSelectedInquiry(row)}
            className="text-slate-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors cursor-pointer"
            title="View Details"
          >
            <Eye size={18} />
          </button>
          <button
            onClick={() => handleToggleStatus(row.id, row.status)}
            className={`transition-colors cursor-pointer ${
              row.status === "Read" 
                ? "text-green-500 hover:text-slate-400" 
                : "text-slate-400 hover:text-green-500"
            }`}
            title={row.status === "Read" ? "Mark as Unread" : "Mark as Read"}
          >
            <CheckCircle size={18} />
          </button>
          <button
            onClick={() => {
              handleRemove(row.id);
              if (selectedInquiry?.id === row.id) setSelectedInquiry(null);
            }}
            className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
            title="Delete Inquiry"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ),
      width: 120,
    },
  ];

  return (
    <>
      <h1 className="title">Inquiries</h1>

      <div className="my-6">
        {isLoading ? (
          <div className="text-center py-10 text-slate-500 dark:text-slate-400">Loading inquiries...</div>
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

      {/* Inquiry Detail Overlay Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 animate-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={() => setSelectedInquiry(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold mb-3 ${
                selectedInquiry.status === "Read" 
                  ? "bg-green-500/10 text-green-600 dark:text-green-400" 
                  : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
              }`}>
                {selectedInquiry.status}
              </span>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {selectedInquiry.subject || "No Subject"}
              </h2>
            </div>

            {/* Sender Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 mb-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-900">
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">From</span>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{selectedInquiry.name}</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email</span>
                <a 
                  href={`mailto:${selectedInquiry.email}`}
                  className="text-sm font-semibold text-blue-500 hover:underline flex items-center gap-1.5"
                >
                  {selectedInquiry.email}
                  <Mail size={12} />
                </a>
              </div>
              {selectedInquiry.createdAt && (
                <div className="sm:col-span-2">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date Received</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {new Date(selectedInquiry.createdAt).toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            {/* Message Body */}
            <div className="mb-8">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Message Content</span>
              <div className="p-4 bg-slate-50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-slate-800/50 min-h-[120px] max-h-[250px] overflow-y-auto custom-scrollbar text-sm text-slate-600 dark:text-slate-350 leading-relaxed whitespace-pre-wrap">
                {selectedInquiry.content}
              </div>
            </div>

            {/* Actions Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-900">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleToggleStatus(selectedInquiry.id, selectedInquiry.status)}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all cursor-pointer border border-slate-200/50 dark:border-slate-850"
                >
                  <CheckCircle size={14} />
                  <span>Mark as {selectedInquiry.status === "Read" ? "Unread" : "Read"}</span>
                </button>

                <a
                  href={`mailto:${selectedInquiry.email}?subject=Re: ${selectedInquiry.subject || "Your Inquiry"}`}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 transition-all border border-blue-200/25 dark:border-blue-900/30"
                >
                  <Mail size={14} />
                  <span>Reply Email</span>
                </a>
              </div>

              <button
                onClick={() => {
                  handleRemove(selectedInquiry.id);
                  setSelectedInquiry(null);
                }}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-red-50 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-950/30 text-red-600 dark:text-red-400 transition-all cursor-pointer border border-red-200/25 dark:border-red-900/20"
              >
                <Trash2 size={14} />
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Inquiries;
