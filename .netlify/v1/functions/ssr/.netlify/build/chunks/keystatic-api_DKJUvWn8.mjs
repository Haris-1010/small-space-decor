import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { makeGenericAPIRouteHandler } from "@keystatic/core/api/generic";
import { r as setOnSetGetEnv, t as getEnv$1 } from "./runtime_CbHAOOc6.mjs";
import { collection, config, fields, singleton } from "@keystatic/core";
// \0astro:env/server
/** @returns {string} */
var getEnv = (key) => {
	return getEnv$1(key);
};
var getSecret = (key) => {
	return getEnv(key);
};
setOnSetGetEnv(() => {});
// node_modules/@keystatic/astro/dist/keystatic-astro-api.js
function makeHandler(_config) {
	return async function keystaticAPIRoute(context) {
		var _config$clientId, _config$clientSecret, _config$secret;
		const { body, headers, status } = await makeGenericAPIRouteHandler({
			..._config,
			clientId: (_config$clientId = _config.clientId) !== null && _config$clientId !== void 0 ? _config$clientId : getSecret("KEYSTATIC_GITHUB_CLIENT_ID"),
			clientSecret: (_config$clientSecret = _config.clientSecret) !== null && _config$clientSecret !== void 0 ? _config$clientSecret : getSecret("KEYSTATIC_GITHUB_CLIENT_SECRET"),
			secret: (_config$secret = _config.secret) !== null && _config$secret !== void 0 ? _config$secret : getSecret("KEYSTATIC_SECRET")
		}, { slugEnvName: "PUBLIC_KEYSTATIC_GITHUB_APP_SLUG" })(context.request);
		return new Response(body, {
			status,
			headers
		});
	};
}
// src/categories.ts
var CATEGORIES = [
	{
		slug: "bedroom",
		name: "Bedroom Ideas",
		blurb: "Cozy, clever ideas for small bedrooms.",
		color: "#c9a38a"
	},
	{
		slug: "living-room",
		name: "Living Room",
		blurb: "Make a small living room feel open and inviting.",
		color: "#9fb39a"
	},
	{
		slug: "kitchen",
		name: "Kitchen & Organization",
		blurb: "Storage hacks and layouts for tiny kitchens.",
		color: "#d4b483"
	},
	{
		slug: "apartment",
		name: "Apartment Living",
		blurb: "Studio and rental-friendly ideas.",
		color: "#a7b8c9"
	},
	{
		slug: "bathroom",
		name: "Bathroom",
		blurb: "Small bathroom upgrades on a budget.",
		color: "#b9a9c9"
	},
	{
		slug: "seasonal",
		name: "Seasonal Decor",
		blurb: "Holiday and seasonal styling for small spaces.",
		color: "#c98a8a"
	}
];
var keystatic_config_default = config({
	storage: {
		kind: "github",
		repo: "Haris-1010/small-space-decor"
	},
	ui: {
		brand: { name: "Cozy Nest Admin" },
		navigation: {
			Content: ["posts"],
			Settings: ["settings"]
		}
	},
	collections: { posts: collection({
		label: "Blog Posts",
		slugField: "title",
		path: "src/content/posts/*",
		format: { contentField: "content" },
		entryLayout: "content",
		columns: [
			"title",
			"publishedDate",
			"category"
		],
		schema: {
			title: fields.slug({
				name: {
					label: "Title",
					validation: {
						isRequired: true,
						length: {
							min: 10,
							max: 110
						}
					}
				},
				slug: {
					label: "URL slug",
					description: "Lowercase words with dashes, e.g. small-bedroom-ideas"
				}
			}),
			description: fields.text({
				label: "Meta description (Google + Pinterest)",
				description: "140–160 characters. Include your main keyword.",
				multiline: true,
				validation: {
					isRequired: true,
					length: {
						min: 50,
						max: 180
					}
				}
			}),
			category: fields.select({
				label: "Category",
				options: CATEGORIES.map((c) => ({
					label: c.name,
					value: c.slug
				})),
				defaultValue: CATEGORIES[0].slug
			}),
			publishedDate: fields.date({
				label: "Published date",
				defaultValue: { kind: "today" },
				validation: { isRequired: true }
			}),
			updatedDate: fields.date({ label: "Updated date (optional)" }),
			author: fields.text({
				label: "Author",
				defaultValue: "Cozy Nest Team"
			}),
			coverImage: fields.image({
				label: "Cover image (landscape, 1200×800)",
				directory: "public/images/posts",
				publicPath: "/images/posts/"
			}),
			coverAlt: fields.text({ label: "Cover image alt text" }),
			pinImage: fields.image({
				label: "Pinterest image (tall, 1000×1500)",
				description: "Shown as a \"Save to Pinterest\" image inside the article.",
				directory: "public/images/pins",
				publicPath: "/images/pins/"
			}),
			tags: fields.array(fields.text({ label: "Tag" }), {
				label: "Tags / keywords",
				itemLabel: (p) => p.value
			}),
			featured: fields.checkbox({
				label: "Feature on home page",
				defaultValue: false
			}),
			draft: fields.checkbox({
				label: "Draft (hidden from site)",
				defaultValue: false
			}),
			content: fields.markdoc({
				label: "Article",
				options: { image: {
					directory: "public/images/posts",
					publicPath: "/images/posts/"
				} }
			})
		}
	}) },
	singletons: { settings: singleton({
		label: "Site settings",
		path: "src/content/settings",
		format: { data: "json" },
		schema: {
			siteName: fields.text({
				label: "Site name",
				defaultValue: "Cozy Nest"
			}),
			tagline: fields.text({
				label: "Tagline",
				defaultValue: "Small space decor ideas that make tiny homes feel big"
			}),
			pinterestUrl: fields.url({ label: "Pinterest profile URL" }),
			contactEmail: fields.text({
				label: "Contact email",
				defaultValue: "hello@example.com"
			})
		}
	}) }
});
// node_modules/@keystatic/astro/internal/keystatic-api.js
var keystatic_api_exports = /* @__PURE__ */ __exportAll({
	ALL: () => ALL,
	all: () => all,
	prerender: () => false
});
var all = makeHandler({ config: keystatic_config_default });
var ALL = all;
// \0virtual:astro:page:node_modules/@keystatic/astro/internal/keystatic-api@_@js
var page = () => keystatic_api_exports;
export { page };
