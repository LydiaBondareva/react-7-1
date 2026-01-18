import { useEffect, useState } from 'react';
import TodoList from './components/todoList/todoList';
import TodoControlPanel from './components/todoControlPanel/TodoControlPanel';
import styles from './App.module.css';
import useTodos from './hooks/useTodos';
import { SearchContext, SortContext, TodosContext } from './context';

function App() {
	const [searchValue, setSearchValue] = useState('');
	const [isSorted, setIsSorted] = useState(false);
	const todosUtils = useTodos();

	const filteredTodos = todosUtils.todos.filter((task) =>
		task.title?.includes(searchValue),
	);
	const filteredAndSortedTodos = filteredTodos.toSorted((a, b) => {
		if (a.title > b.title) {
			return 1;
		} else if (a.title < b.title) {
			return -1;
		} else return 0;
	});

	let allTodos = !isSorted ? filteredTodos : filteredAndSortedTodos;

	useEffect(() => {
		todosUtils.getTodos();
	}, []);

	const todosData = {
		todosUtils,
		allTodos,
	};

	const searchData = {
		searchValue,
		setSearchValue,
	};

	const sortData = {
		isSorted,
		setIsSorted,
	};

	return (
		<>
			<TodosContext value={todosData}>
				<SearchContext value={searchData}>
					<SortContext value={sortData}>
						<TodoControlPanel />
					</SortContext>
					<TodoList />
				</SearchContext>
			</TodosContext>
			{todosUtils.isLoading && (
				<div className={styles['spinner-container']}>
					<div className={styles.spinner}></div>
				</div>
			)}
			{todosUtils.error && <div className={styles.error}>{todosUtils.error}</div>}
		</>
	);
}

export default App;
