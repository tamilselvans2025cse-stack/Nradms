import { useMemo, useState } from "react";
import { EmptyState, Input } from "./ui";

const PAGE_SIZE = 6;

export default function DataTable({ columns, rows, searchKeys = [], filters, emptyProps, rowActions }) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState(1);
  const [page, setPage] = useState(1);
  const [activeFilters, setActiveFilters] = useState({});

  const filtered = useMemo(() => {
    let out = rows;
    if (query.trim()) {
      const q = query.toLowerCase();
      out = out.filter((r) => searchKeys.some((k) => String(r[k] ?? "").toLowerCase().includes(q)));
    }
    Object.entries(activeFilters).forEach(([key, val]) => {
      if (val) out = out.filter((r) => String(r[key]) === val);
    });
    if (sortKey) {
      out = [...out].sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey];
        if (typeof av === "number") return (av - bv) * sortDir;
        return String(av ?? "").localeCompare(String(bv ?? "")) * sortDir;
      });
    }
    return out;
  }, [rows, query, searchKeys, sortKey, sortDir, activeFilters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function toggleSort(key) {
    if (sortKey === key) setSortDir((d) => -d);
    else { setSortKey(key); setSortDir(1); }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        {searchKeys.length > 0 && (
          <div className="flex-1 min-w-[200px]">
            <Input
              placeholder="Search..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            />
          </div>
        )}
        {filters?.map((f) => (
          <select
            key={f.key}
            value={activeFilters[f.key] || ""}
            onChange={(e) => { setActiveFilters((s) => ({ ...s, [f.key]: e.target.value })); setPage(1); }}
            className="rounded-lg border border-field-200 bg-white px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-field-400"
          >
            <option value="">{f.label}</option>
            {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState {...(emptyProps || { title: "Nothing here yet", message: "No records match your search." })} />
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-field-100">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-field-50 text-left text-xs uppercase tracking-wide text-muted">
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      onClick={() => col.sortable !== false && toggleSort(col.key)}
                      className={`px-4 py-3 font-medium ${col.sortable !== false ? "cursor-pointer select-none hover:text-field-700" : ""}`}
                    >
                      {col.label} {sortKey === col.key && (sortDir === 1 ? "↑" : "↓")}
                    </th>
                  ))}
                  {rowActions && <th className="px-4 py-3" />}
                </tr>
              </thead>
              <tbody>
                {pageRows.map((row, i) => (
                  <tr key={row.id ?? i} className="border-t border-field-50 hover:bg-field-50/50 transition-colors">
                    {columns.map((col) => (
                      <td key={col.key} className="px-4 py-3 text-ink">
                        {col.render ? col.render(row) : row[col.key]}
                      </td>
                    ))}
                    {rowActions && (
                      <td className="px-4 py-3 text-right whitespace-nowrap">{rowActions(row)}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between mt-4 text-sm text-muted">
            <span>Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}</span>
            <div className="flex gap-1">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1 rounded-lg border border-field-200 disabled:opacity-40 hover:bg-field-50"
              >Prev</button>
              <span className="px-3 py-1">{page} / {totalPages}</span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1 rounded-lg border border-field-200 disabled:opacity-40 hover:bg-field-50"
              >Next</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
