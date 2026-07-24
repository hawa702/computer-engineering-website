import React, { useState } from 'react';

function Form1({ onAddEnseignement, niveaux }) {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ niveau: '', nom: '', description: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.niveau) newErrors.niveau = 'Niveau requis';
    if (!formData.nom || formData.nom.length < 8 || formData.nom.length > 30) newErrors.nom = 'Nom requis, 8-30 lettres';
    if (!formData.description || formData.description.length < 50) newErrors.description = 'Description requise, minimum 50 lettres';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onAddEnseignement(formData);
      setFormData({ niveau: '', nom: '', description: '' });
      setIsVisible(false);
    }
  };

  return (
    <div>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? 'Cacher le formulaire' : 'Ajouter un enseignement'}
      </button>
      {isVisible && (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Niveau:</label>
            <select name="niveau" value={formData.niveau} onChange={handleChange}>
              <option value="">Sélectionner</option>
              {niveaux.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            {errors.niveau && <span className="error">{errors.niveau}</span>}
          </div>
          <div>
            <label>Nom:</label>
            <input type="text" name="nom" value={formData.nom} onChange={handleChange} />
            {errors.nom && <span>{errors.nom}</span>}
          </div>
          <div>
            <label>Description:</label>
            <textarea name="description" value={formData.description} onChange={handleChange} />
            {errors.description && <span>{errors.description}</span>}
          </div>
          <button type="submit">Ajouter</button>
        </form>
      )}
    </div>
  );
};

export default Form1;
