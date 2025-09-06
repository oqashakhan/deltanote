import axios from 'axios'
import { ArrowLeftIcon } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { Link ,useNavigate} from 'react-router'

const CreateNote = () => {

  const [title ,setTitle] = useState("")
  const [content ,setContent] = useState("")
  const navigate = useNavigate()
  const handelSubmit = async (e)=>{
       e.preventDefault()
      if(!title.trim() || !content.trim()){
        toast.error("All fields Are Required")
        return;
      }
      try {
        await axios.post("http://localhost:3003/api/notes",{
          title,
          content
        })
        toast.success("note created successfully")
        navigate("/")
      } catch (error) {
        toast.error("failed to create Note " + error)
      }
  }
  return (
    <div className='min-h-screen bg-base-200 '>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={"/"} className='btn btn-ghost mb-6'>
          <ArrowLeftIcon className='size-5'/> Back to notes
          </Link>

          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className='card-title text-2xl mb-4'> Create New Note</h2>
              <form onSubmit={handelSubmit}>
                <div className='form-control mb-4'>
                  <label className='label'>
                    <span className='label-text'>Title</span>
                  </label>
                  <input type="text"  className='input input-bordered' placeholder='Note Title' value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>

                <div className='form-control mb-4'>
                  <label className='label'>
                    <span className='label-text'>Content</span>
                  </label>
                  <textarea type="text" className='textarea textarea-bordered' rows="4"   placeholder='Note Content' value={content} onChange={(e) => setContent(e.target.value)} />
                </div>
                <div className="card-actions justify-end">
                  <button type='submit' className='btn btn-primary'>Create Note </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div> 
    </div>
  )
}

export default CreateNote
