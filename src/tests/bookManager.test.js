
/** @vitest-environment jsdom */

import { describe, it, expect, beforeEach, vi } from 'vitest'

let bookManager

beforeEach(async () => {
  localStorage.clear()
  vi.resetModules()

  bookManager = await import('../utils/bookManager.js')
})

describe('Library Book Manager', () => {
  it('should display the initial books', () => {
    const books = bookManager.getBooks()

    expect(books.length).toBe(3)
    expect(books[0].title).toBe('The Alchemist')
  })

  it('should add a new book', () => {
    bookManager.addBook({
      title: 'Java Programming',
      author: 'James Gosling',
      category: 'Programming'
    })

    expect(bookManager.getBooks().length).toBe(4)
  })

  it('should reject an empty book title', () => {
    expect(() => {
      bookManager.addBook({
        title: '',
        author: 'John',
        category: 'Fiction'
      })
    }).toThrow('All book fields are required.')
  })

  it('should reject missing book information', () => {
    expect(() => {
      bookManager.addBook(null)
    }).toThrow('Invalid book information.')
  })

  it('should reject fields exceeding maximum length', () => {
    expect(() => {
      bookManager.addBook({
        title: 'A'.repeat(101),
        author: 'John',
        category: 'Fiction'
      })
    }).toThrow('One or more fields exceed the maximum length.')
  })

  it('should delete a book', () => {
    const result = bookManager.deleteBook(1)

    expect(result).toBe(true)
    expect(bookManager.getBooks().length).toBe(2)
  })

  it('should return false when deleting a nonexistent book', () => {
    expect(bookManager.deleteBook(999)).toBe(false)
  })

  it('should save books in localStorage', () => {
    bookManager.addBook({
      title: 'Web Development',
      author: 'John Doe',
      category: 'Technology'
    })

    const storedBooks = JSON.parse(
      localStorage.getItem('booknest_books')
    )

    expect(storedBooks.length).toBe(4)
  })

  it('should preserve books after reloading the module', async () => {
    bookManager.addBook({
      title: 'Python Basics',
      author: 'Mark',
      category: 'Programming'
    })

    vi.resetModules()
    bookManager = await import('../utils/bookManager.js')

    expect(bookManager.getBooks().length).toBe(4)
    expect(bookManager.getBooks()[3].title).toBe('Python Basics')
  })
})
