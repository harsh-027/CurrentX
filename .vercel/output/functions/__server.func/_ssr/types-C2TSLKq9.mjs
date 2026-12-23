// node_modules/.nitro/vite/services/ssr/assets/types-C2TSLKq9.js
var CATEGORIES = [
	{
		slug: "general",
		label: "General"
	},
	{
		slug: "world",
		label: "World"
	},
	{
		slug: "business",
		label: "Business"
	},
	{
		slug: "technology",
		label: "Technology"
	},
	{
		slug: "entertainment",
		label: "Entertainment"
	},
	{
		slug: "sports",
		label: "Sports"
	},
	{
		slug: "science",
		label: "Science"
	},
	{
		slug: "health",
		label: "Health"
	}
];
CATEGORIES.filter((category) => category.slug !== "general");
var COUNTRIES = [
	{
		code: "in",
		label: "India"
	},
	{
		code: "us",
		label: "United States"
	},
	{
		code: "gb",
		label: "United Kingdom"
	},
	{
		code: "au",
		label: "Australia"
	},
	{
		code: "ca",
		label: "Canada"
	},
	{
		code: "de",
		label: "Germany"
	},
	{
		code: "fr",
		label: "France"
	}
];
function isCountryCode(value) {
	return COUNTRIES.some((country) => country.code === value);
}
function categoryLabel(slug) {
	return CATEGORIES.find((category) => category.slug === slug)?.label ?? "News";
}
function isCategorySlug(slug) {
	return CATEGORIES.some((category) => category.slug === slug);
}
function articleMatchesPublisher(article, publisher) {
	if (!publisher) return true;
	return (article.sourceUrl || article.source) === publisher;
}
function publishersFromArticles(articles) {
	const publishers = /* @__PURE__ */ new Map();
	for (const article of articles) {
		const name = article.source.trim();
		if (!name) continue;
		const key = article.sourceUrl || name;
		if (!publishers.has(key)) publishers.set(key, {
			key,
			name,
			url: article.sourceUrl ?? null,
			country: article.sourceCountry ?? null
		});
	}
	return [...publishers.values()].sort((a, b) => a.name.localeCompare(b.name));
}
var THEME_BOOT = `(function(){try{if(localStorage.getItem("currentx-theme")==="dark"){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}}catch(e){}})();`;
export { isCategorySlug as a, categoryLabel as i, THEME_BOOT as n, isCountryCode as o, articleMatchesPublisher as r, publishersFromArticles as s, CATEGORIES as t };
