import axios from 'axios'
import { PenSquare, Trash2Icon } from 'lucide-react'
import React from 'react'
import toast from 'react-hot-toast'
import { Link ,useNavigate} from 'react-router'

const NoteCard = ({note,setNotes}) => {
  

 const handelDelete = async (e, id) => {
  e.preventDefault();
   if(!window.confirm(" are you sure to delet this note ")) return;
   try {
      await axios.delete(`http://localhost:3003/api/notes/${id}`)
      setNotes ((prev) => prev.filter((note) => note._id !== id));
      toast.success("Note deleted successfully")
   } catch (error) {
    console.log(error)
    toast.error("failed to delet")
   }
}
  return (
    <Link to={`/note/${note._id}`} className='card bg-base-100 hover:shadow-lg transition-all duration-200
        border-t-4 border-solid border-[#00FF9D]'>
        <div className="card-body">
            <h3 className='card-title text-base-content'>{note.title}</h3>
            <p className='text-base-content/70 line-clamp-3'>{note.content}</p>
            <div className="card-actions justify-between items-center mt-4"></div>
            <span className='text-sm to-base-content/60'>{note.createdAt}</span>
            <div className='flex items-center gap-1'>
                <PenSquare className='size-4'/>
                <button className='btn btn-ghost btn-xs text-error' onClick={(e) => handelDelete(e,note._id)}>
                    <Trash2Icon className='size-4'/>
                </button>
            </div>
            
        </div>
        {console.log(note)}
    </Link>
  )
}

export default NoteCard
