import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load = (async ({ parent }) => {
	const { initialData } = await parent();

	if (!initialData?.activeUser?.isAdmin) {
		throw redirect(307, '/');
	}

	return {};
}) satisfies LayoutServerLoad;
