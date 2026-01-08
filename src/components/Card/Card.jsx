import { ImageStatus }  from "../index";

function Card ({ title, price}) {
return (

<div className="cardContainer" >
<ImageStatus />


<p> {title}</p>
<p> {price}</p>
</div>

)
}

export default Card;


// import { ImageStatus } from "../index";

// function Card({ title, price }) {
//   return (
//     <div className="cardContainer">
//       <div className="media">
//         <ImageStatus />
//       </div>

//       <div className="cardBody">
//         <p className="cardTitle">{title}</p>
//         <p className="cardPrice">{price}</p>
//       </div>
//     </div>
//   );
// }

// export default Card;
