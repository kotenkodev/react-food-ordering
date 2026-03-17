import { useContext } from "react";
import Button from "./UI/Button";
import logoImg from "/logo.jpg";
import CardContext from "../store/CartContext";
import Cart from "./Cart";
import UserProgressContext from "../store/UserProgressContext";

export default function Header() {
  const { showCart } = useContext(UserProgressContext);
  const { items } = useContext(CardContext);

  const totalCartItems = items.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const handleShowCart = () => {
    showCart();
  };

  return (
    <header id="main-header">
      <Cart />

      <div id="title">
        <img src={logoImg} alt="Restaurant's logo" />
        <h1>Dishes</h1>
      </div>
      <nav>
        <Button textOnly onClick={handleShowCart}>
          Cart {totalCartItems}
        </Button>
      </nav>
    </header>
  );
}
