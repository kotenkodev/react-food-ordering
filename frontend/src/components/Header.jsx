import { useContext } from "react";
import Button from "./UI/Button";
import logoImg from "/logo.jpg";
import CardContext from "../store/CartContext";

export default function Header() {
  const { items } = useContext(CardContext);

  const totalCartItems = items.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  return (
    <header id="main-header">
      <div id="title">
        <img src={logoImg} alt="Restaurant's logo" />
        <h1>Dishes</h1>
      </div>
      <nav>
        <Button textOnly>Cart {totalCartItems}</Button>
      </nav>
    </header>
  );
}
