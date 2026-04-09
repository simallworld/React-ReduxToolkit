import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, incrementByAmount } from "./features/counter/counterSlice"


function App() {

  const count = useSelector(( state ) => state.counter.count);
  const dispatch = useDispatch();

  return (
    <>
      <h2 style={{ marginTop: "5pc" }}>React Redux Toolkit</h2>
      <p>Redux Toolkit used in the simply counter application to manage the state from centralised store.</p>


      <h2 style={{ marginTop: "5pc" }}>Counter App</h2>
      <p>Counter: {count}</p>
      <div>
        <button style={{ margin: "5px", padding: "6px", backgroundColor: "red", border: "none", borderRadius: "4px"}} onClick={() => dispatch(decrement())}>Decrement</button>
        <button style={{ margin: "5px", padding: "6px", backgroundColor: "green", border: "none", borderRadius: "4px"}} onClick={() => dispatch(increment())}>Increment</button>
        <button style={{ margin: "5px", padding: "6px", backgroundColor: "cyan", color: "black", border: "none", borderRadius: "4px" }} onClick={() => dispatch(incrementByAmount(10))}>Increment by 10</button>
      </div>
    </>
  )
}

export default App
