
import './style.css'
import {
  getBooks,
  addBook,
  deleteBook
} from './utils/bookManager.js'

document.querySelector('#app').innerHTML = `
  <div class="app-container">
    <header class="header">
      <div class="brand">
        <h1>BookNest</h1>
        <p>Library Management System</p>
      </div>

      <nav class="navigation" aria-label="Main navigation" role="tablist">
        <button class="nav-button active" id="dashboard-tab"
          role="tab" aria-selected="true"
          aria-controls="dashboard-panel" tabindex="0">
          Dashboard
        </button>

        <button class="nav-button" id="books-tab"
          role="tab" aria-selected="false"
          aria-controls="books-panel" tabindex="-1">
          Books
        </button>

        <button class="nav-button" id="members-tab"
          role="tab" aria-selected="false"
          aria-controls="members-panel" tabindex="-1">
          Members
        </button>
      </nav>
    </header>

    <main id="main-content">
      <section id="dashboard-panel" role="tabpanel"
        aria-labelledby="dashboard-tab" tabindex="0">

        <section class="welcome-section">
          <h2>Welcome to BookNest</h2>
          <p>Manage your library books and members in one place.</p>
        </section>

        <section class="stats-section" aria-label="Library statistics">
          <article class="stat-card">
            <h3>Total Books</h3>
            <p id="total-books">0</p>
          </article>

          <article class="stat-card">
            <h3>Available Books</h3>
            <p id="available-books">0</p>
          </article>

          <article class="stat-card">
            <h3>Registered Members</h3>
            <p>75</p>
          </article>
        </section>
      </section>

      <section id="books-panel" role="tabpanel"
        aria-labelledby="books-tab" tabindex="0" hidden>

        <h2>Manage Books</h2>

        <form id="book-form" class="book-form">
          <h3>Add a New Book</h3>

          <div class="form-group">
            <label for="book-title">Book Title</label>
            <input type="text" id="book-title" name="title"
              placeholder="Enter book title" required maxlength="100"
              aria-describedby="form-message" />
          </div>

          <div class="form-group">
            <label for="book-author">Author</label>
            <input type="text" id="book-author" name="author"
              placeholder="Enter author name" required maxlength="100" />
          </div>

          <div class="form-group">
            <label for="book-category">Category</label>
            <input type="text" id="book-category" name="category"
              placeholder="Enter book category" required maxlength="50" />
          </div>

          <button type="submit" class="add-button">Add Book</button>

          <p id="form-message" role="status" aria-live="polite"></p>
        </form>

        <div id="book-list" role="region" aria-label="Library book list"></div>
      </section>

      <section id="members-panel" role="tabpanel"
        aria-labelledby="members-tab" tabindex="0" hidden>

        <h2>Library Members</h2>
        <p>Registered Members: 75</p>
      </section>
    </main>
  </div>
`

const tabs = Array.from(document.querySelectorAll('[role="tab"]'))

function activateTab(selectedTab) {
  tabs.forEach(tab => {
    const isSelected = tab === selectedTab

    tab.setAttribute('aria-selected', String(isSelected))
    tab.setAttribute('tabindex', isSelected ? '0' : '-1')
    tab.classList.toggle('active', isSelected)

    const panel = document.getElementById(
      tab.getAttribute('aria-controls')
    )

    panel.hidden = !isSelected
  })

  selectedTab.focus()
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab))

  tab.addEventListener('keydown', event => {
    let nextIndex

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1
    } else {
      return
    }

    event.preventDefault()
    activateTab(tabs[nextIndex])
  })
})

function renderBooks() {
  const bookList = document.querySelector('#book-list')
  const books = getBooks()

  bookList.replaceChildren()

  document.querySelector('#total-books').textContent = books.length

  document.querySelector('#available-books').textContent =
    books.filter(book => book.available).length

  if (books.length === 0) {
    const message = document.createElement('p')
    message.textContent = 'No books available. Add your first book!'
    bookList.appendChild(message)
    return
  }

  books.forEach(book => {
    const card = document.createElement('article')
    card.className = 'book-card'

    const title = document.createElement('h3')
    title.textContent = book.title

    const author = document.createElement('p')
    author.textContent = `Author: ${book.author}`

    const category = document.createElement('p')
    category.textContent = `Category: ${book.category}`

    const status = document.createElement('p')
    status.textContent = book.available
      ? 'Available'
      : 'Currently borrowed'

    const deleteButton = document.createElement('button')
    deleteButton.type = 'button'
    deleteButton.className = 'delete-button'
    deleteButton.textContent = 'Delete'
    deleteButton.setAttribute(
      'aria-label',
      `Delete ${book.title}`
    )

    deleteButton.addEventListener('click', () => {
      deleteBook(book.id)
      renderBooks()

      document.querySelector('#form-message').textContent =
        `${book.title} deleted successfully.`
    })

    card.append(title, author, category, status, deleteButton)
    bookList.appendChild(card)
  })
}

const bookForm = document.querySelector('#book-form')

bookForm.addEventListener('submit', event => {
  event.preventDefault()

  const formData = new FormData(bookForm)

  const book = {
    title: formData.get('title'),
    author: formData.get('author'),
    category: formData.get('category')
  }

  try {
    addBook(book)
    renderBooks()
    bookForm.reset()

    document.querySelector('#form-message').textContent =
      'Book added successfully!'
  } catch (error) {
    document.querySelector('#form-message').textContent =
      error.message
  }
})

renderBooks()
