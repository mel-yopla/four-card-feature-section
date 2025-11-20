import { Hero } from "./components/Hero";
import { Container } from "./components/Container";

function App() {
  return (
    <main className="font-Poppins flex justify-center text-Grey-500">
      <section className="w-[296px] my-20 xl:w-[1100px]">
        <Hero />
        <Container />
      </section>
    </main>
  );
}

export default App;
