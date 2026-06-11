import Address from "./Address";
import Father from "./Father";
import Info from "./Info";
import Mother from "./Mother";

const App = () => {
   let name = "Wangchuk";
   let surname = "Ronaldo";
   let products=[
    {name:"iphone", price:1000, id:1, quantity:2 , image : "Iphone.jpg"},
    {name:"samsung", price:800, id:2, quantity:1, image : "Samsung.jpg"},
    {name:"oneplus", price:600, id:3, quantity:3, image : "Oneplus.jpg"},
   ]

   

  return (
   
    //<div> is for wrapping multiple tags together, because in React you can only return one parent element. 
    <div>
      <h1 style={{backgroundColor:"red", width:"220px"}} >World cup 2026</h1>
      <p style={{color:"green"}}>name is {name}</p>
      <p style={{color:"blue"}}>surname is {surname}</p>
      <p>Full name is {name + " " + surname}</p>
      <img src="Worldcup.jpg" width="600px" height="400px"></img>


      {
        products.map((item,i) => {
          return <div style={{border:"1px solid black", margin:"10px", padding:"10px"}} >
            < img src={item.image} width="200px" height="150px"></img>
            <p>  product name is {item.name}</p>
            <p>product price is {item.price}</p>
            <p>product id is {item.id}</p>
            <p>product quantity is {item.quantity}</p>
          </div>
        })
      }
      <Address country="Nepal" city="kathmandu"></Address>
      <Father name="Arun" surname="kharel"></Father>
      <Mother name="Goma" surname="kharel"></Mother>
      <Info name="Messi" surname="Lional" age={38} ></Info>

      
      <p className="success">This is a success message.</p>
      <p className="error">This is an error message.</p>
      <p className="warning">This is a warning message.</p>


      
    </div>
  )

}

export default App;



