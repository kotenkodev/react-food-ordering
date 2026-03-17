import { useContext } from "react";
import CardContext from "../store/CartContext";
import Modal from "./UI/Modal";
import { currencyFormatter } from "../util/formatting";
import Button from "./UI/Button";
import UserProgressContext from "../store/UserProgressContext";

export default function Cart() {
  const { progress } = useContext(UserProgressContext);
  const { items } = useContext(CardContext);

  const totalTotal = items.reduce((total, item) => {
    return total + item.quantity * item.price;
  }, 0);

  return (
    <Modal className="cart" open={progress === "cart"}>
      <h2>Your Cart</h2>
      <ul>
        {items.map((item) => {
          return <li key={item.id}>{item.name}</li>;
        })}
      </ul>
      <p className="cart-total">{currencyFormatter.format(totalTotal)}</p>
      <p className="modal-actions">
        <Button>Close</Button>
        <Button>Go to Checkout</Button>
      </p>
    </Modal>
  );
}
