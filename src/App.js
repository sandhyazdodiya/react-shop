import { useEffect, useState } from "react";
import ItemForm from "./ItemForm";
import ItemList from "./ItemList";
import React from "react";

const API_URL = "http://localhost:8003/my_app/items";

function App() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  // READ
  const fetchItems = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setItems(data);
  };

  // CREATE
  const addItem = async (item) => {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    fetchItems();
  };

  // UPDATE (PATCH)
  const updateItem = async (id, item) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    setEditingItem(null);
    fetchItems();
  };

  // DELETE
  const deleteItem = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchItems();
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Item CRUD</h2>

      <ItemForm
        onSubmit={editingItem ? updateItem : addItem}
        editingItem={editingItem}
      />

      <ItemList
        items={items}
        onEdit={setEditingItem}
        onDelete={deleteItem}
      />
    </div>
  );
}

export default App;