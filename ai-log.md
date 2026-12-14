
# AI log

Anup Basnet · SEAMK Client side programming

Every time I use an AI tool in this course, I note it here.

## E1

| Date | Tool | What I asked | What I used | What I changed or checked myself |
|---|---|---|---|---|
| 9.11.2026 | Claude | A starter for E1: four HTML pages with the same header, nav and footer, plus plan.md and ai-log.md templates | Page skeletons, plan.md structure | Earlier checks not documented |
| 9.11.2026 | Claude | Fill the starter in for my customer Kone-Kallio Oy from the brief | Page content, machine table, logo and plan.md draft | Earlier checks not documented |
| 10.12.2026 | ChatGPT | Improve the four HTML pages and remove Lorem ipsum | Updated Home, About, Machines and Contact pages | Replaced the code in VS Code and checked the pages in the browser |

## E2

| Date | Tool | What I asked | What I used | What I changed or checked myself |
|---|---|---|---|---|
| 10.12.2026 | ChatGPT | Create CSS using the client's Harbour colours | Shared stylesheet, navigation, sections, tables, form styling and responsive layout | Created style.css and checked the visual appearance in the browser |

## E3

| Date | Tool | What I asked | What I used | What I changed or checked myself |
|---|---|---|---|---|
| 10.12.2026 | ChatGPT | Add a machine search feature | JavaScript search and result counter | Tested the search using excavator |
| 10.12.2026 | ChatGPT | Create a demo booking form | HTML form, CSS styling and JavaScript submit handler | Filled in test information and checked the confirmation message |

## Git and deployment

| Date | Tool | What I asked | What I used | What I changed or checked myself |
|---|---|---|---|---|
| 10.12.2026 | ChatGPT | Help with Git commands and GitHub Pages | Git add, commit and push instructions | Ran the commands myself and checked the updated online home page |
## E4 – API integration (10.12.2026)

- AI tool: ChatGPT
- Purpose: Integrate the course API for customer 8, Kone-Kallio Oy.
- AI assistance: Fetch requests, machine table, search,
  customer details, loading states and error handling.
- AI also helped correct JavaScript syntax errors.
- Testing: Verified 12 machines, search filtering,
  empty search results, contact details and offline errors.
- Verified recovery after refreshing the page.
- Pushed the changes to GitHub and checked the online listing.
- Loading, retry and pagination tests still need verification.## E5 – React and TypeScript (13.12.2026)

- AI tool: ChatGPT
- Purpose: Rebuild the machine listing using React and TypeScript.
- AI assistance: Components, typed props, API integration,
  search, routing, CSS and GitHub Actions configuration.
- Existing HTML pages were retained.
- npm install reported zero vulnerabilities.
- ESLint and TypeScript compilation passed.
- Production build completed successfully.
- Original JavaScript size: 7.588 kB.
- React JavaScript size: 264.44 kB.
- React gzip size: 84.25 kB.
- Build time: 1.53 seconds.
- Online deployment and browser testing are pending.
## E7 – Campaign feature (14.12.2026)

- AI tool: ChatGPT
- Purpose: Implement the campaign feature for Kone-Kallio Oy.
- AI assistance: HTML, CSS, API integration and JavaScript.
- Implemented campaign code reveal using a button.
- Used localStorage to remember revealed campaign codes.
- Used textContent for safe API data rendering.
- Added error handling for API failures.
- Campaign testing is pending.
- Implementation completed outside the original live session.
## E8 – Client change request (14.12.2026)

- AI tool: ChatGPT
- Client: Kone-Kallio Oy, customer 8.
- Requirement: Customers want to sort by price and weight.
- Added ascending and descending price sorting.
- Added ascending and descending weight sorting.
- Preserved existing search and TanStack Query functionality.
- Added responsive styling for search and sorting controls.