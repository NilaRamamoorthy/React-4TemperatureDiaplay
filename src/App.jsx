import React from 'react';
import TemperatureDisplay from './components/TemperatureDisplay';



function App() {
  return (
    <>
    <div style={{ display:'flex',
                  gap:'10px',
                  justifyContent:'center',
                  alignItems:'center'

        }}>
      <TemperatureDisplay temperature={35} />
      <TemperatureDisplay temperature={10} />
      <TemperatureDisplay temperature={22} />
    </div>



    </>
  )
}

export default App
