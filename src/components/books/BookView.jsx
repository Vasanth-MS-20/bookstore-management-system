import { useEffect } from 'react';
import { useState } from 'react';
import { getById } from './booksApi';
import { useDispatch } from 'react-redux';
import { addToCart } from '../cart/cartSlice';
import { Link } from 'react-router-dom';

const BookView = ({id}) => {

  const [book, setBook] = useState(null);
  const dispatch = useDispatch()

  useEffect(()=> {
    const fetchBookById = async () => {
      const data = await getById(id);
      setBook(data);
    }
    fetchBookById();
  }, [id]);

  return (
    <>
      <div className='container-md pt-5'>
        {book && <div className='' style={{ minHeight: '80dvh'}}>
          <div className="row h-100 g-3" >
            <div className="col-md-6">
              <img src={book?.imageUrl} style={{ maxHeight: '80dvh' }} className='img-fluid w-100 rounded-5 object-fit-cover d-block h-100' alt="" />
            </div>
            <div className="col-md-6 d-flex flex-column justify-content-center align-items-center">
              <div>
                <div className="h1">{book?.title}</div>
                <div className="h3 text-muted">{book?.author}</div>
                <div className='my-3'>{book?.description}</div>
                <div className='my-3'>Genre: {book?.genre}</div>
                <div className='my-3'>Price: ${book?.price}</div>
                <div className='my-3'>Stock: {book?.stock}</div>
                <button className="btn btn-dark text-white w-100 my-2" onClick={()=> dispatch(addToCart(book))}>Add to Cart</button>
                <Link to={'/checkout'} state={{ totalPrice: book?.price, 
                  bookId: book?.id,
                  title: book?.title,
                  price: book?.price   }} className="btn btn-dark text-white w-100 my-2" >Buy Now</Link>
              </div>
            </div>
          </div>
        </div>}
      </div>
    </>
  )
}

export default BookView