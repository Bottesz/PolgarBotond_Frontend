import { AdatProvider } from "./context/AdatContext";
import KartyaEsemenyek from "./components/KartyaEsemenyek";
import Urlap from "./components/Urlap";
import EgyEsemeny from "./components/EgyEsemeny";
import "./App.css";

function App() {
  return (
    <AdatProvider>
      <div className="App">
        <header>
          <h1>Események Neked</h1>
        </header>
        <main>
          <Urlap />
          <KartyaEsemenyek />
          <hr />
          <EgyEsemeny />
        </main>
      </div>
    </AdatProvider>
  );
}

export default App;
