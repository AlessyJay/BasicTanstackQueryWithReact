export const currencyPrice = (price: number, currency: string) => {
  switch (currency) {
    case "USD":
      return `$${price.toLocaleString()}`;
    case "EUR":
      return `€${(price * 0.85).toFixed(2).toLocaleString()}`;
    case "GBP":
      return `£${(price * 0.75).toFixed(2).toLocaleString()}`;
    case "THB":
      return `${Math.round(price * 33.0).toLocaleString()} บาท`;
    default:
      return `$${price}`;
  }
};
