import { useState } from "react";

export default function Ex6State() {
  // ❌ Ishlamaydigan variant: ekranda doim 0
  let wrongCount = 0;

  // ✅ To'g'ri variant
  const [count, setCount] = useState(0);

  return (
    <div className="space-y-6 p-8">
      <div>
        <p className="text-gray-500">Oddiy o'zgaruvchi (ishlamaydi):</p>
        <p className="text-2xl">{wrongCount}</p>
        <button
          onClick={() => {
            wrongCount = wrongCount + 1;
            console.log("wrongCount:", wrongCount);
          }}
          className="rounded bg-gray-300 px-4 py-2"
        >
          +
        </button>
      </div>

      <div>
        <p className="text-gray-500">useState (ishlaydi):</p>
        <p className="text-2xl">{count}</p>
        <button
          onClick={() => setCount(count + 1)}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          +
        </button>
      </div>
    </div>
  );
}