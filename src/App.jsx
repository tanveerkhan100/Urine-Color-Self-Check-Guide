import React, { useState } from "react";
import "./App.css";

export default function UrineColorChecker() {
  const [selected, setSelected] = useState(null);

  const options = [
    {
      id: 1,
      label: "Very Light / Pale Yellow",
      color: "#f9f6b3",
      hydration: "Excellent hydration",
      message:
        "Your hydration looks excellent. Pale yellow is the ideal urine color for most people.",
      tips: ["Maintain current fluid intake.", "Continue drinking throughout the day."],
    },
    {
      id: 2,
      label: "Light Yellow",
      color: "#f2e48b",
      hydration: "Normal hydration",
      message:
        "You're well-hydrated. This is a healthy urine color that indicates adequate water intake.",
      tips: ["Keep water intake steady.", "Drink a bit more if active or in hot weather."],
    },
    {
      id: 3,
      label: "Yellow",
      color: "#e0c764",
      hydration: "Slightly dehydrated",
      message:
        "You may need more water. This shade suggests your body is concentrating urine slightly.",
      tips: [
        "Drink 1–2 extra glasses of water.",
        "Increase intake if exercising or fasting.",
      ],
    },
    {
      id: 4,
      label: "Dark Yellow",
      color: "#c9a743",
      hydration: "Dehydrated",
      message:
        "This color often means you're dehydrated. Your body is conserving water.",
      tips: [
        "Drink water consistently over the next 1–2 hours.",
        "Add electrolytes if you're sweating heavily.",
      ],
    },
    {
      id: 5,
      label: "Amber / Honey",
      color: "#b07f2e",
      hydration: "Significantly dehydrated",
      message:
        "Your hydration is low. This is a strong sign your body needs more fluids.",
      tips: [
        "Drink water steadily—avoid chugging.",
        "Consider adding electrolytes.",
        "Avoid caffeine until rehydrated.",
      ],
    },
    {
      id: 6,
      label: "Brown / Tea-Colored",
      color: "#7a4c21",
      hydration: "Possible severe dehydration / medical concern",
      message:
        "Dark brown urine may indicate severe dehydration or a medical issue (liver, kidneys, rhabdomyolysis).",
      tips: [
        "Hydrate immediately.",
        "If this persists or you feel unwell, seek medical care.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold text-center mb-2">
          Urine Color Self-Check Guide
        </h2>
        <p className="text-gray-500 text-xs text-center mb-5">
          A simple hydration check based on urine color. Not medical advice.
        </p>

        {/* Color Choices */}
        <div className="space-y-3">
          {options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setSelected(opt)}
              className={`w-full flex items-center p-3 rounded-lg border cursor-pointer transition 
                ${selected?.id === opt.id ? "border-blue-600 bg-blue-50" : "border-gray-300 bg-gray-50 hover:bg-gray-100"}
              `}
            >
              <div
                className="w-10 h-10 rounded-md border border-gray-400 mr-4"
                style={{ backgroundColor: opt.color }}
              ></div>
              <span className="text-sm font-medium text-gray-700">{opt.label}</span>
            </button>
          ))}
        </div>

        {/* Result */}
        {selected && (
          <div className="bg-gray-50 p-4 rounded-lg shadow-inner mt-6">
            <h3 className="text-lg font-medium mb-1">
              Hydration Status:{" "}
              <span className="text-blue-700">{selected.hydration}</span>
            </h3>

            <p className="text-sm text-gray-700 mb-3">{selected.message}</p>

            <h4 className="text-sm font-semibold mb-1">Tips:</h4>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {selected.tips.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>

            <hr className="my-3" />

            <p className="text-[11px] text-gray-400">
              Colors can also be affected by vitamins, medications, foods (beets, B-vitamins),
              or medical conditions. Persistent dark urine should be evaluated by a professional.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
