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





