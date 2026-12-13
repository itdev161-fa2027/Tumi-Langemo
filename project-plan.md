Final Project Plan

Milestone 1: Plan

Path: B (two Medium enhancements)

Enhancement: Markdown Support

What the user will see: When writing a post, the user can use Markdown such as headings, bold text, lists, and links, and sees a live preview under the text box. The post page shows the formatted post, and the post cards on the home page show a readable plain-text preview.
Back-end changes: none. Markdown is stored as plain text in the existing body field.
Front-end changes: Update PostDetail.jsx to render the body with the Markdown component. Update PostForm.jsx to show a preview of the body. Update PostCard.jsx so the 150-character preview has no Markdown symbols. Add CSS for headings, lists, links, and code blocks.
New packages: react-markdown, remark-gfm, remove-markdown (all in the client folder)
What I will test:

- Headings, bold, italic, and links display correctly on the post page
- Ordered and unordered lists display correctly
- Code blocks display in a monospace font
- The preview in the form matches the post page
- HTML typed into a post (such as a script tag) is shown as text and is not run
- Post cards show a readable preview with no Markdown symbols

Enhancement: Search

What the user will see: A search box on the home page finds posts by title or body. The results update after the user stops typing, a clear button shows every post again, and a message appears when no posts match.
Back-end changes: Update GET /api/posts to accept a search query parameter. It searches title and body with a case-insensitive $regex combined with $or, escapes special regular expression characters in the search text, and returns every post when the parameter is empty or missing.
Front-end changes: Update Home.jsx with a search input, a clear button, a debounce, and a no-results message. Show the loading message inside the post list so the search box stays on the page during a request. Update getPosts in api.js to send the search text.
New packages: none
What I will test:

- Results update after I stop typing, not on every key press
- Search matches post titles
- Search matches post bodies
- Search is case-insensitive
- Searching for * does not cause an error
- Searching for . shows only posts that contain a period
- The clear button shows every post again
- A message appears when no posts match

Task List

1. Create the final-project branch and push this plan - Week 1
2. Add the search parameter to GET /api/posts in server.js, with escaped regex - Week 2
3. Test the search route with different search text, including * and . - Week 2
4. Update getPosts in api.js to send the search text - Week 2
5. Add the search box, debounce, clear button, and no-results message to Home.jsx - Week 2
6. Install react-markdown and remark-gfm, and render the post body in PostDetail.jsx - Week 3
7. Add the Markdown preview to PostForm.jsx - Week 3
8. Install remove-markdown and update the preview in PostCard.jsx - Week 3
9. Add CSS for the Markdown elements and the search box - Week 3
10. Add the Milestone 2 section to this plan and push - Week 3
11. Run every check in What I Will Test, and fix anything that fails - Week 4
12. Test registering, logging in, and creating, editing, and deleting posts again - Week 4
13. Add the Final section to this plan, update the README, and record the video - Week 4
14. Merge final-project into main and submit - Week 4

Questions or Risks

- Home.jsx returns only the loading message while loading is true, so the search box would disappear on every request. I will move the loading message inside the post list and check that the box keeps focus while I type.
- I am not sure how to debounce the input. I will try setTimeout inside useEffect with a cleanup function, and test it by typing quickly and watching the network tab.
- Cutting a post at 150 characters could leave Markdown unfinished, such as half of a link. I will use remove-markdown on the body before cutting it, and test with posts that have long links and lists.
- The two enhancements both change files that the other one touches in the front end, but in different places (Home.jsx and api.js for search, and PostDetail.jsx, PostForm.jsx, and PostCard.jsx for Markdown). I will commit each one separately to keep the changes easy to find.

Milestone 2: Progress

Task status:

