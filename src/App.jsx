import "./App.css";
import FormularioCep from "./components/FormularioCep.jsx";
import FormularioEntrevero from "./components/FormularioEntrevero.jsx";
import Header from "./components/Header.jsx";

function App() {
  return(
    <div>
      <Header />
      <FormularioCep />
      <FormularioEntrevero />
    </div>
  )
}

export default App;
