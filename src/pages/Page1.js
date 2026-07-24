import React from 'react';
import Section1_1 from '../components/Section1_1';
import Section1_2 from '../components/Section1_2';
import Section1_3 from '../components/Section1_3';
import Section1_4 from '../components/Section1_4';


const Page1 = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' ,backgroundColor:'#eaedf1ff '}} > 
      <h1
      style={{
          backgroundColor: '#25b343ff', 
          color: 'white',              
          padding: '10px 20px',        
          borderRadius: '8px',         
          display: 'inline-block',   
          position:'center'   
        }}


      >PRESENTATION DU L2I</h1>
      <Section1_1 />
      <Section1_2 />
      <Section1_3 />
      <Section1_4 />
    </div>
  );
};

export default Page1;
