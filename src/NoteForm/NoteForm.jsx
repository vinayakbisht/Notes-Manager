
import "./noteform.css";

const NoteForm = ({title,setTitle,description,setDescription,handleFormSubmit,error}) => {
    
  return (
    <div className="noteform-container">
         <h2 className="noteform-heading">NoteForm</h2>
        <form noValidate onSubmit={handleFormSubmit}>
            <div>
                <label htmlFor="title">
                   Title <br />
                  <input type="text" id="title" value={title} onChange={(e)=>setTitle(e.target.value)} 
                    style={{border: title? "1px solid black" : "1px solid #d03838", outline: "none"} }/>
               </label>    
            </div>
                {<p className={`validation-error ${title && "hidden"}`}>Title is Required</p>}
            <div>
                 <label htmlFor="description">
                    Description <br />
                    <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} style={{outline: "none"}}/>          
                </label>
            </div>

              {error && <p style={{color: "#d03838"}}>{error}</p>}
            <button disabled={!title} className={title && "submit-btn"}>Submit</button>
        </form>
        
    </div>
  )
}

export default NoteForm