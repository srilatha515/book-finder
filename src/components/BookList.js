import BookItem from "./BookItem";
import "./BookList.css";

function BookList({ books }) {
  return (
    <div className="book-list">
      {books.map((b) => (
        <BookItem key={b.key} book={b} />
      ))}
    </div>
  );
}

export default BookList;
