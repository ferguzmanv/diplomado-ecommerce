import { ImageStatus } from "../index";

function Card({ title, price, category, image  }) {
  return (
    <div className="cardContainer">
      <div className="media">
        <ImageStatus category={category} image={image} />
      </div>

      <div className="cardBody">
        {/* <p className="cardCategory">{category}</p> */}
        <p className="cardTitle">{title}</p>
        <p className="cardPrice">{price}</p>
      </div>
    </div>
  );
}

export default Card;
