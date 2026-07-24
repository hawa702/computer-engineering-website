import React from 'react';
import Section3_1 from '../components/Section3_1';
import Section3_2 from '../components/Section3_2';
import Slider3Images from '../components/Slider3Images';
import Form2 from '../components/Form2';

const Page3 = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px', backgroundColor:'#eaedf1ff' }} >
      <h1
        style={{
          backgroundColor: '#25b343ff',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '8px',
          display: 'inline-block'
        }}
      >DEPARTEMENT INFORMATIQUE</h1>
      <Section3_1 />
      <Section3_2 />
      <Form2 />
    </div>
  );
};

export default Page3;
