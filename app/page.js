import Counter from "./components/Counter";

async function getHelloData() {
  const res = await fetch("http://localhost:3000/api/hello", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

export default async function HomePage() {
  const data = await getHelloData();

  return (
    <div>
      <h2>{process.env.NEXT_PUBLIC_APP_TITLE}</h2>
      <p>Server-only name: {process.env.MY_NAME}</p>
      <p>API message: {data.message}</p>
      <Counter />
    </div>
  );
}