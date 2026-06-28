import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    place: '',
    name: '',
    age: ''
  });
  const [records, setRecords] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddData = () => {
    // Validate that fields are filled out before adding
    if (!formData.place.trim() || !formData.name.trim() || !formData.age.trim()) {
      return;
    }

    // Add entry to records list
    setRecords([...records, { ...formData }]);
    
    // Reset inputs after successful submission
    setFormData({ place: '', name: '', age: '' });
  };

  const handleClearForm = () => {
    setFormData({ place: '', name: '', age: '' });
  };

  const handleRemoveRow = (indexToRemove) => {
    setRecords(records.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Add People to Table</h1>
        <p className="subtitle">Enter Place, Name, and Age, then click Add.</p>

        <div className="form-container">
          <div className="input-field">
            <label>Place</label>
            <input
              type="text"
              name="place"
              placeholder="e.g. Mumbai"
              value={formData.place}
              onChange={handleInputChange}
            />
          </div>

          <div className="input-field">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Akash"
              value={formData.name}
              onChange={handleInputChange}
            />
          </div>

          <div className="input-field">
            <label>Age</label>
            <input
              type="text"
              name="age"
              placeholder="e.g. 24"
              value={formData.age}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="button-group">
          <button onClick={handleAddData} className="add-btn">Add</button>
          <button onClick={handleClearForm} className="clear-btn">Clear</button>
        </div>

        {records.length === 0 ? (
          <div className="empty-state">
            No entries yet. Add your first row!
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Place</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {records.map((record, index) => (
                  <tr key={index}>
                    <td>{record.place}</td>
                    <td>{record.name}</td>
                    <td>{record.age}</td>
                    <td>
                      <button 
                        onClick={() => handleRemoveRow(index)} 
                        className="remove-btn"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;