import { useContext } from "react";
import Modal from "./UI/Modal";
import Input from "./UI/Input";
import UserProgressContext from "../store/UserProgressContext";
import CardContext from "../store/CartContext";
import Button from "./UI/Button";
import { currencyFormatter } from "../util/formatting";

export default function Checkout() {
  const { items } = useContext(CardContext);
  const { progress, hideCheckout } = useContext(UserProgressContext);

  const totalTotal = items.reduce((total, item) => {
    return total + item.quantity * item.price;
  }, 0);

  const handleClose = () => {
    hideCheckout();
  };

  return (
    <Modal open={progress === "checkout"} onClose={handleClose}>
      <form>
        <h2>Checkout</h2>
        <p>Total Amount: {currencyFormatter.format(totalTotal)}</p>
        <Input label="Full Name" id="full-name" type="text" />
        <Input label="E-mail Address" id="email" type="email" />
        <Input label="Street" id="street" type="text" />
        <div className="control-row">
          <Input label="Postal Code" id="postal-code" type="text" />
          <Input label="City" id="city" />
        </div>

        <p className="modal-actions">
          <Button onClick={handleClose} type="button" textOnly>
            Close
          </Button>
          <Button>Submit Order</Button>
        </p>
      </form>
    </Modal>
  );
}
