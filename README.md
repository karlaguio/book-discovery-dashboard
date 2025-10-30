# Web Development Project 5 - *Book Discovery Dashboard*

Submitted by: **Karla Guio Cortes**

This web app: **An elegant data dashboard that explores programming books from the Open Library API. The dashboard features a classic library aesthetic with rich brown tones, displaying comprehensive book information including covers, authors, publication years, and edition counts. Users can search through 50+ programming books by title or author, filter by publication era, and view detailed statistics about the collection. The interface dynamically updates in real-time as users interact with the search and filter controls.**

Time spent: **8** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The site has a dashboard displaying a list of data fetched using an API call**
  - The dashboard displays 50 programming books from the Open Library API
  - Each book card includes 5+ features: cover image, title, author(s), publication year, edition count, and subject tags
- [x] **`useEffect` React hook and `async`/`await` are used**
  - `useEffect` hook triggers the API call on component mount
  - `async`/`await` syntax is used in the `fetchBooks()` function for clean asynchronous data fetching
- [x] **The app dashboard includes at least three summary statistics about the data** 
  - **Total Books**: Count of all books in the collection (50)
  - **Average Editions per Book**: Mean number of editions across all books
  - **Oldest Publication Year**: The earliest publication year in the dataset
  - **Newest Publication Year**: The most recent publication year in the dataset
  - **Books with Known Authors**: Count of books with identified authors
  - **Total Author Credits**: Sum of all author attributions across books
- [x] **A search bar allows the user to search for an item in the fetched data**
  - Search bar filters by both book title and author name
  - Results update dynamically as the user types (real-time filtering)
  - Case-insensitive search functionality
- [x] **An additional filter allows the user to restrict displayed items by specified categories**
  - Year/Era dropdown filter with 6 options: All Years, Recent (Last 10 years), 2020s, 2010s, 2000s, and Classic (30+ years)
  - Filter uses publication year attribute (different from search bar's title/author filtering)
  - Results dynamically update when filter selection changes
  - Results count displays filtered vs total items

The following **optional** features are implemented:

- [x] Multiple filters can be applied simultaneously
  - Search bar and year filter work together to narrow results
- [x] Filters use different input types
  - Text input for search bar
  - Dropdown select for year/era filter
- [ ] The user can enter specific bounds for filter values

The following **additional** features are implemented:

* [x] **Elegant library-themed design** with warm brown color palette, serif fonts, and parchment-style backgrounds
* [x] **Hover effects** on book cards and statistics for enhanced interactivity
* [x] **Subject tags** displayed for each book showing related topics
* [x] **Book cover images** with fallback placeholder for missing covers
* [x] **Loading state** with elegant message while fetching data
* [x] **No results message** when search/filter combinations yield empty results
* [x] **Results counter** showing filtered count out of total books

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='https://submissions.us-east-1.linodeobjects.com/web102/j6OJKScw.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with ScreenToGif

## Notes

### Challenges Encountered:

**API Data Structure:** The Open Library API returns complex nested objects that required careful data transformation. Mapping the API response to a cleaner data structure with `map()` made it easier to work with throughout the application.

**Dynamic Filtering Logic:** Implementing simultaneous search and filter functionality required careful state management. Creating a unified `filterBooks()` function that handles both search queries and year filtering ensured consistent behavior.

## License

    Copyright 2024 Karla Guio Cortes

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
