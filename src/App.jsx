import { useState } from 'react';
import BookList from './components/BookList.jsx';
import BookCard from './components/BookCard.jsx';

const API_URL = 'https://potterapi-fedeperin.vercel.app/pt/books';

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  // RF02: busca os livros na PotterAPI ao clicar no botão
  async function fetchBooks() {
    setLoading(true);
    setError(null);
    setSelected(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      setBooks(data);
    } catch (err) {
      setError('Não foi possível buscar os livros.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <h1>Catálogo de Livros Harry Potter</h1>

      <button className="btn" onClick={fetchBooks} disabled={loading}>
        Buscar Livros
      </button>

      {loading && <p className="msg">Buscando livros...</p>}

      {error && (
        <div className="msg error" role="alert">
          <p>{error}</p>
          <button className="btn" onClick={fetchBooks}>Tentar novamente</button>
        </div>
      )}

      {!loading && !error && selected && (
        <BookCard book={selected} onClose={() => setSelected(null)} />
      )}

      {!loading && !error && !selected && books.length > 0 && (
        <BookList books={books} onSelect={setSelected} />
      )}
    </main>
  );
}
