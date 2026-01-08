import Note from "../components/Note";
import "./notelist.css"
const NoteList = ({notes,setNotes,loading}) => {

    function deleteNote(id){
         setNotes( (prevNotes) => prevNotes.filter((note) => note.id !== id)); 
    }
  return (
    <div className="notelist-container">
        <h2 className="notelist-heading">NoteList</h2>
        <div className="notes-box">
            {loading? <div className="loader"/> : (notes.length === 0) ?<div className="no-note-msg">No notes available.<br /> Add your first note.</div> :  
              notes.map(({id,title,description}) =>{
                return <Note key={id} id={id} title={title} description={description} deleteNote={deleteNote}/>
              })} 
        </div>
    </div>
  )
}

export default NoteList