function Hello() {
  return <h1 className="text-2xl font-bold">Salom!</h1>;
}

export default function Ex1Component() {
  return (
    <div className="p-8">
      <Hello />
      <Hello />
      <Hello />
    </div>
  );
}