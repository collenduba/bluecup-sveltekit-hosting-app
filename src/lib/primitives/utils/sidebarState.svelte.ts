export const sidebarState = $state({
	isCollapsed: false,
	toggle() {
		this.isCollapsed = !this.isCollapsed;
	},
	get width() {
		return this.isCollapsed ? '80px' : '256px';
	}
});
