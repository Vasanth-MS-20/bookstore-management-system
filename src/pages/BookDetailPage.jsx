import React from 'react'
import { useParams } from 'react-router-dom';
import BooksView from '../components/books/BookView';

const BookDetailPage = () => {

  const { id } = useParams();

  return (
    <>
      <BooksView id={id} />
    </>
  )
}

export default BookDetailPage