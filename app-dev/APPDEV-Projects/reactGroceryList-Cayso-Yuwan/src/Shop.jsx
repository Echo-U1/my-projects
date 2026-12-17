import React, { useState } from "react";

export default function Shop(props) {
  const shopItems = props.items; // List of items passed from parent
  const [cart, setCart] = useState([]); // To store the items in the cart
  const [itemCounts, setItemCounts] = useState({}); // To track the count of each item
  const [paymentAmount, setPaymentAmount] = useState(""); // For inputting the payment amount
  const [message, setMessage] = useState(""); // To display error or success messages
  const [receipt, setReceipt] = useState(null); // To store receipt after successful transaction

  // Function to handle adding item to the cart
  const addItem = (item) => {
    const currentCount = itemCounts[item.id] || 0;

    if (currentCount === 0) {
      // If the item count is zero, we add the item to the cart with count 1
      setCart((prevCart) => [...prevCart, { ...item, count: 1 }]);
    } else {
      // If the item already exists, we just update its count in the cart
      setCart((prevCart) =>
        prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, count: cartItem.count + 1 }
            : cartItem
        )
      );
    }
  };

  // Function to handle removing item from the cart or reducing its count
  const removeItem = (item) => {
    // Remove the item from the cart entirely
    setCart((prevCart) => prevCart.filter((cartItem) => cartItem.id !== item.id));
    // Reset the count for that item to 0
    setItemCounts((prevCounts) => {
      const newCounts = { ...prevCounts };
      delete newCounts[item.id]; // Remove item count from the state
      return newCounts;
    });
  };

  // Function to handle clicking the "+" button (add item to the cart)
  const handlePlus = (item) => {
    setItemCounts((prevCounts) => {
      const newCount = (prevCounts[item.id] || 0) + 1;
      return { ...prevCounts, [item.id]: newCount };
    });
    addItem(item); // Add item to the cart
  };

  // Function to handle clicking the "-" button (remove item or decrease quantity)
  const handleMinus = (item) => {
    if (itemCounts[item.id] > 1) {
      // If count is greater than 1, just reduce the count
      setItemCounts((prevCounts) => ({
        ...prevCounts,
        [item.id]: prevCounts[item.id] - 1,
      }));
      setCart((prevCart) =>
        prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, count: cartItem.count - 1 }
            : cartItem
        )
      );
    } else if (itemCounts[item.id] === 1) {
      // If count is 1, remove the item from the cart
      removeItem(item);
    }
  };

  // Function to handle the checkout process
  const handleCheckout = () => {
    const totalPrice = calculateTotalPrice();

    if (parseFloat(paymentAmount) < totalPrice) {
      setMessage("Insufficient funds, please try again.");
      setReceipt(null); // Clear previous receipt if payment fails
    } else {
      const change = parseFloat(paymentAmount) - totalPrice;
      const receiptDetails = {
        items: cart,
        totalPrice: totalPrice,
        paymentAmount: parseFloat(paymentAmount),
        change: change,
      };

      setMessage("Payment successful! Here's your receipt:");
      setReceipt(receiptDetails);
      setCart([]); // Reset the cart after successful payment
      setItemCounts({}); // Reset item counts
    }
  };

  // Function to calculate the total price of all items in the cart
  const calculateTotalPrice = () => {
    return cart.reduce((total, product) => total + product.price * product.count, 0);
  };

  // Function to handle the input change for the payment amount
  const handlePaymentInputChange = (e) => {
    setPaymentAmount(e.target.value);
  };

  // Emoji for different fruits based on name
  const getFruitEmoji = (itemName) => {
    switch (itemName.toLowerCase()) {
      case 'grapes':
        return '🍇'; // Grapes emoji
      case 'orange':
        return '🍊'; // Orange emoji
      case 'kiwi':
        return '🥝'; // Kiwi emoji
      case 'banana':
        return '🍌'; // Banana emoji
      case 'cucumber':
        return '🥒'; // Cucumber emoji
      default:
        return '🍏'; // Default emoji if no match
    }
  };

  return (
    <div className="container">
      <h1>MY FRUTAS SHOP</h1>
      
      {/* Shop Items */}
      <div className="shop-items">
        {shopItems.map((item) => (
          <div className="shop-item" key={item.id}>
            <h4>{getFruitEmoji(item.name)} {item.name}</h4>
            <p>Price: ${item.price}</p>
            <button onClick={() => handlePlus(item)}>+</button>
            <p>{itemCounts[item.id] || 0}</p>
            <button onClick={() => handleMinus(item)}>-</button>
          </div>
        ))}
      </div>

      {/* Cart */}
      <h4>Your Cart:</h4>
      <div className="cart">
        <ul>
          {cart.map((product) => (
            <li className="cart-item" key={product.id}>
              <p>{getFruitEmoji(product.name)} {product.name} x{product.count}</p>
              <p>Total Price: ${product.price * product.count}</p>
              <button onClick={() => removeItem(product)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>

      {/* Total Price */}
      <h3>Total Price: ${calculateTotalPrice()}</h3>

      {/* Checkout */}
      <div className="checkout-section">
        <h3>Checkout</h3>
        <input
          type="number"
          placeholder="Enter your payment amount"
          value={paymentAmount}
          onChange={handlePaymentInputChange}
        />
        <button onClick={handleCheckout}>Checkout</button>

        <p className="message">{message}</p>

        {/* Receipt */}
        {receipt && (
          <div className="receipt">
            <h4>Receipt</h4>
            <ul>
              {receipt.items.map((item) => (
                <li key={item.id}>
                  {getFruitEmoji(item.name)} {item.name} x{item.count} - ${item.price * item.count}
                </li>
              ))}
            </ul>
            <p>Total Price: ${receipt.totalPrice}</p>
            <p>Amount Paid: ${receipt.paymentAmount}</p>
            <p>Change: ${receipt.change}</p>
          </div>
        )}
      </div>
    </div>
  );
}
