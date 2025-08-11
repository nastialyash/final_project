import  { useState } from "react";

export default function CarForm({ addCar }) {
  const [car, setCar] = useState({
    name: "",
    maker: "",
    year: "",
    engine: "",
    price: "",
    color: "",
    description: ""
  });

  const handleChange = (e) => {
    setCar({ ...car, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addCar({ ...car, price: Number(car.price) });
    setCar({
      name: "",
      maker: "",
      year: "",
      engine: "",
      price: "",
      color: "",
      description: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {["name", "maker", "year", "engine", "price", "color", "description"].map((field) => (
        <input
          key={field}
          name={field}
          value={car[field]}
          placeholder={field}
          onChange={handleChange}
          required
        />
      ))}
      <button type="submit">Add avto</button>
    </form>
  );
}