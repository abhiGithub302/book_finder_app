# Book Finder App

The **Book Finder App** is a React-based application that allows users to search for books. It integrates with the [Open Library API](https://openlibrary.org/developers/api) to fetch book data, including titles, authors, publish years, and cover images.

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)

## Project Overview

This project demonstrates how to integrate an external public API into a React application.  
It allows users to:

- Search books by title
- View book details including cover, author, and publish year
- Open external links to the book’s Open Library page

The app uses debounced search to avoid excessive API calls and provides a clean, responsive UI.

## Features

### Core Features
- **Search Books:** Search by book title using Open Library API.
- **View Book Details:** Display cover image, author(s), and publish year.
- **External Links:** Open the Open Library details page in a new tab.

### Additional Features
- **Debounced Search:** Prevents unnecessary API calls while typing.
- **Responsive UI:** Works across devices (desktop & mobile).
- **Error Handling:** Displays loading states, errors, and empty results gracefully.

## Tech Stack

- **Frontend:** React, JavaScript, Tailwind CSS
- **API:** Open Library Search API  
- **Deployment:** Vercel  

## Getting Started

Follow these steps to run the project locally.

### Prerequisites
- Node.js and npm installed

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/abhiGithub302/book_finder_app
   ```
2.Navigate to the project directory:
  ```bash
  cd book_finder_app
  ```
3.Install dependencies:
  ```bash
  npm install
  ```
## Usage
### To start the development server:
  ```bash
  npm run dev
  ```
## API Documentation

This project uses the [Open Library Search API](https://openlibrary.org/developers/api).

### Endpoints

| Method | Endpoint                        | Description            |
|--------|---------------------------------|------------------------|
| GET    | `/search.json?title={bookTitle}` | Search books by title  |

### Example Request

#### Search Books
```bash
GET https://openlibrary.org/search.json?title=harry+potter
```
## Contributing

Contributions are welcome! Please fork the repository and submit a pull request for review.

## License

This project is licensed under the MIT License.
