import React from 'react';

export default function Banner() {
  return (
    <div style={{ marginBottom: '20px', position: 'relative', overflow: 'hidden', borderRadius: '40px', boxShadow: '0 8px 30px rgba(0,0,0,0.15)' }}>
      <img 
        src="/imgs/banner.png"
        alt="Sale Banner" 
        style={{ width: '100%', height: 'auto', display: 'block' }} 
      />
    </div>
  );
}
