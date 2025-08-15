import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 const [coloumns, setcoloumns] = useState(
  {
    todo:{
      name:"to do",
      items:[
       
      ]
    },
    inProgress:{
      name:"In Progress",
      items:[
       
       
      ]
    },
    done:{
      name:"Done",
      items:[
       
        
      ]
    }
  }
 )

 const [newTask, setnewTask] = useState("")
 const [activeColoums, setactiveColoums] = useState("todo")
 const [draggedItem, setdraggedItem] = useState(null)

 const addNewTask = ()=>{
  if(newTask.trim()==="") return;

  const updatedColoumns = {...coloumns};
  updatedColoumns[activeColoums].items.push(
    {
      id: Date.now().toString(),
      content:newTask,
    }
  )

  setcoloumns(updatedColoumns);
  setnewTask("");
 }

 const removeTask = (coloumnsId,taskID)=>{
  const updatedColoumns = {...coloumns};
  updatedColoumns[coloumnsId].items = updatedColoumns[coloumnsId].items.
  filter((item)=> item.id !== taskID)
  setcoloumns(updatedColoumns);
 }

 const handleDraggedStart = (coloumnsId ,item)=>{
    setdraggedItem({coloumnsId,item})
 }

 const handleDragOver =(e)=>{
  e.preventDefault();
 }

 const handleDrop =(e,coloumnId)=>{
   e.preventDefault();
   if(!draggedItem) return;
   const { coloumnsId : sourceColoumnId,item}=draggedItem;
   if(sourceColoumnId === coloumnId) return;

   const updatedColoumns = {...coloumns};
   updatedColoumns[sourceColoumnId].items = updatedColoumns[sourceColoumnId].items.
  filter((i)=> i.id !== item.id);
  updatedColoumns[coloumnId].items.push(item);
   setcoloumns(updatedColoumns);
   setdraggedItem(null)
 }

 const commonstyles = {
  todo:{
    header :"bg-gradient-to-r from-blue-600 to-blue-400",
    border: "border-blue-400"
  },
  inProgress:{
    header :"bg-gradient-to-r from-yellow-600 to-yellow-400",
    border: "border-yellow-400"
  },
  done:{
    header :"bg-gradient-to-r from-green-600 to-green-400",
    border: "border-green-400"
  }
 }

  return (
    <>
      <div className="p-6 w-full min-h-screen bg-gradient-to-r from-zinc-900 to-zinc-800
      flex items-center justify-center ">
        <div className="flex items-center justify-center flex-col gap-4 w-full max-w-6xl"> 
            <h1 className="text-6xl font-bold mb-8 text-transparent bg-clip-text
            bg-gradient-to-r from-yellow-400 via-amber-500 to-rose-400">React Kanban board</h1>

            <div className="mb-8 flex w-full max-w-lg shadow-lg rounded-lg overflow-hidden">
                <input type="text"value={newTask} 
                onChange={(e)=> setnewTask(e.target.value)}
                placeholder='Enter Task'
                className="flex-grow p-3 w-[50%] bg-zinc-700 text-white"
                onKeyDown={(e)=> e.key==="Enter" && addNewTask()}
                />
                <select value={activeColoums}
                onChange={(e)=> setactiveColoums(e.target.value)}
                className="p-3 bg-zinc-700 text-white   border-zinc-600"
                >
                    {Object.keys(coloumns).map((coloumnId)=>(

                      <option value={coloumnId} key={coloumnId}>
                            {coloumns[coloumnId].name}
                      </option>
                    ))}
                </select>
                <button onClick={addNewTask} className="px-6 w-[100px]
                bg-gradient-to-r from-yellow-600 to-amber-500 text-white
                font-medium hover:from-yellow-500 hover:to-amber-500
                transition-all duration-200 cursor-pointer">ADD</button>
            </div>
            <div className="flex gap-6 flex-col w-[90%] md:flex-row md:flex-wrap justify-center items-center md:justify-evenly pb-6 w-full">
                    {Object.keys(coloumns).map((coloumnId)=>(

                      <div key={coloumnId}
                      className={`flex-shrink-0 w-[90%] md:w-80 bg-zinc-800 rounded-lg
                        shadow-xl border-t-4 ${commonstyles[coloumnId].border}`}
                        onDragOver={(e)=> handleDragOver(e,coloumnId)}
                        onDrop={(e)=> handleDrop(e,coloumnId)}
                      >
                        <div className={`p-4 text-white font-bold text-xl rounded-t-md
                          ${commonstyles[coloumnId].header}`}>
                            {coloumns[coloumnId].name}
                            <span className="ml-2 px-2 py-1 bg-zinc-800 bg-opacity-30 rounded-full text-sm"
                            >{coloumns[coloumnId].items.length}</span>
                        </div>
                        <div className="p-3 w-[100%] min-h-64">
                            {coloumns[coloumnId].items.length === 0? (
                              <div className="text-center py-10 text-zinc-500 italic text-sm ">
                                Drop Text
                              </div>
                            ):(
                              coloumns[coloumnId].items.map((item)=>(
                                <div key={item.id} className="p-4 mb-3 max-w-[100%] bg-zinc-700
                                text-white rounded-lg shadow-md cursor-move flex items-center justify-between
                                transform transition-all duration-200 hover:scale-105 hover:shadow-lg"
                                draggable onDragStart={()=> handleDraggedStart(coloumnId,item)}
                                >
                                  <span className='mr-2 text-xl break-words max-w-[100%] '>{item.content}</span>
                                  <button
                                  className="text-zinc-400 hover:text-red-400 transition-colors duration-200
                                  w-6 h-6 flex items-center justify-center rounded-full hover:bg-zinc-600"
                                  onClick={()=>removeTask(coloumnId,item.id)}>
                                    <span className='text-lg cursor-pointer'>X</span>
                                    </button>
                                </div>
                              ))
                            )}
                        </div>
                      </div>
                    ))}   
            </div>
        </div>
      </div>
    </>
  )
  
}

export default App
