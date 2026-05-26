import React from 'react'
import Columns from './components/Columns'

const App = () => {
  return (
    <div className='App bg-[#333333] min-h-screen w-full flex flex-wrap gap-4 py-4 justify-center items-start'>
      <Columns state="PLANNED" />
      <Columns state="ONGOING" />
      <Columns state="DONE" />
    </div>
  )
}

export default App
