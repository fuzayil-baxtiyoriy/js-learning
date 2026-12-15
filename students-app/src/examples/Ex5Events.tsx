export default function Ex5Events() {
    const sayHi = () => {
        alert("Salom!");
    };
    
    return (
    <div className="p-8">
      <button onClick={sayHi} className="rounded bg-blue-600 px-4 py-2 text-white">
        Click me  <meta name="keywords" content="" />
      </button>
    </div>
  );
}