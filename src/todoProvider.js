import {createContext,useContext,useEffect,useState} from 'react';
const TodoContext=createContext();
export const useTodo=()=>useContext(TodoContext);

export const TodoProvider=({children})=>{
    const [todos,setTodos]=useState(()=>{
        return JSON.parse(localStorage.getItem("todos"))||[];
    });


    useEffect(()=>{
        localStorage.setItem("todos",JSON.stringify(todos));
    },[todos]);

    const addTodo=(text)=>{
        setTodos([
            ...todos,
            {id:Date.now(),text,completed:false}
        ]);
    };


    const toggleTodo=(id)=>{
        setTodos(
            todos.map(t=>
                t.id===id? {...t,completed : !t.completed}:t
        )
    );
    };

const deleteTodo=(id)=>{
    setTodos(todos.filter(t=> t.id!==id));
};
return(
    <TodoContext.Provider value={{todos,addTodo,toggleTodo,deleteTodo}}>
        {children}
    </TodoContext.Provider>
);
}

