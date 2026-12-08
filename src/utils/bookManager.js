
const STORAGE_KEY = 'booknest_books'

const initialBooks = [
  {
    id: 1,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Fiction',
    available: true
  },
  {
    id: 2,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self Help',
    available: true
  },
  {
    id: 3,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Programming',
    available: false
  }
]

function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books))
}

function loadBooks() {
  try {
    const storedBooks = localStorage.getItem(STORAGE_KEY)

    if (storedBooks === null) {
      saveBooks(initialBooks)
      return [...initialBooks]
    }

    const parsedBooks = JSON.parse(storedBooks)

    if (!Array.isArray(parsedBooks)) {
      throw new Error('Invalid book storage data.')
    }

    return parsedBooks
  } catch {
    return [...initialBooks]
  }
}

let books = loadBooks()

export function getBooks() {
  return [...books]
}

export function addBook(book) {
  if (!book || typeof book !== 'object') {
    throw new Error('Invalid book information.')
  }

  const title = typeof book.title === 'string'
    ? book.title.trim()
    : ''

  const author = typeof book.author === 'string'
    ? book.author.trim()
    : ''

  const category = typeof book.category === 'string'
    ? book.category.trim()
    : ''

  if (!title || !author || !category) {
    throw new Error('All book fields are required.')
  }

  if (title.length > 100 || author.length > 100 || category.length > 50) {
    throw new Error('One or more fields exceed the maximum length.')
  }

  const newBook = {
    id: books.length
      ? Math.max(...books.map(book => book.id)) + 1
      : 1,
    title,
    author,
    category,
    available: true
  }

  const updatedBooks = [...books, newBook]

  saveBooks(updatedBooks)
  books = updatedBooks

  return newBook
}

export function deleteBook(id) {
  const updatedBooks = books.filter(book => book.id !== id)

  if (updatedBooks.length === books.length) {
    return false
  }

  saveBooks(updatedBooks)
  books = updatedBooks

  return true
}
