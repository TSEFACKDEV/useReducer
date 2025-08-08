import React, { useReducer } from 'react'

    //1 on creer les actions de notre compteur
    const ACTIONS = {
        INCREMENT: 'increment',
        DECREMENT: 'decrement',
        RESET: 'reset'
    }

    //2 on creer le reducer qui permet de gerer les actions
        const reducer = (state:number, action:{type: string}) => {
            switch(action.type){
                case ACTIONS.INCREMENT:
                    return state + 1;
                case ACTIONS.DECREMENT:
                    return state - 1;
                case ACTIONS.RESET:
                    return 0;
                default:
                    return state;
            }
        }

const Compteur = () => {
    //3 on utilise le reducer avec useReducer
    const [state, dispatch] = useReducer(reducer, 0)
  return (
    <div>
        <h2>Compteur magique</h2>
        <p>Valeur du compteur : {state}</p>
        <button onClick={() => dispatch({type: ACTIONS.INCREMENT})}>Incrémenter</button>
        <button onClick={() => dispatch({type: ACTIONS.DECREMENT})}>Décrémenter</button>
        <button onClick={() => dispatch({type: ACTIONS.RESET})}>Réinitialiser</button>
    </div>
  )
}

export default Compteur