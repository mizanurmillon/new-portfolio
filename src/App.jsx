import Portfolio from "./components/Portfolio";

function App() {
  return (
    <div className="bg-slate-900 text-white">
      <div className="bg-[url('./assets/BG.png')] bg-cover bg-no-repeat bg-center">
        <Portfolio />
      </div>
    </div>
  );
}

export default App;
