import { useEffect, useState } from "react";
import React from "react";

const emptyForm = {
  title: "",
  price: "",
  discount_price: "",
  category: "S",
  label: "P",
  slug: "",
  description: "",
};

function ItemForm({ onSubmit, editingItem }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingItem) setForm(editingItem);
  }, [editingItem]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    editingItem ? onSubmit(editingItem.id, form) : onSubmit(form);
    setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />
      <input name="discount_price" placeholder="Discount Price" value={form.discount_price} onChange={handleChange} />
      <input name="slug" placeholder="Slug" value={form.slug} onChange={handleChange} />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />

      <select name="category" value={form.category} onChange={handleChange}>
        <option value="S">Shirt</option>
        <option value="SW">Sport Wear</option>
        <option value="OW">Outwear</option>
      </select>

      <select name="label" value={form.label} onChange={handleChange}>
        <option value="P">Primary</option>
        <option value="S">Secondary</option>
        <option value="D">Danger</option>
      </select>

      <button type="submit">
        {editingItem ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default ItemForm;