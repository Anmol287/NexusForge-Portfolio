"use client";

import React from "react";
import Image from "next/image";
import { DataGrid, GridColDef, GridRenderCellParams, GridPaginationModel, GridRowSelectionModel } from "@mui/x-data-grid";

export interface TableColumn<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  cellClassName?: string;
  width?: number;
  type?: "text" | "paragraph" | "image";
  blur?: boolean;
}

interface ReusableTableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  keyExtractor: (item: T, index?: number) => string | number;
  pagination: {
    page: number;
    rowsPerPage: number;
    totalItems: number;
  };
  onChangePage: (event: unknown, newPage: number) => void;
  onChangeRowsPerPage: (event: React.ChangeEvent<HTMLInputElement>) => void;
  showCheckbox?: boolean;
  selectedRows?: Set<string | number>;
  onRowSelect?: (id: string | number, isSelected: boolean) => void;
  exportFilename?: string;
  showExport?: boolean;
  onExportAll?: () => void;
}

function ReusableTable<T>({
  data = [],
  columns,
  keyExtractor,
  pagination,
  onChangePage,
  onChangeRowsPerPage,
  showCheckbox = false,
  selectedRows = new Set(),
  onRowSelect,
  showExport = false,
  onExportAll,
}: ReusableTableProps<T>) {
  // ✅ 1. Grid Columns Mapping (Original Logic preserved)
  const gridColumns: GridColDef[] = columns.map((col) => ({
    field: typeof col.accessor === "string" ? (col.accessor as string) : col.header.toLowerCase().replace(/\s+/g, "_"),
    headerName: col.header,
    width: col.width,
    flex: col.width ? undefined : 1,
    cellClassName: `${col.cellClassName || ""} ${col.blur ? "blurred-cell" : ""}`.trim(),
    renderCell: (params: GridRenderCellParams) => {
      const value = typeof col.accessor === "function" ? col.accessor(params.row as T) : params.value;

      if (col.type === "image" && value) {
        return (
          <div className="relative w-12 h-12 overflow-hidden rounded-lg border border-white/10">
            <Image src={value as string} alt="Cell content" fill className="object-cover" />
          </div>
        );
      }
      return <span className="text-slate-800 dark:text-slate-300">{value}</span>;
    },
  }));

  // ✅ 2. Pagination Logic (Original Logic preserved)
  const handlePaginationModelChange = (model: GridPaginationModel) => {
    onChangePage({} as unknown, model.page);
    if (model.pageSize !== pagination.rowsPerPage) {
      onChangeRowsPerPage({
        target: { value: model.pageSize.toString() },
      } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  // ✅ 3. Row Selection Sync Logic (Original Logic preserved)
  const handleRowSelection = (newSelectionModel: GridRowSelectionModel) => {
    if (onRowSelect) {
      const oldSelection = new Set(selectedRows);
      const ids = newSelectionModel.type === "include" ? (newSelectionModel.ids as Set<string | number>) : new Set<string | number>();
      const newSelection = new Set(ids);

      // Add newly selected
      newSelection.forEach((id) => {
        if (!oldSelection.has(id)) onRowSelect(id, true);
      });

      // Remove unselected
      oldSelection.forEach((id) => {
        if (!newSelection.has(id)) onRowSelect(id, false);
      });
    }
  };

  const gridHeight = data?.length > 0 ? "auto" : "180px";

  return (
    <div className="w-full">
      {showExport && (
        <div className="flex justify-end mb-4">
          <button
            onClick={onExportAll}
            className="bg-blue-600 hover:bg-blue-700 font-bold text-white py-2 px-6 rounded-xl transition-all shadow-lg shadow-blue-500/20 text-sm"
          >
            Export to CSV
          </button>
        </div>
      )}

      <div style={{ height: gridHeight, width: "100%" }} className="bg-(--card-bg) rounded-2xl border border-border overflow-hidden transition-all duration-300 shadow-sm dark:shadow-none">
        <DataGrid
          rows={data.map((item, index) => ({ ...item, id: keyExtractor(item, index) }))}
          columns={gridColumns}
          paginationMode="server"
          rowCount={pagination.totalItems}
          paginationModel={{
            page: pagination.page,
            pageSize: pagination.rowsPerPage,
          }}
          onPaginationModelChange={handlePaginationModelChange}
          pageSizeOptions={[10, 25, 50]}
          checkboxSelection={showCheckbox}
          disableRowSelectionOnClick
          keepNonExistentRowsSelected
          rowSelectionModel={{ type: "include", ids: new Set(selectedRows) }}
          onRowSelectionModelChange={handleRowSelection}
          autoHeight
          getRowHeight={() => "auto"}
          sx={{
            border: "none",
            backgroundColor: "transparent",
            // 1. Header Styling (Ultra Clean)
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "var(--card-bg) !important",
              borderBottom: "1px solid var(--border) !important",
              minHeight: "56px !important",
            },
            "& .MuiDataGrid-columnHeader": {
              backgroundColor: "transparent !important",
              color: "var(--foreground)", // Theme color
              opacity: 0.6,
              fontSize: "11px",
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            },
            "& .MuiDataGrid-columnHeadersInner": {
              backgroundColor: "transparent !important",
            },
            "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within": {
              outline: "none",
            },
            "& .MuiDataGrid-columnSeparator": {
              display: "none !important",
            },

            // 2. Cell & Row Styling
            "& .MuiDataGrid-row": {
              transition: "background-color 0.2s ease",
              "&:hover": {
                backgroundColor: "var(--hover-bg) !important", // Dynamic theme hover
              },
              "&.Mui-selected": {
                backgroundColor: "rgba(59, 130, 246, 0.08) !important", // Light blue tint
                "&:hover": {
                  backgroundColor: "rgba(59, 130, 246, 0.12) !important",
                },
              },
            },
            "& .MuiDataGrid-cell": {
              borderColor: "var(--border) !important",
              color: "var(--foreground)",
              opacity: 0.85,
              fontSize: "14px",
              padding: "16px",
              display: "flex",
              alignItems: "center",
              fontWeight: "400",
              "&:focus": {
                outline: "none",
              },
            },

            // 3. Checkbox & Selection
            "& .MuiCheckbox-root": {
              color: "var(--border)",
              transform: "scale(0.9)",
            },
            "& .Mui-checked": {
              color: "#3b82f6 !important",
            },

            // 4. Footer & Pagination
            "& .MuiDataGrid-footerContainer": {
              borderTop: "1px solid var(--border)",
              backgroundColor: "var(--card-bg)",
              minHeight: "48px !important",
            },
            "& .MuiTablePagination-root": {
              color: "var(--foreground)",
              opacity: 0.7,
              fontSize: "12px",
            },
            "& .MuiTablePagination-selectIcon": {
              color: "var(--foreground)",
              opacity: 0.7,
            },

            // 5. Custom Effects (Blur)
            "& .blurred-cell": {
              filter: "blur(8px)",
              opacity: 0.6,
              transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
            },
            "& .blurred-cell:hover": {
              filter: "blur(0)",
              opacity: 1,
            },

            // 6. Overlay & Empty State Styling
            "& .MuiDataGrid-overlay": {
              backgroundColor: "transparent !important",
              color: "var(--foreground) !important",
              opacity: 0.6,
            },
            "& .MuiDataGrid-overlayWrapper": {
              backgroundColor: "transparent !important",
            },
            "& .MuiDataGrid-overlayWrapperInner": {
              backgroundColor: "transparent !important",
            },
            "& .MuiDataGrid-virtualScroller": {
              backgroundColor: "transparent !important",
            },

            // Scrollbar Customization
            "& ::-webkit-scrollbar": {
              width: "8px",
              height: "8px",
            },
            "& ::-webkit-scrollbar-track": {
              backgroundColor: "transparent",
            },
            "& ::-webkit-scrollbar-thumb": {
              backgroundColor: "var(--border)",
              borderRadius: "10px",
            },
            "& ::-webkit-scrollbar-thumb:hover": {
              backgroundColor: "var(--foreground)",
              opacity: 0.2,
            },
          }}
        />
      </div>
    </div>
  );
}

export default ReusableTable;
