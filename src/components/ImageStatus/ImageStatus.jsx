// import "./ImageStatus.css"
// import hosp from "../../assets/Images/hospedaje.jpg"


// function ImageStatus (props) {
// return (
    

//     <div>

//         <div className="tip">
//             <p>Categoria</p>
//         </div>


//         <img className="image-div" src={hosp}>
       
//         </img>
//     </div>
// )


// }

// export default ImageStatus;




import "./ImageStatus.css";

function ImageStatus({ category = "Categoria", image }) {
  return (
    <div className="imageWrap">
      <div className="tip">
        <p>{category}</p>
      </div>

      <img className="image-div" src={image} alt={category} />
    </div>
  );
}

export default ImageStatus;










// import "./ImageStatus.css";
// import hosp from "../../assets/Images/hospedaje.jpg";

// function ImageStatus({ category = "Categoria" }) {
//   return (
//     <div className="imageWrap">
//       <div className="tip">
//         <p>{category}</p>
//       </div>

//       <img className="image-div" src={hosp} alt={category} />
//     </div>
//   );
// }

// export default ImageStatus;
