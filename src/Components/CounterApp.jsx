import { useState } from "react";

const CounterApp = () => {
//useState
const [counter, setCounter] = useState(0);    

//Increment
  const handleIncrement=()=>{
    setCounter(counter+1)
  }


//Decrement
  const handleDecrement=()=>{
    if(counter!=0){
    setCounter(counter-1)
    }
    else{
        setCounter(0)
    }
  }

//Reset to 0
  const handleReset=()=>{
    setCounter(0)
  }


  return (
    <>
      <div className="container">
        <h1>Counter App</h1>
        <h1>{counter}</h1>
     
  <div class="button-group">
    <button class="btn btn-increment" onClick={handleIncrement}>Increment</button>
    <button class="btn btn-decrement" onClick={handleDecrement}>Decrement</button>
    <button class="btn btn-reset" onClick={handleReset}>Reset</button>
  </div>
</div>
    </>
  );
};

export default CounterApp;
