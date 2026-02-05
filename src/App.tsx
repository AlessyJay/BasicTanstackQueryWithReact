import { useQuery } from "@tanstack/react-query";
import Card, { type Products } from "@/components/card";
import { useState } from "react";

function App() {
  const [category, setCategory] = useState<string>("All");
  const [currency, setCurrency] = useState<string>("USD");

  const { data, isPending, error } = useQuery({
    queryKey: ["products"],
    queryFn: () =>
      fetch("https://fakestoreapi.com/products").then((res) => res.json()),
  });

  if (isPending) return "Loading...";

  if (error) return "An error has occurred: " + error.message;

  const filterButton = [
    "All",
    "men's clothing",
    "jewelery",
    "electronics",
    "women's clothing",
  ];

  const filteredProducts =
    category === "All"
      ? data
      : data.filter((item: Products) => item.category === category);

  console.log(currency);
  return (
    <div>
      <div className="p-4">
        <h1 className="text-2xl font-bold">Product fetch & filter</h1>
        <hr />
        <div className="flex justify-between">
          <p className="text-2xl">
            Current Category: {category} | Is now showing{" "}
            {filteredProducts.length} products
          </p>
          <select
            onChange={(e) => setCurrency(e.target.value)}
            className="cursor-pointer rounded-md border border-gray-300 p-2"
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="THB">THB</option>
          </select>
        </div>
      </div>

      <div className="flex gap-2">
        {filterButton.map((button, index) => (
          <button
            key={index}
            onClick={() => setCategory(button)}
            className={`cursor-pointer rounded-md px-2 py-1 text-white ${
              category === button
                ? "bg-blue-700"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {button}
          </button>
        ))}
      </div>

      <div className="m-10 flex w-fit flex-wrap gap-5">
        {filteredProducts.map((item: Products, index: number) => (
          <Card key={index} productItem={item} currency={currency} />
        ))}
      </div>
    </div>
  );
}

export default App;
