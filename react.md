# E5 – React and TypeScript

## Project

- Company: Kone-Kallio Oy
- Business: Machine rental
- Customer number: 8
- Location: Kurikka, Finland

## Vanilla JavaScript vs React

The original listing page used vanilla JavaScript, fetch,
createElement and textContent to display API data.

The React version uses TypeScript, JSX, components,
typed props and state. React automatically updates
the interface when the state changes.

## Components and features

- MachineRow component with typed props.
- MachineDetails component with typed props.
- TypeScript interfaces for API data.
- Real API integration for customer 8.
- Search by machine name or type.
- Loading, error, empty and data states.
- Retry button.
- React Router with individual machine details.

## Routing

- Machine listing: /listing/
- Machine details: /listing/#/item/:id

Home, About and Contact remain plain HTML pages.

## Performance measurements

| Measurement | Result |
|---|---:|
li| Original JavaScript | 7.588 kB |sting/
| React JavaScript | 264.44 kB |
| React JavaScript (gzip) | 84.25 kB |
| CSS | 1.38 kB |
| CSS (gzip) | 0.62 kB |
| HTML | 0.51 kB |
| Production build time | 1.53 seconds |

React has a larger JavaScript bundle, but typed components
and state management make the application easier to maintain.

## Build and testing

- npm install: successful.
- Reported vulnerabilities: 0.
- ESLint: passed.
- TypeScript compilation: passed.
- Vite production build: successful.

## Publishing

The React application is built using Vite.
GitHub Actions is configured to build and publish
the website to GitHub Pages.

Online deployment and final browser testing
are pending verification.

## Website

https://basnetanup865-cmyk.github.io/web-course/

## Conclusion

React provides a component-based approach to building
the machine listing while keeping the existing HTML pages.
