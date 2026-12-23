import { useRef } from "react";
export const FocusInput = () => {
  const inputRef = useRef(null);

  //malipulate dom with ref - use very rearly
  const handleInputFocus = ()=>{
    inputRef.current.focus(); 
  }
  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Enter your name" />
      <div style={{ marginTop: "20px" }}>
        <button onClick={handleInputFocus}>Focus Input</button>
      </div>
    </div>
  );
};
