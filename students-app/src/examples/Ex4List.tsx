interface HelloProps {
    name: string;
}

function Hello({name}: HelloProps) {
    return <h1 className="text-2xl font-bold">Salom, {name}!</h1>;
}

export default function Ex4List() {
  const names = ["Ali", "Vali", "Hasan", "Husan"];

  return (
    <div className="p-8">
      {names.map((n) => (
        <Hello key={n} name={n} />
      ))}
    </div>
  );
}