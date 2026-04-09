import './App.css'

function App() {

  return (
    <>
      <h2 style={{ marginTop: "5pc" }}>React Redux Toolkit</h2>
      <p>Redux Toolkit used in the simply counter application to manage the state from centralised store.</p>


      <h2 style={{ marginTop: "5pc" }}>Counter App</h2>
      {/* <p>Counter: {count}</p> */}
      <div>
        <button style={{ margin: "5px", padding: "6px", backgroundColor: "red", border: "none", borderRadius: "4px" }}>Decrement</button>
        <button style={{ margin: "5px", padding: "6px", backgroundColor: "green", border: "none", borderRadius: "4px" }}>Increment</button>
      </div>
    </>
  )
}

export default App
