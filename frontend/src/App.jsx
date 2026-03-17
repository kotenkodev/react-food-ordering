import Header from "./components/Header";
import Meals from "./components/Meals";
import { CartConvextProvider } from "./store/CartContext";

function App() {
  return (
    <CartConvextProvider>
      <Header />
      <Meals />
    </CartConvextProvider>
  );
}

export default App;
