import { useContext } from "react";
import { currencyFormatter } from "../util/formatting";
import Button from "./UI/Button";
import CardContext from "../store/CartContext";

export default function MealItem({ meal }) {
  const { addItem } = useContext(CardContext);
  const image = `http://localhost:3000/${meal.image}`;

  const handleAddMealToCart = () => {
    addItem(meal);
  };

  return (
    <li className="meal-item">
      <article>
        <img src={image} alt="Image of the meal" />
        <div>
          <h3>{meal.name}</h3>
          <p className="meal-item-price">
            {currencyFormatter.format(meal.price)}
          </p>
          <p className="meal-item-description">{meal.description}</p>
        </div>
        <p className="meal-item-actions">
          <Button onClick={handleAddMealToCart}>Add to Cart</Button>
        </p>
      </article>
    </li>
  );
}
