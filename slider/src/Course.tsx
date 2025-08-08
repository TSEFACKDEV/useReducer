import React, { useReducer, useState } from 'react'

//1 les action pour notre liste de course
const ACTIONS = {
    ADD_ITEM: 'add_item',
    REMOVE_ITEM: 'remove_item',
    CLEAR_LIST: 'clear_list',
    LIKER: 'liker'
}

interface Item {
    id: number;
    name: string;
    liked: boolean;
}

//2 le reducer pour gerer les actions 
const reducer = (state: Item[], action:{type: string, payload?: Item}) => {
    switch (action.type){
        case ACTIONS.ADD_ITEM:
            if(action.payload){
                return [...state, action.payload]
            }
            return state;
        case ACTIONS.REMOVE_ITEM:
            if(action.payload){
                return state.filter(item => item !== action.payload)
            }
            return state;
        case ACTIONS.CLEAR_LIST:
            return [];
        case ACTIONS.LIKER:
            return state.map(item =>
        item === action.payload ? { ...item, liked: !item.liked } : item
    );
        default:
            return state;
    }
}
const Course = () => {
    //3 utiliser le reducer avec useReducer
    const [state, dispatch] = useReducer(reducer, [])
    const [inputValue, setInputValue] = useState("")

    const handleAddInput = () => {
        dispatch({type: ACTIONS.ADD_ITEM, payload: { id: Date.now(), name: inputValue, liked: false }})
        setInputValue("")
    }
  return (
    <div>
        <h1>Ma liste de courses</h1>
        <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
        <button onClick={handleAddInput}>Ajouter</button>
        <ul>
            {
                state.map((item , index) => (
                    <li key={index} style={{backgroundColor: item.liked ? "lightgreen" : "lightcoral"}}>
                        {item.name}

                        <button onClick={() => dispatch({type: ACTIONS.REMOVE_ITEM, payload:item})}>Suprimer</button>
                        <button onClick={() => dispatch({type: ACTIONS.LIKER, payload:item})}> {item.liked ? "❤️" : "🤍"} </button>
                    </li>
                ) )
            }
        </ul>
    </div>
  )
}

export default Course