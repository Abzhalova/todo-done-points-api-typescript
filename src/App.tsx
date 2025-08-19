import Home from "./components/layout/home/Home";

const API_URL = import.meta.env.VITE_API_URL as string;

function App() {
  return (
    <>
      <Home />
    </>
  );
}

export default App;
