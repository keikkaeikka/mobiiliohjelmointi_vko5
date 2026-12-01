import { useReducer, useState } from 'react';
import { Task } from '../types/Todo';

type Action =
    | { type: 'ADD'; payload: Task }
    | { type: 'REMOVE'; payload: string }
    | { type: 'TOGGLE'; payload: string };

const reducer = (state: Task[], action: Action): Task[] => {
    switch (action.type) {
        case 'ADD':
            return [...state, action.payload];

        case 'REMOVE':
            return state.filter(item => item.id !== action.payload);

        case 'TOGGLE':
            return state.map(item =>
                item.id === action.payload
                    ? { ...item, completed: !item.completed }
                    : item
            );

        default:
            return state;
    }
};

export default function useTodos() {
    const [items, dispatch] = useReducer(reducer, []);
    const [name, setName] = useState('');

    const addItem = () => {
        if (!name.trim()) return;

        const newItem: Task = {
            id: Date.now().toString(),
            name: name.trim(),
            completed: false
        };

        dispatch({
            type: 'ADD',
            payload: newItem
        });

        setName('');
    };

    const removeItem = (id: string) => {
        dispatch({
            type: 'REMOVE',
            payload: id
        });
    };

    const toggleItem = (id: string) => {
        dispatch({
            type: 'TOGGLE',
            payload: id
        });
    };

    return {
        items,
        name,
        setName,
        addItem,
        removeItem,
        toggleItem
    };
}