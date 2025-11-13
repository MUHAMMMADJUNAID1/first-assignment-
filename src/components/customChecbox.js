import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const CustomCheckbox = ({ label, checked = false, onChange }) => {
    const handleChange = () => {
        onChange(!checked);
    };
    return (_jsxs("label", { className: "flex items-center justify-between cursor-pointer select-none my-3 p-2 rounded hover:bg-gray-100 transition-colors", children: [_jsx("span", { className: "text-gray-800", children: label }), _jsx("input", { type: "checkbox", className: "peer hidden", checked: checked, onChange: handleChange }), _jsx("div", { className: `
          h-6 w-6 flex items-center justify-center rounded-md
          border border-gray-300
          transition-all duration-200
          ${checked ? 'bg-blue-500 border-blue-500' : 'bg-white'}
        `, children: _jsx("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: "2", stroke: "currentColor", className: `w-5 h-5 ${checked ? "text-white " : "text-gray-400"} transition-colors duration-200`, children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M5 13l4 4L19 7" }) }) })] }));
};
export default CustomCheckbox;
