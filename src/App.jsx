import React from 'react'
import Header from "./components/Header";
import Weather from './components/Weather'

const App = () => {
  return (
    <div className='app'>
      <Header/>
      <Weather/>
    </div>
  )
}

export default App
