export default function plant ({plant}){
    const {name, image,price, description, id} = plant
    return (
       <>
       <div className="card">
           <img
        src={image}
        alt={name}
        className="plant-image"
      />
      <h2>{name}</h2>
      <p>{description}</p>
      <p>Price: {price}৳</p>
       </div>
       </>
    )
}