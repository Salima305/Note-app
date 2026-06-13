const colors = [
  'bg-yellow-200',
  'bg-pink-200',
  'bg-blue-200',
  'bg-green-200',
  'bg-purple-200',
]

function Notecard({note, onDelete,index}){
    const color = colors[index % colors.length]
    return (
        <div className={`${color} w-48 min-h-40 p-4 rounded-lg shadow-md rotate-1 hover:rotate-0 transition-transform flex flex-col justify-between`}>
 
     <p className="text-gray-800 break-words" >{note.text}</p>
        <button onClick={() => onDelete(note.id)}         className="mt-3 self-end text-sm text-red-600 hover:text-red-800 font-medium"
 >Delete</button>
        </div>

    )
}

export default Notecard