
import './App.css'
import'./components/Car.css'
import React, { useState } from "react";
import CarForm from "./components/CarForm";
import CarList from "./components/CarList";
import CarFilters from "./components/CarFilters";
import { initialCars } from "./components/data";

function App() {
  const [cars, setCars] = useState(initialCars);
  const [filters, setFilters] = useState({});

  const addCar = (car) => {
    setCars([...cars, car]);
  };

  const deleteCar = (name) => {
    setCars(cars.filter((c) => c.name !== name));
  };

  const updateCar = (name, updatedCar) => {
    setCars(cars.map((c) => (c.name === name ? updatedCar : c)));
  };

  const filteredCars = cars.filter((car) => {
    return Object.entries(filters).every(([key, value]) =>
      value === "" ? true :
      key === "minPrice" ? car.price >= Number(value) :
      key === "maxPrice" ? car.price <= Number(value) :
      car[key] === value
    );
  });

  return (
    <div>
      <h1>Auto catalog</h1>
      <CarForm addCar={addCar} />
      <CarFilters filters={filters} setFilters={setFilters} />
      <CarList
        cars={filteredCars}
        deleteCar={deleteCar}
        updateCar={updateCar}
      />
    </div>
  );
}

export default App;