1. Create the final-project branch and push this plan - done
2. Add the search parameter to GET /api/posts in server.js, with escaped regex - done
3. Test the search route with different search text, including * and . - done
4. Update getPosts in api.js to send the search text - done
5. Add the search box, debounce, clear button, and no-results message to Home.jsx - done
6. Install react-markdown and remark-gfm, and render the post body in PostDetail.jsx - done
7. Add the Markdown preview to PostForm.jsx - done
8. Install remove-markdown and update the preview in PostCard.jsx - done
9. Add CSS for the Markdown elements and the search box - done
10. Add the Milestone 2 section to this plan and push - in progress
11. Run every check in What I Will Test, and fix anything that fails - not started
12. Test registering, logging in, and creating, editing, and deleting posts again - not started
13. Add the Final section to this plan, update the README, and record the video - not started
14. Merge final-project into main and submit - not started

What works now:

- The plan file: "Create project-plan.md"
- The search route, which searches title and body, ignores upper and lower case, and handles * and . without errors: "Add search to GET /api/posts"
- The search box on the home page with a debounce, a Clear button, and a no-results message (this commit also updated getPosts in api.js and the CSS in Home.css): "Add search box to Home page with debounce"
- Post pages show the body as formatted Markdown, and HTML typed into a post shows as text: "Render post body as Markdown in PostDetail"
- A live Markdown preview under the body box when creating or editing a post: "Add Markdown preview to PostForm"
- Post cards show a plain-text preview with no Markdown symbols: "Show plain-text preview on post cards"

Changes to the plan: None. The Markdown and Search code is in the files I planned. The form is in components/PostForm.jsx and the CSS for it went into PostForm.css, PostDetail.css, and Home.css.
Problems: The first problem was that a CSS class name, post-preview, was used by both the post card and my new form preview, so the form's dashed border would have shown on every post card. I found this when I looked at PostCard.jsx and renamed the form's class to form-preview. A second problem was that I put the preview code in the wrong part of PostForm.jsx and left a tag unclosed, which caused errors. I fixed it by moving it to the end of the Body form group. I also left out the closing }); on the search route in server.js, so the server broke until I added it back. When I first tested the search, I got a "No token" error because my API tool was still set to POST, and changing it to GET fixed it. Last, my first push was rejected because I had added project-plan.md on GitHub, so I ran git pull and then pushed again.
Remaining work: Run every check from What I Will Test and fix anything that fails, test registering, logging in, and creating, editing, and deleting posts again as a logged-in user and as a visitor, add the Final section, update the README, record the video, and merge final-project into main.

Final: Test Results

Markdown Support:

- Headings, bold, italic, and links display correctly - pass
- Ordered and unordered lists display correctly - pass
- Code blocks display in a monospace font - pass
- The preview in the form matches the post page - pass
- HTML typed into a post is shown as text and is not run - pass
- Post cards show a readable preview with no Markdown symbols - pass

Search:

- Results update after I stop typing, not on every key press - pass
- Search matches post titles - pass
- Search matches post bodies - pass
- Search is case-insensitive - pass
- Searching for * does not cause an error - pass
- Searching for . shows only posts that contain a period - pass
- The clear button shows every post again - pass
- A message appears when no posts match - pass

Existing features, tested as a visitor and as a logged-in user:

- A visitor can view the home page and post pages, and does not see Edit, Delete, or Create New Post - pass
- Registering a new account and logging in work, and a wrong password is rejected - pass
- Creating, editing, and deleting my own post work - pass
- Edit and Delete are not shown on other users' posts - pass

Known issues: none. During testing I found a bug where the plainBody line in PostCard.jsx was inside the formatDate function, which crashed the home page. I fixed it and ran the checks again.

AI Usage

Tools: Claude
What I used them for: Drafted the Milestone 1 plan and suggested which two Medium enhancements to combine. Wrote the first version of the search route, the search box and debounce in Home.jsx, and the Markdown changes to PostDetail.jsx, PostForm.jsx, and PostCard.jsx. Helped me find a missing bracket in server.js, a misplaced block in PostForm.jsx, a CSS class name clash, the plainBody bug in PostCard.jsx, and git push errors. Walked me through the final testing checklist.
How I checked the result: I tested the search route with different URLs, then tested the search box, the Markdown rendering, the preview, and the post cards in the browser. I fixed the problems that came up, and I read each change before committing it so that I can explain it. At the end I ran every check from my plan and retested registering, logging in, and creating, editing, and deleting posts as a visitor and as a logged-in user.
