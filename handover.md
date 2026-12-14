# Project handover – Kone-Kallio Oy

**Customer:** 08  
**Project:** Machine rental website  
**Date:** 14 December 2026

## 1. Changes from the original plan

The original plan was to create a machine rental website for contractors and homeowners in Kurikka.

The website now includes a homepage, company information, machine listing and contact page. The original static machine listing was replaced with live data from the course API and later rebuilt using React and TypeScript.

TanStack Query was introduced to manage server data, caching, loading states and retry handling.

The client's Week 5 change request was implemented by adding price and weight sorting in ascending and descending order. This helps customers compare rental machines more easily.

A campaign feature was also added to the homepage, allowing customers to reveal a discount code and retain it after refreshing the page.

Relevant commits:

- [React implementation](https://github.com/basnetanup865-cmyk/web-course/commit/dd3a90e)
- [TanStack Query implementation](https://github.com/basnetanup865-cmyk/web-course/commit/1fd1f28)
- [Campaign feature](https://github.com/basnetanup865-cmyk/web-course/commit/d6c4d1d)
- [Client change request](https://github.com/basnetanup865-cmyk/web-course/commit/4506753)

## 2. Usability and peer feedback

Three assigned peer websites were reviewed. The observations highlighted the importance of clear navigation, visible contact information, understandable prices and accessible forms.

Reports are available in the `peer/` directory. Form validation, mobile testing and task timing were not fully completed.

The project includes machine search, sorting, labelled form fields and responsive layouts to support usability.

Feedback from other students about my own website has not yet been available to me. Therefore, I cannot attribute specific improvements to received peer feedback.

## 3. Known issues and next steps

- The booking form is a demonstration and does not send real booking requests.
- Complete the remaining mobile and accessibility checks.
- Verify campaign behaviour when a new campaign appears or the API fails.
- Complete the remaining peer usability testing.
- Review received peer feedback and address relevant issues before the final submission.

The website is intended as a functional student project rather than a production rental service.