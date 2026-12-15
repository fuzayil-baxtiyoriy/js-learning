interface HelloProps {
  name: string;
}

function Hello({ name }: HelloProps) {
  return <h1 className="text-2xl font-bold">Salom, {name}!</h1>;
}

export default function Ex3Props() {
  return (
    <div className="p-8">
      <Hello name="Ali" />
      <Hello name="Vali" />
      <Hello name="Hasan" />
    </div>
  );
}