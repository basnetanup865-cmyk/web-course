# Project handover – Kone-Kallio Oy

**Customer:** 08  
**Project:** Machine rental website  
**Date:** 16 December 2026

## 1. Changes from the original plan

The original plan was to create a machine rental website for contractors and homeowners in Kurikka.

The website now includes a homepage, company information, machine listing and contact page. The static machine listing was replaced with live API data and rebuilt using React and TypeScript. TanStack Query was introduced to improve data caching, loading states and retry handling.

The client's Week 5 change request was implemented by adding price and weight sorting. A campaign feature was also added, allowing customers to reveal a discount code that remains visible after refreshing the page.

Relevant commits:

- [React implementation](https://github.com/basnetanup865-cmyk/web-course/commit/dd3a90e)
- [TanStack Query implementation](https://github.com/basnetanup865-cmyk/web-course/commit/1fd1f28)
- [Campaign feature](https://github.com/basnetanup865-cmyk/web-course/commit/d6c4d1d)
- [Client change request](https://github.com/basnetanup865-cmyk/web-course/commit/4506753)

## 2. Usability and feedback

Three assigned peer websites were reviewed. These reviews highlighted the importance of clear navigation, visible contact information, understandable prices and accessible forms. Reports are available in the `peer/` directory.

Following the teacher's E6 feedback, I made the following improvements:

- Standardised navigation, headers and footers.
- Introduced CSS custom properties and automatic dark mode.
- Added accessible form validation with individual error messages and focus management.
- Added a keyboard-accessible delivery information popover.
- Saved search, sorting and delivery preferences using localStorage.
- Aligned the React listing design with the other pages.

Relevant commits:

- [E1–E3 feedback corrections](https://github.com/basnetanup865-cmyk/web-course/commit/5b4c9f7)
- [React design and preference improvements](https://github.com/basnetanup865-cmyk/web-course/commit/8f4ab2a)

Local testing confirmed invalid email handling, preference persistence, popover interaction and dark mode on the contact page. Online testing confirmed machine loading, price sorting and sorting preference persistence. GitHub Actions deployment was successful.

Feedback from other students about my own website has not been available to me. Therefore, I cannot attribute specific changes to received peer feedback.

## 3. Known issues and next steps

- The booking form is a demonstration and does not send real booking requests.
- Peer report task timing, form validation and mobile testing remain incomplete.
- Further mobile and accessibility testing is recommended.
- Campaign behaviour with a new campaign or API failure requires additional verification.
- Offline support has been introduced using a service worker, but full offline behaviour requires further testing.

The website is a functional student project rather than a production rental service. Real booking integration and confirmed business contact details would be necessary before commercial use.