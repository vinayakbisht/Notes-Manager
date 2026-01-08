import React from 'react'

const Note = ({id,title,description,deleteNote}) => {
    return (
        <div className='note'>
            <h4 className='note-heading'>NoteItem</h4>
            <div key={id}>
                <p className='note-info'><b className='title'>Title:</b> {title}</p>
                <p className='note-info'><b>Description:</b> {description}</p>
                <button className='delete-btn' onClick={() => deleteNote(id)}>X</button>
            </div>
        </div>
    )
}

export default Note