function App() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1> Welcome to My React App</h1>
      <p>This is a simple boilerplate with some elements and images.</p>

      <h2> Some Images</h2>
      <img 
        src="https://placehold.co/600x400/000000/FFF" 
        alt="Placeholder 1" 
        style={{ margin: "10px", borderRadius: "10px" }}
      />
      <img 
        src="https://placehold.co/600x400/00000/FFF" 
        alt="Placeholder 2" 
        style={{ margin: "10px", borderRadius: "10px" }}
      />

      <h2> A Simple List</h2>
      <ul className="custom-list">
  <li> My name is Konain Shahzad</li>
  <li> Creative Super Hero</li>
 
</ul>


      <button style={{ padding: "10px 20px", marginTop: "15px", cursor: "pointer" }}>
        Click Me
      </button>
    </div>
  );
}

export default App;
