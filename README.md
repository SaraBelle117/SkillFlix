# SkillFlix

## Project Overview

SkillFlix is a lightweight, single-page web application for browsing and enrolling in online courses. It provides a modern, streaming-style interface (inspired by Netflix) where users can discover courses, view details, and complete a mock enrollment process.

## Purpose

This project was built for SE/COM S 3190 (Construction of User Interfaces). The primary goal was to apply and demonstrate proficiency in front-end development by building a multi-page React application.

-Key Learning Outcomes:
  - Managing component state and side effects using React Hooks (useState, useEffect).
  - Creating a responsive and modern UI with Tailwind CSS.
  - Implementing client-side routing with React Router.
  -Handling data flow by loading from a local JSON file and passing data between views.

## Features

- List and briefly describe each major view:
  - Home (Browse Courses): The main landing page. Displays all courses dynamically from JSON, organized into categories. Each category is a "Netflix-style" horizontal scrolling carousel.
  - Course Details: Shows detailed information for a single course, including its description, instructor, and duration. This page is where the user initiates enrollment.
  - Enrollment Form: A multi-section form that collects user information (name, email) and enrollment details (start date, learning mode).
  - Payment & Confirmation: A mock payment form that collects billing details. Upon submission, it displays a success confirmation message with a randomly generated transaction ID.

## Setup Instructions

- Clone the Repository: 
git clone https://git.las.iastate.edu/se-coms-3190/fall-2025/assignment-2/MS_17.git
cd MS_17
- How to install dependencies:
npm install
- How to run the app:
npm run dev

## Team Members & Roles

Member 1 - Sara Theriault: Responsibilities
- Home (Browse Course) View
- Enrollment Form View

Member 2 - Griffin Volquartsen: Responsibilities
- Course Details View
- Payment & Confirmation View

## Design Summary

The design is fully responsive, adapting to tablet and desktop screens. We used Tailwind CSS utility classes for all styling to maintain consistency and speed up development. The layout is clean and modern, prioritizing a seamless user flow from discovery to enrollment.

## Demo Video

- Add the link to your 3-minute demo video here.


