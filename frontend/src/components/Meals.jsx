import { useEffect, useState } from "react";

export default function Meals() {
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const response = await fetch("http://localhost:3000/meals");
        const data = await response.json();
        setMeals(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchMeals();
  }, []);

  return (
    <ul id="meals">
      {meals.map((meals) => {
        return (
          <li className="meal-item">
            <article>
              <img
                src={`http://localhost:3000/${meals.image}`}
                alt="Image of the meal"
              />
              <h3>{meals.name}</h3>
              <div className="meal-item-price">{meals.price}</div>
              <div className="meal-item-description">{meals.description}</div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
