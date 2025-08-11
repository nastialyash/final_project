import  { useState } from "react";

export default function CarList({ cars, deleteCar, updateCar }) {
  const [editing, setEditing] = useState(null);
  const [updated, setUpdated] = useState({});

  const startEdit = (car) => {
    setEditing(car.name);
    setUpdated(car);
  };

  const handleChange = (e) => {
    setUpdated({ ...updated, [e.target.name]: e.target.value });
  };

  const save = () => {
    updateCar(editing, { ...updated, price: Number(updated.price) });
    setEditing(null);
  };

  return (
    <div>
      <h2>List of avto</h2>
      {cars.map((car) => (
        <div key={car.name} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          {editing === car.name ? (
            <>
              {["name", "maker", "year", "engine", "price", "color", "description"].map((field) => (
                <input
                  key={field}
                  name={field}
                  value={updated[field]}
                  onChange={handleChange}
                />
              ))}
              <button onClick={save}>Save</button>
            </>
          ) : (
            <>
              <p><strong>{car.name}</strong></p>
              <p>{car.maker}, {car.year}, {car.engine}л, {car.color}</p>
              <p>Price: ${car.price}</p>
              <p>{car.description}</p>
              <button onClick={() => deleteCar(car.name)}>Delate</button>
              <button onClick={() => startEdit(car)}>EDit</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}