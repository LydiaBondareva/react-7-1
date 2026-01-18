import { useContext } from 'react';
import { SortContext } from '../context';

export default function useSortContext() {
	return useContext(SortContext);
}
