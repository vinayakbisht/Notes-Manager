import React, { useEffect, useState } from 'react'
import NoteForm from './NoteForm/NoteForm'; 
import NoteList from './NoteList/NoteList';
import "./App.css";

const App = () => {
    const [notes,setNotes] = useState([]);
    const [loading,setLoading] = useState(true);

    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
         const id = setTimeout(() => {
            setLoading(false);
         },3000);

         return () => clearTimeout(id);
    },[])

    function handleFormSubmit(e){
        e.preventDefault();
        if(!title) return;
        try{
           setNotes((prev) => [...prev,
               {id : crypto.randomUUID(), title: title, description: description},
              ] );

        setError("");
        setTitle("");
        setDescription("");
        } catch(err){
           setError("Failed to save note");
        }      
    }

  return (
    <div className='app-container'>
      <h1 className='heading'>Notes Manager</h1>
      <NoteForm title={title} description={description} setDescription={setDescription} setTitle={setTitle} handleFormSubmit={handleFormSubmit} error={error}/>
      <NoteList notes={notes} setNotes={setNotes} loading={loading}/>
    </div>
  )
}

export default App