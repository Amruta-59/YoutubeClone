import React,{useState} from 'react'
import Navbar from './components/Navbar'

import MainBox from './components/MainBox'
import Style from './css/App.module.css'

const App = () => {
  let [toggle,setToggle]=useState(true);
  return (
    <>
      <div className={Style.layout}>
        <Navbar />
        <div className={Style.mainLayout}>
            <MainBox/>
       </div>
      </div>
    </>
  )
}

export default App