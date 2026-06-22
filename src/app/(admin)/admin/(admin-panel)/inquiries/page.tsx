"use client"

import ReusableTable, { TableColumn } from "@/components/admin/shared/ReusableTable";
import { useResources } from "@/hooks/useResources";
import { Trash2 } from "lucide-react";

interface TableData {
  id: string;
  name: string;
  subject: string;
  email: string;
  message: string;
  status: string;
}

const Inquiries = () => {
   const {
      tableData,
      // handleEdit,
      handleRemove,
      // handleSubmit,
      pagination,
      handleChangePage,
      handleChangeRowsPerPage,
    } = useResources<any, TableData>("inquiry", {}, "/admin/inquiries");
  
    const columns: TableColumn<TableData>[] = [
      { header: "Sr.", accessor: "id" },
      { header: "Name", accessor: "name" },
      { header: "Subject", accessor: "subject", }, 
      { header: "Email", accessor: "email" },
      { header: "Message", accessor: "message" },
      {
        header: "Actions",
        accessor: (row: TableData) => (
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => handleRemove(row.id)}
              className="text-blue-400 dark:text-blue-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
             Mark As Read
            </button>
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
  return (
    <>
    <h1 className="title">Inquiries</h1>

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

export default Inquiries;
