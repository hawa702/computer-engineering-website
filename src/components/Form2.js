import React, { useState } from 'react';

function Form2() {
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.prenom || formData.prenom.length < 2 || formData.prenom.length > 30) {
      newErrors.prenom = 'Prénom requis, 2-30 lettres';
    }
    if (!formData.nom || formData.nom.length < 2 || formData.nom.length > 30) {
      newErrors.nom = 'Nom requis, 2-30 lettres';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
      newErrors.email = 'Email requis, format valide';
    }
    const phoneRegex = /^\d{2} \d{3} \d{2} \d{2}$/;
    if (!formData.telephone || !phoneRegex.test(formData.telephone)) {
      newErrors.telephone = 'Téléphone requis, format Sénégalais (ex: 77 867 34 44)';
    }
    if (!formData.message || formData.message.length > 10) {
      newErrors.message = 'Message requis, maximum 10 lettres';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert('Formulaire soumis avec succès!');
      setFormData({
        prenom: '',
        nom: '',
        email: '',
        telephone: '',
        message: ''
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{backgroundColor:'#f5f8faff'}}>
          <div>
            <label>Prénom:</label>
            <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} />

            {errors.prenom && <span className="error">{errors.prenom}</span>}
        
          </div>
          <div>
            <label>Nom:</label>
            <input type="text" name="nom" value={formData.nom} onChange={handleChange} />
            {errors.nom && <span className="error">{errors.nom}</span>}
          </div>
          <div>
            <label>Email:</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>
          <div>
            <label>Téléphone:</label>
            <input type="text" name="telephone" value={formData.telephone} onChange={handleChange} />
            {errors.telephone && <span className="error">{errors.telephone}</span>}
          </div>
          <div>
            <label>Message:</label>
            <textarea name="message" value={formData.message} onChange={handleChange} />
            {errors.message && <span className="error">{errors.message}</span>}
          </div>
      <button type="submit">Envoyer</button>
    </form>
  );
};

export default Form2;
