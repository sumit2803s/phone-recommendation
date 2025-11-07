import React, { useState } from "react";

const App = () => {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Example product list
  const allProducts = [
    { id: 1, title: "iPhone 13", price: 799 },
    { id: 2, title: "Samsung Galaxy S21", price: 699 },
    { id: 3, title: "Google Pixel 7", price: 599 },
    { id: 4, title: "MacBook Air M2", price: 999 },
    { id: 5, title: "Dell Inspiron Laptop", price: 550 },
    { id: 6, title: "Sony WH-1000XM5 Headphones", price: 349 },
    { id: 7, title: "OnePlus 10 Pro", price: 450 },
    { id: 8, title: "Redmi Note 12", price: 250 },
    { id: 9, title: "Asus ZenBook", price: 780 },
    { id: 10, title: "iPad Air", price: 600 },
  ];

  const handleRecommend = async () => {
    if (!query.trim()) return alert("Please enter what you're looking for!");
    setLoading(true);

    try {
      // 🔗 Free fake AI API (no key needed)
      const response = await fetch(
          `https://api.monkedev.com/fun/chat?msg=Recommend 3 products for: ${query}`,
      );
      const data = await response.json();

      const aiReply = data.response?.toLowerCase() || "";

      // Match AI reply text to local product names
      const recommended = allProducts.filter((p) =>
          aiReply.includes(p.title.toLowerCase().split(" ")[0])
      );

      setProducts(recommended.length ? recommended : allProducts.slice(0, 3));
    } catch (err) {
      console.error("Error fetching AI response:", err);
      alert("AI service unavailable, showing default results.");
      setProducts(allProducts.slice(0, 3));
    } finally {
      setLoading(false);
    }
  };

  return (
      <div style={{ fontFamily: "Arial", textAlign: "center", marginTop: "40px" }}>
        <h1>🧠 AI Product Recommendation (Free Demo)</h1>
        <p>Try: "phone under 500" or "best laptop for work"</p>

        <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter your preference..."
            style={{ padding: "10px", width: "300px" }}
        />
        <button
            onClick={handleRecommend}
            style={{ marginLeft: "10px", padding: "10px 20px" }}
        >
          Recommend
        </button>

        {loading ? (
            <p>⏳ Asking AI...</p>
        ) : (
            <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
              {products.map((p) => (
                  <li key={p.id} style={{ marginBottom: "10px" }}>
                    <strong>{p.title}</strong> — 💰 ${p.price}
                  </li>
              ))}
            </ul>
        )}
      </div>
  );
};

export default App;
