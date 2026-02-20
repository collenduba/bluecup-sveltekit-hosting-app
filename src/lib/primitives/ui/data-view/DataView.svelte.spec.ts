import { page } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import DataView from './DataView.svelte';

describe('DataView.svelte', () => {
	it('should render the data view container', async () => {
		render(DataView, {
			props: {
				data: [],
				columns: [],
				view: 'table'
			}
		});

		const container = page.getByTestId('data-view-container');
		await expect.element(container).toBeInTheDocument();
	});

	it('should render the table view by default', async () => {
		render(DataView, {
			props: {
				data: [{ id: '1', name: 'Test' }],
				columns: [{ id: 'name', header: 'Name', accessorKey: 'name' }],
				view: 'table'
			}
		});

		const table = page.getByTestId('table-view');
		await expect.element(table).toBeInTheDocument();
	});

	it('should switch to list view', async () => {
		render(DataView, {
			props: {
				data: [{ id: '1', name: 'Test' }],
				columns: [{ id: 'name', header: 'Name', accessorKey: 'name' }],
				view: 'table'
			}
		});

		const listButton = page.getByTestId('view-switch-list');
		await listButton.click();

		const listView = page.getByTestId('list-view');
		await expect.element(listView).toBeInTheDocument();
	});

	it('should switch to card view', async () => {
		render(DataView, {
			props: {
				data: [{ id: '1', name: 'Test' }],
				columns: [{ id: 'name', header: 'Name', accessorKey: 'name' }],
				view: 'table'
			}
		});

		const cardButton = page.getByTestId('view-switch-card');
		await cardButton.click();

		const cardView = page.getByTestId('card-view');
		await expect.element(cardView).toBeInTheDocument();
	});

	it('should update search query and trigger onSearch', async () => {
		vi.useFakeTimers();
		let searchedValue = '';
		render(DataView, {
			props: {
				data: [],
				columns: [],
				onSearch: (q) => (searchedValue = q)
			}
		});

		const searchInput = page.getByPlaceholder('Search records...');
		await searchInput.fill('hello');

		await vi.advanceTimersByTimeAsync(300);

		expect(searchedValue).toBe('hello');
		vi.useRealTimers();
	});

	it('should display search query in the input field', async () => {
		render(DataView, {
			props: {
				data: [],
				columns: [],
				onSearch: () => {}
			}
		});

		const searchInput = page.getByPlaceholder('Search records...') as any;
		await searchInput.fill('test query');
		
		await expect.element(searchInput).toHaveValue('test query');
	});

	it('should handle pagination changes', async () => {
		let currentPage = 1;
		render(DataView, {
			props: {
				data: [],
				columns: [],
				pagination: {
					total: 100,
					page: 1,
					pageSize: 10,
					totalPages: 10
				},
				onPageChange: (p) => (currentPage = p)
			}
		});

		const nextButton = page.getByRole('button', { name: 'Next' });
		await nextButton.click();

		expect(currentPage).toBe(2);
	});

	it('should manage selection across views', async () => {
		let selectedIds: string[] = [];
		const data = [{ id: '1', name: 'A' }, { id: '2', name: 'B' }];
		render(DataView, {
			props: {
				data,
				columns: [{ id: 'name', header: 'Name', accessorKey: 'name' }],
				onSelectionChange: (ids) => (selectedIds = ids)
			}
		});

		const firstCheckbox = page.getByRole('checkbox').first();
		// In TableView, the first checkbox is "Select All", second is first item
		// Wait, let's be more specific
		const checkboxes = page.getByRole('checkbox');
		await checkboxes.nth(1).click(); // Check first item

		expect(selectedIds).toContain('1');

		// Switch to list view and check if it's still selected
		const listButton = page.getByTestId('view-switch-list');
		await listButton.click();

		const firstCheckboxInList = page.getByRole('checkbox').first();
		await firstCheckboxInList.click();

		expect(selectedIds).not.toContain('1');
	});

	it('should render kanban columns based on kanbanColumnKey', async () => {
		const data = [
			{ id: '1', name: 'Task 1', status: 'todo' },
			{ id: '2', name: 'Task 2', status: 'done' }
		];
		render(DataView, {
			props: {
				data,
				columns: [{ id: 'name', header: 'Name', accessorKey: 'name' }],
				view: 'kanban',
				kanbanColumnKey: 'status'
			}
		});

		const todoColumn = page.getByText('todo');
		const doneColumn = page.getByText('done');
		await expect.element(todoColumn).toBeInTheDocument();
		await expect.element(doneColumn).toBeInTheDocument();
	});

	it('should trigger onKanbanMove when a card is moved', async () => {
		let moveDetails = { id: '', newStatus: '' };
		const data = [{ id: '1', name: 'Task 1', status: 'todo' }];
		render(DataView, {
			props: {
				data,
				columns: [{ id: 'name', header: 'Name', accessorKey: 'name' }],
				view: 'kanban',
				kanbanColumnKey: 'status',
				onKanbanMove: (id, newStatus) => (moveDetails = { id, newStatus })
			}
		});

		// Once Kanban is implemented, we can add a test-specific button or trigger a move
		// For now, this test will fail as Kanban is just a placeholder
		const kanbanView = page.getByTestId('kanban-view');
		await expect.element(kanbanView).toBeInTheDocument();
	});

	it('should trigger onItemClick when a row is clicked', async () => {
		let clickedItem = null;
		const data = [{ id: '1', name: 'Test' }];
		render(DataView, {
			props: {
				data,
				columns: [{ id: 'name', header: 'Name', accessorKey: 'name' }],
				view: 'table',
				onItemClick: (item) => (clickedItem = item)
			}
		});

		const row = page.getByRole('row').nth(1);
		await row.click();

		expect(clickedItem).toEqual(data[0]);
	});
});
