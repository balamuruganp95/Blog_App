import { useMemo, useState } from "react";

const PAGE_SIZE_OPTIONS = [5, 10, 20];

function RecordTable({ records, onEdit, onDelete }) {
  const [filterText, setFilterText] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "name", direction: "asc" });
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredRecords = useMemo(() => {
    const term = filterText.trim().toLowerCase();
    if (!term) return records;
    return records.filter((record) =>
      [record.name, record.email, record.city, String(record.age)]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [records, filterText]);

  const sortedRecords = useMemo(() => {
    const sorted = [...filteredRecords];
    sorted.sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
      }

      const result = String(aVal).localeCompare(String(bVal));
      return sortConfig.direction === "asc" ? result : -result;
    });
    return sorted;
  }, [filteredRecords, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(sortedRecords.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const paginatedRecords = sortedRecords.slice(startIndex, startIndex + pageSize);

  const requestSort = (key) => {
    setCurrentPage(1);
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  return (
    <div className="table-section">
      <div className="table-controls">
        <input
          type="text"
          placeholder="Filter by name, email, city, age..."
          value={filterText}
          onChange={(e) => {
            setFilterText(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setCurrentPage(1);
          }}
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <option key={size} value={size}>
              {size} / page
            </option>
          ))}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th onClick={() => requestSort("name")}>Name</th>
            <th onClick={() => requestSort("email")}>Email</th>
            <th onClick={() => requestSort("age")}>Age</th>
            <th onClick={() => requestSort("city")}>City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedRecords.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty">
                No records found.
              </td>
            </tr>
          ) : (
            paginatedRecords.map((record) => (
              <tr key={record._id}>
                <td>{record.name}</td>
                <td>{record.email}</td>
                <td>{record.age}</td>
                <td>{record.city}</td>
                <td className="actions">
                  <button onClick={() => onEdit(record)} className="secondary">
                    Edit
                  </button>
                  <button onClick={() => onDelete(record._id)} className="danger">
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="pagination">
        <button
          className="secondary"
          disabled={safeCurrentPage === 1}
          onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
        >
          Prev
        </button>
        <span>
          Page {safeCurrentPage} of {totalPages}
        </span>
        <button
          className="secondary"
          disabled={safeCurrentPage === totalPages}
          onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default RecordTable;
