import { useState, useEffect,useRef } from 'react'
import './App.css'
import Notecard from './NoteCard'

function App() {
  const isFirstRender=useRef(true)
  const [text, setText]=useState('')
  const [notes, setNotes] = useState([])

  function addText(){
    const newNote={id:Date.now(), text :text}
    setNotes([...notes, newNote])
    setText('')
  }
    const deleteNote=(id)=>{
      setNotes(notes.filter((note)=>note.id!==id))
      
    }
  
    useEffect(()=>{
      if(isFirstRender.current){
        isFirstRender.current=false
        return
      }
      localStorage.setItem('notes',JSON.stringify(notes))
    },[notes])
  
    useEffect(()=>{
      const saved =localStorage.getItem('notes')
     if(saved){
        setNotes(JSON.parse(saved))
      }
    },[])
  
return (
  <div className="min-h-screen bg-amber-50 px-4 py-10" >
   <h1 className="text-4xl font-bold text-center text-amber-800 mb-8">
         📝 My Notes
         </h1>
<div className="flex justify-center gap-2 mb-10" >
  <input className="text-red-500 text-3xl" type="text" value={text} onChange={(e)=>setText(e.target.value)} placeholder='Add a note' className="w-72 px-4 py-2 rounded-lg border-2 border-amber-300 focus:outline-none focus:border-amber-500 text-lg"
 />
  <button onClick={addText}  className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition" >Add</button>
  </div>
  <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
  {notes.map((note,index)=>(
    <Notecard key={note.id} note={note} onDelete={deleteNote}/>
  ))}
 
</div>
  </div>
     )
}

export default App
