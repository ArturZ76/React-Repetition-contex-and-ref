import "./App.css";
import { Header } from "./components/Header";
import { UserContextProvider } from "./context/UserContextProvider";

function App() {
  return (
    <UserContextProvider>
      <div>
        <h1>Dashboard</h1>
        <Header />
      </div>
    </UserContextProvider>
  );
}

export default App;
