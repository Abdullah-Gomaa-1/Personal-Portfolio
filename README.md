# Abdullah Gomaa — Personal Portfolio

A modern, dark-themed personal portfolio built with React, Vite, and Tailwind CSS to showcase my front-end development projects, technical skills, and contact channels.

## Tech Stack & Library Roles

- **`react-router-dom`**: Manages client-side navigation and routing across portfolio views (`/`, `/projects`, `/contact`) without full-page reloads.
- **`tailwindcss` (`@tailwindcss/vite`)**: Provides utility-first styling powered by centralized `@theme` design tokens (colors, typography, spacing, and border radii) to maintain UI consistency without hardcoded values.
- **`zustand`**: Handles lightweight global UI state across components, such as mobile menu toggles and active project category filters.
- **`axios`**: Manages HTTP requests to external APIs, including fetching live repository statistics from the GitHub API and submitting contact form payloads.
- **`formik`**: Controls form state, input handling, and submission lifecycle for the portfolio's interactive "Contact Me" form.
- **`yup`**: Defines strict client-side validation schemas (email format, required fields, minimum message length) integrated with Formik before sending messages.
- **`react-icons`**: Supplies crisp, scalable vector icons for navigation controls, social links, external project links, and UI indicators.