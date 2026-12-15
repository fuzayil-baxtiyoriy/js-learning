import { useState } from "react";

export default function Ex7Conditional() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-8">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        {isOpen ? "Yopish" : "Ochish"}
      </button>

      {isOpen && <p className="mt-4">Yashirin matn 👋</p>}
    </div>
  );
}