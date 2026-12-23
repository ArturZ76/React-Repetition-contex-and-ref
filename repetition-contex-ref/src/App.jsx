import "./App.css";
// import { Header } from "./components/Header";
// import { UserContextProvider } from "./context/UserContextProvider";
import { StopWatch } from "./components/StopWatch";
import { FocusInput } from "./components/FocusInput";

function App() {
  return (
    // <UserContextProvider>
    //   <div>
    //     <h1>Dashboard</h1>
    //     <Header />
    //   </div>
    // </UserContextProvider>
    <>
      <StopWatch />
      <br />
      <FocusInput />
    </>
  );
}

export default App;
