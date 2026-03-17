import { currencyFormatter } from "../../util/formatting";
import Button from "./Button";

export default function CartItem({
  name,
  quantity,
  price,
  onIncrease,
  onDecrease,
}) {
  return (
    <li className="cart-item">
      <p>
        {name} - {quantity} x {currencyFormatter.format(price)}
      </p>
      <p className="cart-item-actions">
        <Button textOnly onClick={onDecrease}>
          -
        </Button>
        <span>{quantity}</span>
        <Button textOnly onClick={onIncrease}>
          +
        </Button>
      </p>
    </li>
  );
}
