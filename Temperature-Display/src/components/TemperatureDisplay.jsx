import React from 'react';

function TemperatureDisplay({ temperature }) {
  let status = '';
  let statusColor = '';

  if (temperature > 30) {
    status = 'Hot';
    statusColor = 'red';
  } else if (temperature < 15) {
    status = 'Cold';
    statusColor = 'blue';
  } else {
    status = 'Normal';
    statusColor = 'orange';
  }

  const containerStyle = {
    padding: '20px',
    margin: '30px auto',
    maxWidth: '300px',
    textAlign: 'center',
    border: '2px solid #ccc',
    borderRadius: '10px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
    
    
  };

  const tempStyle = {
    color: 'purple',
    fontWeight: 'bold',
  };

  const statusStyle = {
    color: statusColor,
    fontWeight: 'bold',
  };

  return (
    <div style={containerStyle}>
      <h2>
        Temperature: <span style={tempStyle}>{temperature}°C</span>
      </h2>
      <p>
        Status: <span style={statusStyle}>{status}</span>
      </p>
    </div>
  );
}

export default TemperatureDisplay;
