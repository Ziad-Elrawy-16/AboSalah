// /men and /kids keep their own URLs; any other category lives under /category/:slug
export const categoryPath = (slug) => (slug === 'men' ? '/men' : slug === 'kids' ? '/kids' : `/category/${slug}`);
