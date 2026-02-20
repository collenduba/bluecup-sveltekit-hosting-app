import type { Snippet } from 'svelte';

export type ViewType = 'table' | 'list' | 'card' | 'kanban';

export interface Column<T> {
	id: string;
	header: string;
	accessorKey?: keyof T;
	cell?: Snippet<[T]>;
	sortable?: boolean;
	filterable?: boolean;
}

export interface PaginationMetadata {
	total: number;
	page: number;
	pageSize: number;
	totalPages: number;
}

export interface DataViewProps<T> {
	data: T[];
	columns: Column<T>[];
	view?: ViewType;
	loading?: boolean;
	pagination?: PaginationMetadata;
	selection?: string[]; // IDs of selected items
	kanbanColumnKey?: keyof T; // For Kanban view, which key to group by
	onViewChange?: (view: ViewType) => void;
	onPageChange?: (page: number) => void;
	onSortChange?: (id: string, direction: 'asc' | 'desc' | null) => void;
	onSelectionChange?: (ids: string[]) => void;
	onSearch?: (query: string) => void;
	onKanbanMove?: (id: string, newStatus: any) => void;
	onItemClick?: (item: T) => void;
}
