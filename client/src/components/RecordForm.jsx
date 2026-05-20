import { useEffect, useState } from "react";

const initialState = {
  name: "",
  email: "",
  age: "",
  city: "",
};

function RecordForm({ currentRecord, onSubmit, onCancel, isSaving }) {
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState("");

  useEffect(() => {
    if (currentRecord) {
      setFormData({
        name: currentRecord.name,
        email: currentRecord.email,
        age: currentRecord.age,
        city: currentRecord.city,
      });
    } else {
      setFormData(initialState);
    }
    setError("");
  }, [currentRecord]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, email, age, city } = formData;

    if (!name.trim() || !email.trim() || !city.trim() || !age) {
      setError("All fields are required.");
      return;
    }

    if (Number(age) < 1) {
      setError("Age must be at least 1.");
      return;
    }

    setError("");
    onSubmit({ ...formData, age: Number(age) });
  };

  return (
    <form className="record-form" onSubmit={handleSubmit}>
      <h2>{currentRecord ? "Edit Record" : "Add Record"}</h2>

      <div className="form-grid">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="number"
          min="1"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
        />
      </div>

      {error && <p className="error">{error}</p>}

      <div className="form-actions">
        <button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : currentRecord ? "Update" : "Create"}
        </button>
        {currentRecord && (
          <button type="button" onClick={onCancel} className="secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default RecordForm;
