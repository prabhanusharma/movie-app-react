import { Allroutes } from "./routes/Allroutes";
import { Header, Footer } from "./components/Index";

import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Allroutes />
      <Footer />
    </div>
  );
}

export default App;
