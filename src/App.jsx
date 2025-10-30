import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState('all');
  const [stats, setStats] = useState({
    totalBooks: 0,
    avgEditions: 0,
    oldestYear: 0,
    newestYear: 0,
    booksWithAuthors: 0,
    totalAuthors: 0
  });

  // Fetch books from Open Library API
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        'https://openlibrary.org/subjects/programming.json?limit=50'
      );
      const data = await response.json();

      const booksData = data.works.map(book => ({
        key: book.key,
        title: book.title,
        authors: book.authors?.map(a => a.name) || ['Unknown Author'],
        firstPublishYear: book.first_publish_year || 'N/A',
        coverImage: book.cover_id
          ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`
          : 'https://via.placeholder.com/150x200?text=No+Cover',
        subjects: book.subject?.slice(0, 3) || [],
        editionCount: book.edition_count || 0
      }));

      setBooks(booksData);
      setFilteredBooks(booksData);
      calculateStats(booksData);
      console.log('Fetched books:', booksData);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (booksData) => {
    const validYears = booksData
      .map(b => b.firstPublishYear)
      .filter(year => year !== 'N/A' && year > 0);

    const booksWithAuthors = booksData.filter(
      b => b.authors && b.authors.length > 0 && b.authors[0] !== 'Unknown Author'
    ).length;

    const totalAuthors = booksData.reduce(
      (sum, book) => sum + (book.authors?.length || 0), 0
    );

    const avgEditions = booksData.reduce(
      (sum, book) => sum + book.editionCount, 0
    ) / booksData.length;

    setStats({
      totalBooks: booksData.length,
      avgEditions: Math.round(avgEditions),
      oldestYear: validYears.length > 0 ? Math.min(...validYears) : 0,
      newestYear: validYears.length > 0 ? Math.max(...validYears) : 0,
      booksWithAuthors,
      totalAuthors
    });
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    filterBooks(query, yearFilter);
  };

  const handleYearFilter = (filter) => {
    setYearFilter(filter);
    filterBooks(searchQuery, filter);
  };

  const filterBooks = (search, year) => {
    let filtered = [...books];

    if (search) {
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.authors.some(author =>
          author.toLowerCase().includes(search.toLowerCase())
        )
      );
    }

    if (year !== 'all') {
      const currentYear = new Date().getFullYear();
      filtered = filtered.filter(book => {
        if (book.firstPublishYear === 'N/A') return false;

        switch (year) {
          case 'recent':
            return book.firstPublishYear >= currentYear - 10;
          case 'classic':
            return book.firstPublishYear < currentYear - 30;
          case '2000s':
            return book.firstPublishYear >= 2000 && book.firstPublishYear < 2010;
          case '2010s':
            return book.firstPublishYear >= 2010 && book.firstPublishYear < 2020;
          case '2020s':
            return book.firstPublishYear >= 2020;
          default:
            return true;
        }
      });
    }

    setFilteredBooks(filtered);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="App">
      <header className="dashboard-header">
        <h1>Open Library Book Dashboard</h1>
        <p>Explore programming books from the Open Library collection</p>
      </header>

      {loading ? (
        <div className="loading">Loading books...</div>
      ) : (
        <>
          <section className="stats-section">
            <h2>Summary Statistics</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>{stats.totalBooks}</h3>
                <p>Total Books</p>
              </div>
              <div className="stat-card">
                <h3>{stats.avgEditions}</h3>
                <p>Avg Editions per Book</p>
              </div>
              <div className="stat-card">
                <h3>{stats.oldestYear}</h3>
                <p>Oldest Publication Year</p>
              </div>
              <div className="stat-card">
                <h3>{stats.newestYear}</h3>
                <p>Newest Publication Year</p>
              </div>
              <div className="stat-card">
                <h3>{stats.booksWithAuthors}</h3>
                <p>Books with Known Authors</p>
              </div>
              <div className="stat-card">
                <h3>{stats.totalAuthors}</h3>
                <p>Total Author Credits</p>
              </div>
            </div>
          </section>

          <section className="controls-section">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-container">
              <label htmlFor="year-filter">Filter by Era:</label>
              <select
                id="year-filter"
                value={yearFilter}
                onChange={(e) => handleYearFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Years</option>
                <option value="recent">Recent (Last 10 years)</option>
                <option value="2020s">2020s</option>
                <option value="2010s">2010s</option>
                <option value="2000s">2000s</option>
                <option value="classic">Classic (30+ years)</option>
              </select>
            </div>

            <div className="results-count">
              Showing {filteredBooks.length} of {books.length} books
            </div>
          </section>

          <section className="books-section">
            <h2>Book Collection</h2>
            {filteredBooks.length === 0 ? (
              <div className="no-results">
                No books match your search criteria. Try adjusting your filters.
              </div>
            ) : (
              <div className="books-list">
                {filteredBooks.map((book) => (
                  <div key={book.key} className="book-card">
                    <div className="book-cover">
                      <img src={book.coverImage} alt={book.title} />
                    </div>
                    <div className="book-info">
                      <h3 className="book-title">{book.title}</h3>
                      <p className="book-authors">
                        <strong>Author(s):</strong> {book.authors.join(', ')}
                      </p>
                      <p className="book-year">
                        <strong>First Published:</strong> {book.firstPublishYear}
                      </p>
                      <p className="book-editions">
                        <strong>Editions:</strong> {book.editionCount}
                      </p>
                      {book.subjects.length > 0 && (
                        <div className="book-subjects">
                          <strong>Subjects:</strong>
                          <div className="subject-tags">
                            {book.subjects.map((subject, idx) => (
                              <span key={idx} className="subject-tag">
                                {subject}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default App;