import Card from "./card";
import imagecard from "./imagecomp";
import "./style.css";

function App() {
  return (
    <div className="container">
      <h1 className="main-heading">Naruto Character's-Gallery</h1>
      
      <div className="Cardgal">
        {imagecard.map(function(item) {
          return (
            <Card 
              key={item.id} 
              image={item.image} 
              title={item.title} 
              desc={item.desc} 
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;