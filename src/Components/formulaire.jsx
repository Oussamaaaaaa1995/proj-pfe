import React, { useState } from 'react';
import api from '../api';

const InspectionForm = () => {
  const [inspectionData, setInspectionData] = useState({
    inspectionDate: {
      day: '',
      month: '',
      year: '',
    },
    companyProject: '',
    inspectorName: {
      firstName: '',
      lastName: '',
    },
    inspectorId: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setInspectionData((prevState) => ({
      ...prevState,
      inspectionDate: {
        ...prevState.inspectionDate,
        [name]: value,
      },
      companyProject: name === 'companyProject' ? value : prevState.companyProject,
      inspectorName: {
        ...prevState.inspectorName,
        [name]: value,
      },
      inspectorId: name === 'inspectorId' ? value : prevState.inspectorId,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Inspection data:', inspectionData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Formulaire d'inspection</h2>
      <div className="inspection-date">
        <label htmlFor="day">Jour:</label>
        <input
          type="number"
          id="day"
          name="day"
          value={inspectionData.inspectionDate.day}
          onChange={handleChange}
        />

        <label htmlFor="month">Mois:</label>
        <input
          type="number"
          id="month"
          name="month"
          value={inspectionData.inspectionDate.month}
          onChange={handleChange}
        />

        <label htmlFor="year">Année:</label>
        <input
          type="number"
          id="year"
          name="year"
          value={inspectionData.inspectionDate.year}
          onChange={handleChange}
        />
      </div>

      <div className="company-project">
        <label htmlFor="companyProject">Nom du projet:</label>
        <input
          type="text"
          id="companyProject"
          name="companyProject"
          value={inspectionData.companyProject}
          onChange={handleChange}
        />
      </div>

      <div className="inspector-name">
        <label htmlFor="firstName">Nom:</label>
        <input
          type="text"
          id="firstName"
          name="firstName"
          value={inspectionData.inspectorName.firstName}
          onChange={handleChange}
        />

        <label htmlFor="lastName">Prénom:</label>
        <input
          type="text"
          id="lastName"
          name="lastName"
          value={inspectionData.inspectorName.lastName}
          onChange={handleChange}
        />
      </div>

      <div className="inspector-id">
        <label htmlFor="inspectorId">ID inspecteur:</label>
        <input
          type="text"
          id="inspectorId"
          name="inspectorId"
          value={inspectionData.inspectorId}
          onChange={handleChange}
        />
      </div>

      <button type="submit">Soumettre</button>
    </form>
  );
};

export default InspectionForm;
