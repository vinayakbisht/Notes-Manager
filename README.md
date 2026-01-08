# Notes Manager

## Project Overview
Notes Manager is a simple React application that allows users to add, view, and delete notes.  
It demonstrates basic React concepts such as state management, component structure, and conditional rendering.

_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _

## How to Run

**Node version:** v18 or above (recommended)

1. Install dependencies:
   npm install

2. Start the development server:
   npm run dev

_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ 

## Project Structure

src/
│
├── components/
│ ├── Note.jsx
│
├── NoteForm/
│ ├── NoteForm.jsx
│ └── noteform.css
│
├── NoteList/
│ ├── NoteList.jsx
│ └── notelist.css
│
├── App.jsx
├── App.css
├── index.css   
└── main.jsx

_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ 


## Component Breakdown

1. **App.jsx**
Acts as the root component. It holds the main state for notes, loading state, and form    data. It also passes required props to child components.

2. **NoteForm.jsx**
Handles user input for creating a new note. Uses controlled inputs and custom validation to ensure the title is not empty before submission.

3. **NoteList.jsx**
Displays the loading state, empty state message, or list of notes based on the current application state.

4. **Note.jsx**
Represents a single note item. Displays note details and provides a delete button.

_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _

## State Explanation

- The main state (notes, loading, title, description) is maintained in App.jsx.

- Data flows from App.jsx to child components via props.

- Form inputs are controlled using state.

- Notes are added and deleted by updating the notes state in the parent component.

## Assumptions / Limitations

- No database is used therefore all the notes will be lost on page refresh.

- Error handling is minimal since the app does not involve async operations.

- The application has only the basic functionality.


**Author**
 Vinayak Bisht
