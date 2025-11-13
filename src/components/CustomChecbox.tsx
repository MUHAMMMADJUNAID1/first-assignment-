import React from 'react';

interface CheckboxProps {
  label: string | "All Pages";
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const CustomCheckbox: React.FC<CheckboxProps> = ({ label, checked= false, onChange }) => {
  const handleChange = () => {
    onChange(!checked);
  };

  return (
    <label className="flex items-center justify-between cursor-pointer select-none my-3 p-2 rounded hover:bg-gray-100 transition-colors">
      <span className="text-gray-800">{label}</span>
      
      {/* Hidden checkbox */}
      <input
        type="checkbox"
        className="peer hidden"
        checked={checked}
        onChange={handleChange}
      />
      
      {/* Checkbox box */}
      <div
        className={`
          h-6 w-6 flex items-center justify-center rounded-md
          border border-gray-300
          transition-all duration-200
          ${checked ? 'bg-blue-500 border-blue-500' : 'bg-white'}
        `}
      >
        {/* Tick icon */}
        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            className={`w-5 h-5 ${checked ? "text-white " : "text-gray-400"} transition-colors duration-200`}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
    
          
      </div>
    </label>
  );
};

export default CustomCheckbox;
