import { currencyPrice } from "@/services/currency";

export type Products = {
  category: string;
  description: string;
  id: number;
  image: string;
  price: number;
  rating: {
    count: number;
    rate: number;
  };
  title: string;
};

const Card = ({
  productItem,
  currency,
}: {
  productItem: Products;
  currency: string;
}) => {
  return (
    <div className="mb-4 w-72 rounded border-none bg-gray-100 p-4 shadow-md">
      <img
        src={productItem.image}
        alt={productItem.title}
        className="h-48 w-full object-contain"
      />
      <h2 className="text-xl font-bold">{productItem.title}</h2>
      <p className="text-gray-600">{productItem.description}</p>
      <p className="mt-auto text-lg font-semibold">
        Price: {currencyPrice(productItem.price, currency)}
      </p>
    </div>
  );
};

export default Card;
