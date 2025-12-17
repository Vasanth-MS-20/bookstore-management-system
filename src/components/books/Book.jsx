import { useEffect, useState } from "react";
import { getAll } from "./booksApi";
import { useDebounce } from "../../hooks/useDebounce";
import { Link } from "react-router-dom";
import { booksAPI } from "../../services/apiService";

export default function Book() {
  const [books, setBooks] = useState([]);
  const [total, setTotal] = useState(0);
  const [allBooks, setAllBooks] = useState([])

  const [page, setPage] = useState(()=> {
    return localStorage.getItem('bookPageNo') 
    ? Number(localStorage.getItem('bookPageNo')) 
    : 1
  });
  const limit = 5;

  const [search, setSearch] = useState("");
  const debouncedValue = useDebounce(search, 500);
  const [genre, setGenre] = useState("");

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false)

  const totalPages = Math.ceil(total / limit);

  const genres = Array.from(new Set(allBooks?.map(book => book.genre)))
  genres?.sort()

  useEffect(() => {
      const fetchBooks = async () => {
            try{
              setLoading(true);
              const data = await getAll({ page, limit, search: debouncedValue, genre });
              setBooks(data.books);
              setTotal(data.total);
              setLoading(false);
              localStorage.setItem('bookPageNo', page)
            }
            catch(e){
              setLoading(false)
              setErr(e.message)
            }
        };
    fetchBooks();

  }, [page, debouncedValue, genre]);

  useEffect(()=> {
    const fetchAllBooks = async () => {
      const data = await booksAPI.getAllBooks()
      setAllBooks(data)
    }
    fetchAllBooks()
  }, [])

  // console.log(genres);

  if(err){
    return <div className="alert alert-danger">Failed to fetch</div>
  }

  return (
    <section className="container my-4" id="book">
      <h3 className="mb-3">Books List</h3>

      {/* Filters */}
      <div className="row mb-4">

        {/* Search */}
        <div className="col-md-4 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Genre Filter */}
        <div className="col-md-3 mb-2">
          <select
            className="form-select"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="">All Genres</option>

            {genres.map((genre)=> (
              // <React.Fragment key={index}>
                <option value={genre} key={genre}>{genre}</option>
              // </React.Fragment>
            ))}


          </select>
        </div>
      </div>

      {/* Loading */}
      {loading && <p>Loading books...</p>}

      {/* No Books */}
      {!loading && books.length === 0 && (
        <p className="text-muted">No books found.</p>
      )}

      {/* Books List */}
      <div className="row">
        {books.map((book) => (
          <div key={book.id} className="col-md-4 mb-3">
            <Link to={`/book/${book.id}`} className="text-decoration-none">
                <div className="card h-100 shadow">
                <img
                    src={book.imageUrl}
                    className="card-img-top"
                    alt={book.title}
                    style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                    <h5 className="card-title">{book.title}</h5>
                    <p className="text-muted">{book.author}</p>
                    <p className="mb-1">
                    <strong>Genre:</strong> {book.genre}
                    </p>
                    <p className="mb-1">
                    <strong>Price:</strong> ${book.price}
                    </p>
                    <p className="mb-1">
                    <strong>Stock:</strong> {book.stock}
                    </p>
                </div>
                </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-center mt-4">
        <nav>
          <ul className="pagination">
            <li className=''>
              <button className="page-link bg-dark text-white" disabled={page === 1} onClick={() => setPage(page - 1)}>
                Prev
              </button>
            </li>

            {[...Array(totalPages)].map((_, i) => (
              <li
                key={i}
                className={`page-item ${page === i + 1 ? "active border-0" : "border-0"}`}
              >
                <button className={`page-link ${page === i + 1 ? "bg-dark text-white border-0" : "text-black border-0"}`} onClick={() => setPage(i + 1)}>
                  {i + 1}
                </button>
              </li>
            ))}

            <li
              className=''
            >
              <button className="page-link bg-dark text-white" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
                Next
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
