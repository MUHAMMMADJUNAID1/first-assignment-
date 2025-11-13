
import { useState } from 'react';
import './App.css'
import CustomCheckbox from './components/CustomChecbox';
function App() {
  const [isChecked, setIsChecked] = useState(false)  ;
  const [isPage1Checked, setIsPage1Checked] = useState(false)  ;
  const [isPage2Checked, setIsPage2Checked] = useState(false)  ;
  const [isPage3Checked, setIsPage3Checked] = useState(false)  ;
  const [isPage4Checked, setIsPage4Checked] = useState(false)  ;

  
  return (
  <>
  <div
  className=' flex-col flex items-center mt-35 justify-between'>
    <div className='w-[370px] h-[390px] shadow-2xl rounded mx-30 px-7 pt-2 bg-white'>
    <CustomCheckbox
        label="All Pages"
        checked={isChecked}
        onChange={setIsChecked}
        />
  
  {
    isChecked  === true ?  ( 
      <div>
        <div className="border-t w-full border-gray-300 my-4"></div>
      <CustomCheckbox
          label="Page 1"
          checked={isPage1Checked}
          onChange={setIsPage1Checked}
          />
           <CustomCheckbox
          label="Page 2"
          checked={isPage2Checked}
          onChange={setIsPage2Checked}
          />
           <CustomCheckbox
          label="Page 3"
          checked={isPage3Checked}
          onChange={setIsPage3Checked}
          />
           <CustomCheckbox
          label="Page 4"
          checked={isPage4Checked}
          onChange={setIsPage4Checked}
            />
      </div>
    )
     : (
      <></>
     )
  }

<div className="border-t w-full border-gray-300 my-4"></div>
  <div  className='w-full h-10 bg-[#FFCE22] rounded flex items-center justify-center cursor-pointer'>
  <button className='text-black'>
    Done
  </button>
  </div>
    </div>
    </div>
    
    </>
  )
}

export default App


  {/* <div className="p-4 bg-white rounded-xl shadow-sm max-w-sm">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Select Your Skills
      </h3>
      {skills.map((skill) => (
        <label
          key={skill}
          className="flex items-center space-x-2 mb-2 cursor-pointer"
        >
          <input
            type="checkbox"
            checked={selected.includes(skill)}
            className="h-5 w-5 accent-indigo-600 rounded-md transition-all"
          />
          <span className="text-gray-700">{skill}</span>
        </label>
      ))}

      <p className="mt-3 text-sm text-gray-500">
        Selected: {selected.join(", ") || "None"}
      </p>
    </div> */}