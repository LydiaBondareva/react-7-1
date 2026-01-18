import { useContext } from 'react';
import { SearchContext } from '../context';

export default function useSearchContext() {
	return useContext(SearchContext);
}
