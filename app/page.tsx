import Hello from "./components/hello";

const Home = () => {
  console.log("Home Component");
  return (
    <main>
      <div className="text-3xl underline">
        Welcome To Next Js With Js Mastery
      </div>
      <Hello />
    </main>
  );
};

export default Home;
