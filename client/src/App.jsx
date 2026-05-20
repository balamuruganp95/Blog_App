import { useEffect, useState } from "react";
import RecordForm from "./components/RecordForm";
import RecordTable from "./components/RecordTable";
import {
  fetchRecords,
  createRecord as createRecordApi,
  updateRecord as updateRecordApi,
  deleteRecord as deleteRecordApi,
} from "./services/api";

function App() {
  const [records, setRecords] = useState([]);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const loadRecords = async () => {
    try {
      setLoading(true);
      const data = await fetchRecords();
      setRecords(data);
      setError("");
    } catch (err) {
      setError("Failed to fetch records. Check backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const handleSubmit = async (payload) => {
    try {
      setIsSaving(true);
      if (currentRecord) {
        await updateRecordApi(currentRecord._id, payload);
      } else {
        await createRecordApi(payload);
      }
      setCurrentRecord(null);
      await loadRecords();
    } catch (err) {
      setError("Failed to save record.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this record?");
    if (!confirmed) return;

    try {
      await deleteRecordApi(id);
      await loadRecords();
      if (currentRecord?._id === id) {
        setCurrentRecord(null);
      }
    } catch (err) {
      setError("Failed to delete record.");
    }
  };

  return (
    <main className="app">
      <h1>MERN CRUD Records</h1>
      <p className="subtitle">
        MongoDB-backed records with client-side filter, sort, and pagination.
      </p>

      {error && <p className="error">{error}</p>}

      <RecordForm
        currentRecord={currentRecord}
        onSubmit={handleSubmit}
        onCancel={() => setCurrentRecord(null)}
        isSaving={isSaving}
      />

      {loading ? (
        <p>Loading records...</p>
      ) : (
        <RecordTable
          records={records}
          onEdit={setCurrentRecord}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
}

export default App;
