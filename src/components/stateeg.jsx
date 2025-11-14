import { useState } from "react";
import Counter from "./state2";
function App() {
    const [fruit, setFruit] = useState("mango");
    const handleFruit = () => {
        setFruit("banana");
    }
    return (
        <div>
            <h1>My favorite fruit is {fruit}</h1>
            <button onClick={handleFruit}>Change Fruit</button>
            <Counter />
            
        </div>
    )
}