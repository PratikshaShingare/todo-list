import { useEffect,useState } from "react";
export default function ToDoList(){
        // const[todos,setTodos]=useState([{task:"Task 1",completed:true},{task:"Task 2",completed:false}])

        function getStoredToDos(){
            let data=localStorage.getItem("todos")
            let json=JSON.parse(data)
            if(json){
                return json
            }
            return[]
        }
        const[todos,setTodos]=useState(getStoredToDos())
        useEffect(()=>
        {
            localStorage.setItem("todos",JSON.stringify(todos))
        },[todos]
        )

        function handlesublmit(event){
        event.preventDefault()
        let task=event.target.task.value
        if(!task)
        {
            alert("Please provide a valid task")
            return
        }

        setTodos([...todos,{task:task,completed:false}])
        //alert("New Task:"+task)
        
        event.target.reset()
    }

    function changeTaskStatus(index){
        let newTodos=[...todos]
        newTodos[index].completed=!newTodos[index].completed
        setTodos(newTodos)
    }
    function deleteTask(index){
        let newTodos=[...todos]
        newTodos.splice(index,1)
        setTodos(newTodos)
    }


    return(
        <div className="container my-5">
            <div className="mx-auto shadow rounded border p-4" style={{width:"600px",backgroundColor:"#edf2f1"}}>
                <h2 className="text-blue text-center mb-5">
                    My To Do List
                </h2>
                <form class="d-flex" onSubmit={handlesublmit}>
                    <input class="form-control me-2 " placeholder="New Task" name="task"></input>
                    <button style={{backgroundColor:"#a074ee"}} class="btn btn-outline-dark" type="submit">Add</button>
                </form>
                {
                    todos.map((todo,index)=>{
                        return(
                            <div key={index} className="rounded mt-4 p-2 d-flex align-items-center"
                            style={{backgroundColor:todo.completed?"#a074ee":"#e7def5"}}>
                                <i  className={"h5 me-2"+(todo.completed? "bi bi-check-square te":"bi bi-square")}
                                    style={{cursor:"pointer",marginRight:"10px"}}
                                    onClick={()=>changeTaskStatus(index)}></i>
                                <div className='flex-grow-1'>
                                    {todo.task}
                                </div>
                                <div className="me-auto">
                                    <i className={"bi bi-trash text-black h5 ms-3"} 
                                    style={{cursor:"pointer"}} onClick={()=>deleteTask(index)}></i>
                                </div>

                               
                            </div>
                        )
                    })}
            </div>
        </div>
    );}