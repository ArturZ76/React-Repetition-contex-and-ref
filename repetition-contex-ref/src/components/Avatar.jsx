import { useContext, use } from "react";
import { UserContext } from "../context/UserContext";

export const Avatar = ({isLoading = true}) => {

  // if(isLoading){
  //   return <div>Loading user data...</div>
  // }
    // const { user, setUser } = use(UserContext);
  const { user, setUser } = useContext(UserContext);
  // Funkcja use w React 19 pozwala odczytywać wartości z obietnic (Promises)
  //  oraz kontekstu (Context) bezpośrednio podczas renderowania komponentu. 
  // W przeciwieństwie do standardowych hooków można ją wywoływać warunkowo 
  // (np. wewnątrz if lub pętli), co znacznie upraszcza pobieranie danych we współpracy z Suspense 
  // i eliminuje potrzebę pisania dodatkowego kodu w useEffect.
  const { user: user2 } = use(UserContext);
  const toggleTheme = () => {
    setUser({
      ...user,
      theme: user.theme === "dark" ? "light" : "dark",
    });
  };

  const isLight = user.theme === "light";

  const buttonStyle = {
    backgroundColor: isLight ? "#ffffff" : "#222222",
    color: isLight ? "#222222" : "#ffffff",
    border: "1px solid #888888",
    padding: "8px 16px",
    borderRadius: "4px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  };

  return (
    <div>
      <p>Welcome, {user.name}!</p>
      <p>Current theme: {user2.theme}</p>
      <button onClick={toggleTheme} style={buttonStyle}>
        Toggle Theme
      </button>
    </div>
  );
};
