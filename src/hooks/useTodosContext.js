import { useContext } from 'react';
import { TodosContext } from '../context';

export default function useTodosContext() {
	return useContext(TodosContext);
}
