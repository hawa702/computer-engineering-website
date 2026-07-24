import React from 'react';

function Section3_2() {
  return (
    <section style={{ backgroundColor: '#f5f8faff', padding: '20px' }}>
      <h2 style={{ color: 'black' }}><u>Contact du département</u></h2>
      <p>Email: departement.info@univ.sn</p>
      <p>Téléphone: +221 77 123 45 67</p>
      <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
        <a href="https://facebook.com/groups/3122754811284995/" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-facebook" style={{ fontSize: '24px', color: '#3b5998' }}></i> Facebook
        </a>
        <a href="https://www.instagram.com/actu_fun_shoot_uasz?igsh=MXZzNTVxZXFuYWxmeg==" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-instagram" style={{ fontSize: '24px', color: '#E1306C' }}></i> Instagram
        </a>
        <a href="https://www.twitter.com/departementinfo" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-twitter" style={{ fontSize: '24px', color: '#1DA1F2' }}></i> Twitter
        </a>
        <a href="https://whatsapp.com/channel/0029Vb7dibsH5JM5i9MjuL11" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-whatsapp" style={{ fontSize: '24px', color: '#25D366' }}></i> WhatsApp
        </a>
      </div>
    </section>
  );
}

export default Section3_2;
