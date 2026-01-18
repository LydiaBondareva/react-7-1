import styles from './TodoControlPanel.module.css';
import useTodosContext from '../../hooks/useTodosContext';
import useSearchContext from '../../hooks/useSearchContext';
import useSortContext from '../../hooks/useSortContext';

export default function TodoControlPanel() {
	const {
		allTodos,
		todosUtils: { newTodo, setNewTodo, createTodo },
	} = useTodosContext();
	const { searchValue, setSearchValue } = useSearchContext();
	const { isSorted, setIsSorted } = useSortContext();

	function handleSubmit(event) {
		event.preventDefault();
		createTodo();
	}
	return (
		<>
			<h1>Todos:</h1>
			<form onSubmit={handleSubmit} className={styles.сontainer}>
				<input
					className={styles.addTodo}
					placeholder="Введите новое дело..."
					value={newTodo}
					onChange={(event) => setNewTodo(event.target.value)}
				/>
				<button type="submit" className={styles.addBtn}>
					Добавить в список
				</button>
			</form>
			<div className={styles.сontainer}>
				<input
					onChange={(event) => setSearchValue(event.target.value)}
					className={styles.search}
					placeholder="Введите текст для поиска..."
					value={searchValue}
				/>
			</div>
			<button
				className={styles.searchBtn}
				onClick={() => setIsSorted(!isSorted)}
				disabled={allTodos.length < 2}
			>
				{isSorted ? 'Отменить сортировку' : 'Сортировать по алфавиту'}
			</button>
		</>
	);
}
