import { query } from './_generated/server';

/**
 * Lists all active products and their prices.
 */
export const listActiveProductsHandler = async (ctx: any) => {
	const products = await ctx.db
		.query('products')
		.filter((q: any) => q.eq(q.field('active'), true))
		.collect();

	const prices = await ctx.db
		.query('prices')
		.filter((q: any) => q.eq(q.field('active'), true))
		.collect();

	return products.map((product: any) => ({
		...product,
		prices: prices.filter((price: any) => price.stripeProductId === product.stripeProductId)
	}));
};

export const listActiveProducts = query({
	args: {},
	handler: listActiveProductsHandler
});
