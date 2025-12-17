import { useEffect, useState } from 'react';
import { booksAPI } from '../../services/apiService';
import { toast } from 'react-toastify';

const AllBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [allBooks, setAllBooks] = useState([])

  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');

  const genres = Array.from(new Set(allBooks?.map(book => book.genre)))
  genres?.sort()

  // form state (create / edit)
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    price: '',
    genre: '',
    imageUrl: ''
  });
  const [editId, setEditId] = useState(null);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await booksAPI.getAll({ page, limit, search, genre });
      setBooks(res.books);
      setTotal(res.total);
    } catch (err) {
      setError('Failed to load books', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search, genre]);

    useEffect(()=> {
    const fetchAllBooks = async () => {
      const data = await booksAPI.getAllBooks()
      setAllBooks(data)
    }
    fetchAllBooks()
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await booksAPI.update(editId, formData);
        toast.success('Updated Successfully', { autoClose: 1500 })
      } else {
        await booksAPI.create(formData);
        toast.success('Created Successfully', { autoClose: 1500 })
      }
      setFormData({ title: '', author: '', price: '', genre: '', imageUrl: '' });
      setEditId(null);
      fetchBooks();
      
    } catch {
      toast.error('Action failed', { autoClose: 3000 })
    }
  };

  // edit
  const handleEdit = (book) => {
    setEditId(book.id);
    setFormData(book);
  };

  // delete
  const handleDelete = async (id) => {
    try{
      if (!window.confirm('Delete this book?')) return;
      await booksAPI.delete(id);
      toast.success('Deleted Successfully', { autoClose: 1500 })
      fetchBooks();
    }
    catch {
      toast.error('Action failed', { autoClose: 3000 })
    }
  };

  const totalPages = Math.ceil(total / limit);

  if(error) {
    return <div className="alert alert-danger">{error.message}</div>
  }

  return (
    <section id='all-books' className="container-md mt-4">
      <h3>Admin – Book Management</h3>

      {/* Search & Filter */}
      <div className="row my-3">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search books"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-3 mb-2">
          <select
            className="form-select"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="">All Genres</option>
            {genres.map((genre)=> (
                <option value={genre} key={genre}>{genre}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Book Form */}
      <form onSubmit={handleSubmit} className="card ps-0 p-3 p-md-3 shadow mb-4">
        <h5 className='ms-2'>{editId ? 'Edit Book' : 'Add Book'}</h5>
        <div className="row g-2">
          <div className="col-md-6 col-12">
            <input className="form-control" name="title" placeholder="Title" value={formData.title} onChange={handleChange} required />
          </div>
          <div className="col-md-6 col-12">
            <input className="form-control" name="author" placeholder="Author" value={formData.author} onChange={handleChange} required />
          </div>
          <div className="col-md-6 col-12">
            <input className="form-control" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required />
          </div>
          <div className="col-md-6 col-12">
            <input className="form-control" name="genre" placeholder="Genre" value={formData.genre} onChange={handleChange} />
          </div>
          <div className="col-md-6 col-12">
            <input className="form-control" name="imageUrl" placeholder="Image URL" value={formData.imageUrl} onChange={handleChange} />
          </div>
        </div>
        <button className="btn btn-outline-dark m-3">{editId ? 'Update' : 'Create'}</button>
      </form>

      {/* Books Table */}
      <div className="h3">Books List:</div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className='table-responsive'>
          <table className="table shadow table-bordered">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Price</th>
                <th>Genre</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>₹{book.price}</td>
                  <td>{book.genre}</td>
                  <td>
                    <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(book)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(book.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="d-flex gap-2 mt-5 justify-content-center">
        <button className="btn btn-dark" disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
        <span>Page {page} / {totalPages}</span>
        <button className="btn btn-dark" disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </section>
  );
};

export default AllBooks;