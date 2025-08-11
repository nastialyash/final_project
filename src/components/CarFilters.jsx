
export default function CarFilters({ filters, setFilters }) {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h3>Filter:</h3>
      <input name="maker" placeholder="Maker" onChange={handleChange} />
      <input name="year" placeholder="Year" onChange={handleChange} />
      <input name="color" placeholder="Color" onChange={handleChange} />
      <input name="engine" placeholder="Engine" onChange={handleChange} />
      <input name="minPrice" placeholder="Min price" onChange={handleChange} />
      <input name="maxPrice" placeholder="Max price" onChange={handleChange} />
    </div>
  );
}