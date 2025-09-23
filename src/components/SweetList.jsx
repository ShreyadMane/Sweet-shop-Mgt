import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SweetItem from './Sweet';

const API = 'http://localhost:5000/api/sweets';

export default function SweetList() {
  const [sweets, setSweets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', price: '' });

  useEffect(() => {
    fetchSweets();
  }, []);

  async function fetchSweets() {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setSweets(res.data);
      setError('');
    } catch (err) {
      setError('Failed to load sweets. Is the backend running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function addSweet(e) {
    e.preventDefault();
    if (!form.name || form.price === '') return;
    try {
      const res = await axios.post(API, { name: form.name, price: Number(form.price) });
      setSweets((prev) => [...prev, res.data]);
      setForm({ name: '', price: '' });
      setError('');
    } catch (err) {
      setError('Could not add sweet.');
      console.error(err);
    }
  }

  return (
    <div>
      <form onSubmit={addSweet} className="add-form">
        <input
          placeholder="Sweet name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <button type="submit">Add Sweet</button>
      </form>

      {loading ? (
        <p>Loading sweets...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : sweets.length === 0 ? (
        <p>No sweets yet — add one!</p>
      ) : (
        <ul className="sweet-list">
          {sweets.map((s) => (
            <SweetItem key={s.id} sweet={s} />
          ))}
        </ul>
      )}
    </div>
  );
}
