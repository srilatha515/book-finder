import "./BookItem.css";

function BookItem({ book }) {
  const coverId = book.cover_i;
  const coverImg = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150?text=No+Cover";

  const author = book.author_name ? book.author_name[0] : "Unknown";
  const year = book.first_publish_year || "N/A";

  return (
    <div className="book-card">
      <img src={coverImg} alt={book.title} className="book-cover" />
      <h3 className="book-title">{book.title}</h3>
      <p className="book-author">{author}</p>
      <p className="book-year">{year}</p>
    </div>
  );
}

export default BookItem;
