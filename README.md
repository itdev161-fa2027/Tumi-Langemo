# Tumi-Langemo

Hello its me Tumi

## Final Project Enhancement

### Enhancements Implemented

- Markdown Support
- Search

### Video Demonstration

https://www.youtube.com/watch?v=k7Il8xc_Bto

### Features Added

- Posts can be written with Markdown, such as headings, bold and italic text, lists, links, and code blocks, and the post page shows them formatted
- A live preview appears under the body box when creating or editing a post
- Post cards on the home page show a plain-text preview with no Markdown symbols
- A search box on the home page finds posts by title or body, with results that update after the user stops typing
- A Clear button shows every post again, and a message appears when no posts match

### Technical Implementation

- client/src/pages/PostDetail.jsx renders the post body as Markdown, and client/src/components/PostForm.jsx shows the live preview
- client/src/components/PostCard.jsx removes the Markdown symbols before cutting the preview at 150 characters
- server.js adds a search query parameter to GET /api/posts that searches the title and body with a case-insensitive regex combined with or, and escapes special characters so searches like * and . work as plain text
- client/src/pages/Home.jsx has the search box, a 400 ms debounce, the Clear button, and the no-results message, and getPosts in client/src/services/api.js sends the search text
- Libraries used: react-markdown, remark-gfm, and remove-markdown
- Main challenges: keeping the search box on the page while posts load, so the loading message now shows below the box instead of replacing the whole page; and escaping special characters in the search text so they are not treated as regular expression symbols

### New Dependencies

- react-markdown - renders Markdown text as formatted HTML in the post page and the form preview (it does not run HTML typed by users)
- remark-gfm - adds GitHub-style Markdown, such as tables, to react-markdown
- remove-markdown - strips Markdown symbols so post card previews are plain text

### Setup Instructions

1. Install the back-end dependencies in the project root: `npm install`
2. Install the front-end dependencies: `cd client`, then `npm install`
3. Create a `.env` file in the project root with `MONGO_URI` and `JWT_SECRET` (the enhancements add no new variables)
4. Start the back end in the project root: `npm run server`
5. Start the front end in a second terminal: `cd client`, then `npm run dev`
