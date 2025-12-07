import image from "./images/car1.png"

function App() {
  let UserName = "CAR";
  let description = "A passionate machine who loves to give adrenaline";
  return (
      
      <div className = "d-flex justify-content-center align-items-center min-vh-100" style = {{backgroundColor: "white", }} >
        <div className = "text-center" 
          style = {{width:"300px",
          border: "2px solid black",
          backgroundcolor: "white",
          borderradius: "15px",
          padding: "20px"
          }}>
          <img src = {image} className ="img-fluid" alt = "responsive" 
          style = {{width: "120px",
            height: "120px",
            borderRadius: "50%",
            marginbottom: "15px"
          }}/>
          <h2>{UserName}</h2>
          <p>{description}</p>
          <img src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtWM_O5bFJWCkHkFw2VuvYc-G2DiKqI5wp7j55b4nG5JhvD6550ZkDjoU&s" className ="img-fluid" alt = "responsive" ></img>
          <h6>Welcome to React Learning, {UserName}</h6>
        </div>
      </div>  
  );
}

export default App;
