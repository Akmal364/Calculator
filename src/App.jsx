import React, { useState } from "react";

const App = () => {
  const [input, setInput] = useState("0");

  const buttons = [
    "AC",
    "⌫",
    "%",
    "÷",
    "7",
    "8",
    "9",
    "×",
    "4",
    "5",
    "6",
    "−",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
  ];

  const handleClick = (value) => {
    if (value === "AC") {
      setInput("0");
    } else if (value === "⌫") {
      if (input.length === 1) {
        setInput("0");
      } else {
        setInput(input.slice(0, -1));
      }
    } else if (value === "=") {
      try {
        const result = eval(
          input
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
        );

        setInput(result.toString());
      } catch {
        setInput("Error");
      }
    } else {
      if (input === "0" && value !== ".") {
        setInput(value);
      } else {
        setInput(input + value);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-5">
      <div className="w-[360px] rounded-[35px] bg-[#111827] shadow-2xl p-5 border border-white/10">
        
        {/* Display */}
        <div className="h-[120px] flex items-end justify-end mb-6 px-3">
          <h1 className="text-white text-[52px] font-light break-all">
            {input}
          </h1>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-4">
          {buttons.map((btn, index) => (
            <button
              key={index}
              onClick={() => handleClick(btn)}
              className={`
                h-[70px]
                rounded-2xl
                text-[26px]
                font-medium
                transition-all
                duration-200
                active:scale-95

                ${
                  ["÷", "×", "−", "+", "="].includes(btn)
                    ? "bg-orange-500 hover:bg-orange-400 text-white"
                    : ["AC", "⌫", "%"].includes(btn)
                    ? "bg-slate-400 hover:bg-slate-300 text-black"
                    : "bg-[#1f2937] hover:bg-[#374151] text-white"
                }

                ${btn === "0" ? "col-span-2" : ""}
              `}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;