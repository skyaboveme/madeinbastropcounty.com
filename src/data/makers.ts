export type CategorySlug =
	| "food-culinary"
	| "craft-beverages"
	| "farms-honey"
	| "brick-manufacturing"
	| "aerospace-tech"
	| "arts-western"
	| "film-trades";

export type TownName =
	| "Bastrop"
	| "Elgin"
	| "Smithville"
	| "Cedar Creek"
	| "McDade"
	| "Red Rock";

export interface CategoryInfo {
	slug: CategorySlug;
	name: string;
	shortName: string;
	color: string;
	bgTint: string;
	description: string;
	image: string;
	imageAlt: string;
}

export interface TownInfo {
	name: TownName;
	tagline: string;
	description: string;
	lat: number;
	lng: number;
	zoom: number;
	image: string;
	knownFor: string[];
}

export interface Maker {
	slug: string;
	name: string;
	tagline: string;
	category: CategorySlug;
	town: TownName;
	address: string;
	lat: number;
	lng: number;
	website?: string;
	founded?: string;
	products: string[];
	story: string[];
	highlights: string[];
	visiting: string;
	image: string;
	imageAlt: string;
	featured?: boolean;
}

export const CATEGORIES: CategoryInfo[] = [
	{
		slug: "food-culinary",
		name: "Food, BBQ & Culinary",
		shortName: "Food & BBQ",
		color: "#A83C24",
		bgTint: "#FBF0EC",
		description:
			"Legendary Elgin smoked sausage, native river-bottom pecans, scratch-baked sourdough, and small-batch Texas foods.",
		image: "/images/elgin-bbq-sausage.jpg",
		imageAlt: "Central Texas oak-smoked Elgin sausage and brisket on butcher paper",
	},
	{
		slug: "craft-beverages",
		name: "Beer, Spirits, Wine & Coffee",
		shortName: "Craft Beverages",
		color: "#8A4B18",
		bgTint: "#FBF3EB",
		description:
			"Small-batch Texas whiskeys, farm-brewed craft ales, estate wines, and conservation-minded micro-batch coffee roasters.",
		image: "/images/bastrop-craft-beverages.jpg",
		imageAlt: "Copper pot still, Texas whiskey, and craft beer flight in Bastrop County",
	},
	{
		slug: "farms-honey",
		name: "Farms, Ranches & Honey",
		shortName: "Farms & Honey",
		color: "#2D5A3D",
		bgTint: "#EEF5F0",
		description:
			"Regenerative pastures, grass-fed meats, raw wildflower honey, beeswax goods, and vibrant weekly county farmers markets.",
		image: "/images/bastrop-farms-honey.jpg",
		imageAlt: "Raw Bastrop County wildflower honey, beeswax candles, and fresh farm produce",
	},
	{
		slug: "brick-manufacturing",
		name: "Brick & Manufacturing",
		shortName: "Brick & Industry",
		color: "#465866",
		bgTint: "#EFF3F6",
		description:
			"Historic clay brickworks from the Brick Capital of the Southwest alongside precision tooling, switchgear, and drilling rigs.",
		image: "/images/elgin-brick-manufacturing.jpg",
		imageAlt: "Fired red Elgin clay bricks alongside precision machined steel components",
	},
	{
		slug: "aerospace-tech",
		name: "Aerospace, Deep Tech & Biotech",
		shortName: "Aerospace & Tech",
		color: "#1F4E79",
		bgTint: "#EDF3F8",
		description:
			"Satellite terminals, tunnel boring machines, jet micro-turbines, and Texas's largest medical cannabis production campus.",
		image: "/images/bastrop-aerospace-tech.jpg",
		imageAlt: "Modern aerospace and satellite engineering facility nestled among Bastrop pines",
	},
	{
		slug: "arts-western",
		name: "Arts, Crafts & Western Goods",
		shortName: "Arts & Western",
		color: "#7F462C",
		bgTint: "#F7EFEA",
		description:
			"Handcrafted cowboy boots, stoneware ceramics, custom woodworking, galleries, and maker cooperatives across the Lost Pines.",
		image: "/images/bastrop-arts-western.jpg",
		imageAlt: "Handcrafted cowboy boots, handmade pottery, and Texas cedar woodworking",
	},
	{
		slug: "film-trades",
		name: "Film Studios & Local Services",
		shortName: "Film & Services",
		color: "#613F75",
		bgTint: "#F4EFF7",
		description:
			"Film Friendly Texas soundstages, 150+ acre backlots, custom ranch metal fabrication, welding, and skilled county trades.",
		image: "/images/bastrop-film-welding.jpg",
		imageAlt: "Custom Texas metal fabrication and cinema production lighting in Bastrop County",
	},
];

export const TOWNS: TownInfo[] = [
	{
		name: "Bastrop",
		tagline: "County Seat • Historic Main Street & Advanced Tech Hub",
		description:
			"Founded in 1832 along the Colorado River and the Lost Pines, Bastrop pairs historic brick downtown makers, craft distillers, and Saturday farmers markets with global aerospace and deep-tech manufacturing.",
		lat: 30.1105,
		lng: -97.3153,
		zoom: 13,
		image: "/images/bastrop-lost-pines-river.jpg",
		knownFor: ["Craft Spirits & Beer", "Aerospace & Tunneling", "Coffee & Pecans", "Art Galleries"],
	},
	{
		name: "Elgin",
		tagline: "Sausage Capital of Texas • Brick Capital of the Southwest",
		description:
			"Elgin built Texas landmarks from its rich clay beds and earned statewide legislative fame for its peppered all-beef smoked sausage. Today it also hosts thriving precision manufacturers and film backlots.",
		lat: 30.3497,
		lng: -97.3703,
		zoom: 13,
		image: "/images/elgin-bbq-sausage.jpg",
		knownFor: ["Smoked Sausage", "Structural Clay Brick", "Precision Tooling", "Film Backlots"],
	},
	{
		name: "Smithville",
		tagline: "Film Friendly Hub • Creative Studios & Heavy Machinery",
		description:
			"Anchored by railroad heritage and a tightly knit arts scene, Smithville blends independent bakeries, craft brewing, pottery and woodworking collectives with heavy drilling equipment fabrication.",
		lat: 30.0086,
		lng: -97.1594,
		zoom: 13,
		image: "/images/smithville-pottery-woodshop.jpg",
		knownFor: ["Craft Brewing & Bakery", "Artisans & Galleries", "Drilling Rigs", "Homestead Goods"],
	},
	{
		name: "Cedar Creek",
		tagline: "Western Gateway • Pecan Orchards & River Country",
		description:
			"Stretching along Highway 71 between Austin and Bastrop, Cedar Creek is home to iconic Texas pecan candy makers, family orchards, and custom ranch trades.",
		lat: 30.0877,
		lng: -97.5017,
		zoom: 13,
		image: "/images/bastrop-pecans-bakery.jpg",
		knownFor: ["Texas Pecans & Pies", "Honey & Confections", "Ranch Services"],
	},
	{
		name: "McDade",
		tagline: "North County Countryside • Farm Brewing & Vineyards",
		description:
			"Set amid quiet rolling acreage north of Bastrop, McDade is known for its annual watermelon heritage alongside working-farm craft brewing and Texas estate vineyards.",
		lat: 30.2838,
		lng: -97.2375,
		zoom: 13,
		image: "/images/bastrop-coffee-vineyard.jpg",
		knownFor: ["Farm-Brewed Beer", "Local Vineyards", "Country Hospitality"],
	},
	{
		name: "Red Rock",
		tagline: "Southern Rolling Hills • Estate Wine & Ranching",
		description:
			"Tucked in the scenic southern hills of Bastrop County, Red Rock blends quiet Texas ranchland with estate grape growing and small-batch winemaking.",
		lat: 29.9613,
		lng: -97.4455,
		zoom: 13,
		image: "/images/bastrop-vineyard-wine.jpg",
		knownFor: ["Estate Texas Wine", "Ranching Heritage"],
	},
];

export const MAKERS: Maker[] = [
	// ── 1. FOOD, BBQ & CULINARY ─────────────────────────────────────────────
	{
		slug: "southside-market-and-barbeque",
		name: "Southside Market & Barbeque",
		tagline: "Originators of Elgin's legendary 'hot guts' smoked beef sausage since 1882.",
		category: "food-culinary",
		town: "Elgin",
		address: "1212 US-290, Elgin, TX 78621",
		lat: 30.3512,
		lng: -97.3812,
		website: "https://www.southsidemarket.com",
		founded: "Est. 1882",
		products: [
			"Original Elgin Beef Sausage",
			"Jalapeño Cheddar Sausage",
			"Post-Oak Smoked Brisket",
			"BBQ Rubs & Sauces",
			"Nationwide Mail-Order Meats",
		],
		story: [
			"What began in 1882 as William Moon's horse-drawn meat wagon evolved into the oldest continuously operating barbecue joint in Texas—and the cornerstone of Elgin's official title as the Sausage Capital of Texas.",
			"Every link is coarse-ground, boldly seasoned with black pepper and cayenne, stuffed into snappy natural casings, and slow-smoked over Texas post oak in Elgin before shipping to tables across the country.",
		],
		highlights: [
			"Oldest continuously operating BBQ joint in Texas (founded 1882)",
			"Originator of Elgin's iconic coarse-ground all-beef smoked sausage",
			"Full retail meat market, dining room, and nationwide shipping",
		],
		visiting: "Open daily in Elgin on Highway 290; fresh links and smoked meats available to dine-in or ship.",
		image: "/images/elgin-bbq-sausage.jpg",
		imageAlt: "Post-oak smoked Elgin beef sausage links and brisket on butcher paper",
		featured: true,
	},
	{
		slug: "meyers-elgin-smokehouse",
		name: "Meyer's Elgin Smokehouse",
		tagline: "Four generations of German-Texan family sausage recipes smoked over post oak.",
		category: "food-culinary",
		town: "Elgin",
		address: "188 US-290, Elgin, TX 78621",
		lat: 30.3489,
		lng: -97.3679,
		website: "https://www.meyerselginsausage.com",
		founded: "Est. 1949",
		products: [
			"Original Smoked Beef & Pork Sausage",
			"Garlic & Jalapeño Sausage Links",
			"Smoked Turkey & Brisket",
			"Dry Rubs & Gift Boxes",
		],
		story: [
			"Rooted in historic Central Texas German-Texan meat-curing traditions, Meyer's Elgin Smokehouse has spent decades perfecting its signature smoked links along Highway 290.",
			"Alongside their bustling Elgin smokehouse dining room, Meyer's produces and packages retail sausage lines found in Texas grocery stores and shipped directly from Bastrop County.",
		],
		highlights: [
			"Multi-generation family-owned Elgin sausage producer",
			"Traditional post-oak smokehouse plus retail & mail-order production",
			"A pillar of Elgin's Texas Legislature Sausage Capital designation",
		],
		visiting: "Open daily on US-290 in Elgin with dine-in BBQ and a retail meat counter.",
		image: "/images/elgin-bbq-sausage.jpg",
		imageAlt: "Traditional smoked Texas sausage links from Elgin smokehouse",
	},
	{
		slug: "berdoll-pecan-candy-and-gift",
		name: "Berdoll Pecan Candy & Gift Company",
		tagline: "Family-grown Texas pecans, pecan pies, brittle, and the world-famous giant squirrel.",
		category: "food-culinary",
		town: "Cedar Creek",
		address: "2626 State Hwy 71 W, Cedar Creek, TX 78612",
		lat: 30.1047,
		lng: -97.5032,
		website: "https://www.berdollpecanfarm.com",
		founded: "Est. 1979",
		products: [
			"Shelled & In-Shell Texas Pecans",
			"Scratch-Made Pecan Pies",
			"Chocolate & Praline Pecan Candies",
			"Pecan Oil & Local Texas Honey",
			"24/7 Pecan Pie Vending Machine",
		],
		story: [
			"Planted in the fertile Colorado River valley soils of Bastrop County, the Berdoll family orchard has turned locally harvested Texas pecans into one of Highway 71's most beloved stops—guarded out front by 'Ms. Pearl,' a 14-foot-tall squirrel statue.",
			"Inside their Cedar Creek candy kitchen and retail store, pecans grown right in the county are transformed into rich chocolate clusters, honey-roasted snacks, cold-pressed pecan oil, and fresh pies.",
		],
		highlights: [
			"Family-owned Bastrop County pecan orchard and candy kitchen",
			"Famous for its 24-hour Pecan Pie Vending Machine outside the shop",
			"Ships Bastrop County pecans and confections across the U.S.",
		],
		visiting: "Retail store on Hwy 71 West in Cedar Creek; 24/7 pie vending machine always open.",
		image: "/images/bastrop-pecans-bakery.jpg",
		imageAlt: "Fresh Texas pecan pie and roasted Bastrop County pecans on a wooden table",
		featured: true,
	},
	{
		slug: "ponderosa-farms",
		name: "Ponderosa Farms",
		tagline: "Certified organic Bastrop County pecan orchard along the Colorado River corridor.",
		category: "food-culinary",
		town: "Bastrop",
		address: "540 Ponderosa Rd, Bastrop, TX 78602",
		lat: 30.0684,
		lng: -97.3387,
		website: "https://www.ponderosapecans.com",
		founded: "Organic Orchard",
		products: [
			"Certified Organic Pecans",
			"Native & Improved Pecan Halves",
			"Pasture-Raised Dorper Lamb",
		],
		story: [
			"Taking advantage of Bastrop County's deep sandy loam river-bottom soils, Ponderosa Farms tends thousands of mature pecan trees using certified organic agricultural practices.",
			"By integrating rotational grazing with Dorper sheep beneath the orchard canopy, the farm produces clean, nutrient-rich pecans straight from Bastrop County soil.",
		],
		highlights: [
			"Thousands of mature certified organic pecan trees in Bastrop",
			"Silvopasture orchard management paired with Dorper sheep",
			"Direct-from-orchard seasonal pecan harvests",
		],
		visiting: "Seasonal farm harvests and online ordering; check website before visiting.",
		image: "/images/bastrop-pecans-bakery.jpg",
		imageAlt: "Organic Texas pecans and farmhouse baked goods",
	},
	{
		slug: "olde-world-bakery",
		name: "Olde World Bakery",
		tagline: "Scratch-made breads, pies, and classic pastries baked daily on historic Main Street.",
		category: "food-culinary",
		town: "Smithville",
		address: "112 Main St, Smithville, TX 78957",
		lat: 30.0088,
		lng: -97.1592,
		website: "https://www.oldeworldbakerytx.com",
		founded: "Smithville Staple",
		products: [
			"Artisan Hearth Breads",
			"Homemade Fruit & Cream Pies",
			"Cinnamon Rolls & Pastries",
			"Scratch-Made Biscuits & Sandwiches",
		],
		story: [
			"Anchored in historic downtown Smithville, Olde World Bakery celebrates unhurried, from-scratch baking techniques—turning out fragrant loaves, flaky pie crusts, and hearty breakfast classics every morning.",
			"Locals and Highway 71 travelers alike line up for fresh pastries, custom cakes, and sandwiches built on house-baked bread.",
		],
		highlights: [
			"100% scratch-made breads, pies, and pastries in downtown Smithville",
			"Beloved breakfast and lunch gathering spot on Main Street",
			"Custom pies and seasonal holiday baking made to order",
		],
		visiting: "Walk-in bakery and café at 112 Main Street in downtown Smithville.",
		image: "/images/bastrop-pecans-bakery.jpg",
		imageAlt: "Scratch-made artisan bread and baked pies on a sunlit counter",
	},
	{
		slug: "local-loaves-and-left-hand-jelly",
		name: "Local Loaves & Market Bakers",
		tagline: "Small-batch naturally leavened sourdough breads, jams, and jellies crafted in Bastrop.",
		category: "food-culinary",
		town: "Bastrop",
		address: "1302 Chestnut St, Bastrop, TX 78602",
		lat: 30.1112,
		lng: -97.3118,
		website: "https://www.bastrop1832farmersmarket.com",
		founded: "Cottage Food Makers",
		products: [
			"Naturally Leavened Sourdough Loaves",
			"Small-Batch Fruit Jams & Pepper Jellies",
			"Artisan Sweet Rolls & Baked Goods",
		],
		story: [
			"Every Saturday under the pavilion at the Bastrop 1832 Farmers Market, independent cottage bakers and preserve makers—including Local Loaves and Left Hand Jelly—bring out crusty sourdough rounds and vibrant small-batch jars.",
			"These micro-producers showcase the grassroots culinary energy of Bastrop County, sourcing local fruit, pecans, and herbs directly from neighboring growers.",
		],
		highlights: [
			"Hand-shaped sourdough loaves baked fresh for Saturday markets",
			"Small-batch Texas fruit preserves and spicy jellies",
			"100% locally produced by Bastrop County cottage food artisans",
		],
		visiting: "Find vendors every Saturday (10 AM–2 PM) at the Bastrop 1832 Farmers Market.",
		image: "/images/bastrop-pecans-bakery.jpg",
		imageAlt: "Artisan sourdough bread loaf and small-batch fruit preserves",
	},
	{
		slug: "coltzin-tortilla-manufacturing",
		name: "Coltzin LLC",
		tagline: "Commercial tortilla chip food manufacturing expanding Bastrop's culinary industry.",
		category: "food-culinary",
		town: "Bastrop",
		address: "Bastrop Business & Industrial Park, Bastrop, TX 78602",
		lat: 30.1172,
		lng: -97.2912,
		founded: "Bastrop Industrial Park",
		products: [
			"Commercial Tortilla Chips",
			"Corn Masa Food Production",
			"Regional Wholesale Snack Distribution",
		],
		story: [
			"Recruited through the Bastrop Economic Development Corporation, Coltzin LLC brings scaled specialty food manufacturing to the Bastrop Business and Industrial Park.",
			"The plant pairs Texas food traditions with modern high-volume production lines, creating local food-manufacturing jobs right inside Bastrop County.",
		],
		highlights: [
			"Dedicated tortilla chip manufacturing facility in Bastrop",
			"Part of Bastrop's growing food-processing and industrial corridor",
			"Supports Central Texas wholesale food distribution",
		],
		visiting: "Commercial manufacturing facility (not open for public retail tours).",
		image: "/images/elgin-bbq-sausage.jpg",
		imageAlt: "Texas culinary food production in Bastrop County",
	},

	// ── 2. CRAFT BEVERAGES ──────────────────────────────────────────────────
	{
		slug: "copper-shot-distillery",
		name: "Copper Shot Distillery",
		tagline: "Family-owned Main Street craft distillery making 100% Texas-grain whiskeys and spirits.",
		category: "craft-beverages",
		town: "Bastrop",
		address: "809 Main St, Bastrop, TX 78602",
		lat: 30.1101,
		lng: -97.3217,
		website: "https://www.coppershotdistillery.com",
		founded: "Family-Owned Craft",
		products: [
			"Texas Bourbon & Straight Whiskeys",
			"Small-Batch Texas Vodka",
			"Handcrafted Flavored Moonshines",
			"Local Honey-Infused Spirits",
		],
		story: [
			"Right in the heart of historic downtown Bastrop, Copper Shot Distillery distills small-batch American spirits from 100% Texas-sourced ingredients—including regional grains and local Bastrop honey.",
			"Visitors can step into their Main Street tasting room and patio to sample signature bourbons, crisp vodkas, and seasonal moonshines crafted just steps away.",
		],
		highlights: [
			"Distilled right on historic Main Street in downtown Bastrop",
			"Uses 100% Texas-sourced ingredients including local honey",
			"On-site tasting room, craft cocktails, and bottle shop",
		],
		visiting: "Open weekly at 809 Main Street in downtown Bastrop for tastings, cocktails, and bottles.",
		image: "/images/bastrop-craft-beverages.jpg",
		imageAlt: "Copper pot still and amber small-batch Texas whiskey at Copper Shot Distillery",
		featured: true,
	},
	{
		slug: "602-brewing-company",
		name: "602 Brewing Company",
		tagline: "Historic downtown Bastrop brewpub pouring house-crafted beers and Texas hospitality.",
		category: "craft-beverages",
		town: "Bastrop",
		address: "919 Main St, Bastrop, TX 78602",
		lat: 30.1092,
		lng: -97.3216,
		website: "https://www.602brewing.com",
		founded: "Downtown Bastrop",
		products: [
			"House-Brewed Craft Ales & Lagers",
			"Seasonal Small-Batch Taps",
			"Brewpub Kitchen & Craft Cocktails",
		],
		story: [
			"Housed in a lively historic storefront on Main Street, 602 Brewing Company anchors downtown Bastrop's craft beer scene with rotating house-brewed pours and live local music.",
			"Whether you're stopping in after paddling the Colorado River or exploring downtown galleries, 602 pairs approachable Texas craft beer with a full scratch kitchen.",
		],
		highlights: [
			"Downtown Bastrop craft brewery and lively community taproom",
			"Rotating house-brewed beers alongside full restaurant menu",
			"Frequent live music and local Bastrop community events",
		],
		visiting: "Taproom and restaurant open on Main Street in downtown Bastrop.",
		image: "/images/bastrop-craft-beverages.jpg",
		imageAlt: "Flight of freshly poured craft beers on a reclaimed pine bar",
	},
	{
		slug: "smithville-brewing-company",
		name: "Smithville Brewing Company",
		tagline: "Family-friendly Lost Pines craft brewery pouring house ales alongside wood-fired pizza.",
		category: "craft-beverages",
		town: "Smithville",
		address: "661 NW Loop 230, Smithville, TX 78957",
		lat: 30.0148,
		lng: -97.1674,
		website: "https://www.smithvillebrewing.com",
		founded: "Smithville Craft",
		products: [
			"House-Brewed IPAs, Blondes & Stouts",
			"Craft Hard Seltzers",
			"Wood-Fired Pizzas & Burgers",
		],
		story: [
			"Nestled on NW Loop 230 in Smithville, Smithville Brewing Company brings small-batch craft brewing and a spacious beer garden to eastern Bastrop County.",
			"Their rotating tap wall celebrates classic and experimental beer styles, paired with wood-fired pies and a welcoming space for families, cyclists, and weekend visitors.",
		],
		highlights: [
			"House-brewed craft beers and seltzers crafted in Smithville",
			"Expansive outdoor beer garden and family-friendly taproom",
			"Full kitchen serving wood-fired pizzas and gourmet burgers",
		],
		visiting: "Open weekly on NW Loop 230 in Smithville with indoor and beer-garden seating.",
		image: "/images/bastrop-craft-beverages.jpg",
		imageAlt: "Craft beer flight poured at a Bastrop County brewery taproom",
	},
	{
		slug: "yegua-creek-brewery",
		name: "Yegua Creek Brewery",
		tagline: "Farm-brewed craft beer crafted on a scenic 70-acre working ranch in McDade.",
		category: "craft-beverages",
		town: "McDade",
		address: "233 Edmonson Ranch Rd, McDade, TX 78650",
		lat: 30.2896,
		lng: -97.2321,
		website: "https://www.yeguacreekbrewery.com",
		founded: "McDade Farm Brewery",
		products: [
			"Farmhouse Craft Ales & Lagers",
			"Heritage-Named Local Brews",
			"Ranch Kitchen & Weekend Music",
		],
		story: [
			"Sharing a peaceful 70-acre Bastrop County farmstead with Rising Sun Vineyard, Yegua Creek Brewery brews on-site craft beers whose names honor historic local families and creeks.",
			"It's a true country destination where visitors can sip freshly brewed pints beneath wide Central Texas skies just minutes off Highway 290.",
		],
		highlights: [
			"Brewed on-site on a 70-acre working property in McDade",
			"Beer lineup honors historic Bastrop County families and landmarks",
			"Shared destination campus with Rising Sun Vineyard",
		],
		visiting: "Open weekends in McDade for beer, wine, farm kitchen fare, and live music.",
		image: "/images/bastrop-coffee-vineyard.jpg",
		imageAlt: "Sunlit rural Bastrop County farm brewery and vineyard landscape",
	},
	{
		slug: "rising-sun-vineyard",
		name: "Rising Sun Vineyard",
		tagline: "Scenic McDade vineyard producing Texas wines amid rolling North Bastrop County acreage.",
		category: "craft-beverages",
		town: "McDade",
		address: "233 Edmonson Ranch Rd, McDade, TX 78650",
		lat: 30.2882,
		lng: -97.2345,
		founded: "McDade Vineyard",
		products: [
			"Texas Varietal Red & White Wines",
			"Vineyard Tastings & Flights",
			"Country Event Venue",
		],
		story: [
			"Tucked off Highway 290 in McDade, Rising Sun Vineyard showcases the viticultural side of Bastrop County, pairing quiet vineyard views with approachable Texas wines.",
			"Together with neighboring Yegua Creek Brewery on the same ranch property, it offers visitors both craft beer and local wine in a single country stop.",
		],
		highlights: [
			"Scenic vineyard setting in northern Bastrop County",
			"Offers wine tastings alongside craft beer on the shared 70-acre farm",
			"Popular weekend escape between Elgin and Giddings",
		],
		visiting: "Tasting room open weekends at 233 Edmonson Ranch Road in McDade.",
		image: "/images/bastrop-vineyard-wine.jpg",
		imageAlt: "Sun-drenched Texas vineyard rows and red wine resting on an oak barrel",
	},
	{
		slug: "red-rock-vineyards",
		name: "Red Rock Vineyards",
		tagline: "Estate Texas winemaking nestled in the quiet southern hills of Red Rock.",
		category: "craft-beverages",
		town: "Red Rock",
		address: "1455 Watterson Rd, Red Rock, TX 78662",
		lat: 29.9635,
		lng: -97.4488,
		website: "https://www.redrockvineyards.com",
		founded: "Southern Bastrop County",
		products: [
			"Estate-Grown Texas Wines",
			"Small-Batch Wine Flights",
			"Vineyard Weddings & Private Tastings",
		],
		story: [
			"South of Bastrop in the scenic community of Red Rock, Red Rock Vineyards cultivates Texas grapes and welcomes guests to unwind among rolling oaks and quiet pasture views.",
			"It highlights a lesser-known pocket of Bastrop County where agriculture, hospitality, and craft winemaking intersect.",
		],
		highlights: [
			"Located in the scenic southern Bastrop County community of Red Rock",
			"Small-batch Texas wines poured in a relaxed country tasting room",
			"Dedicated vineyard event and gathering space",
		],
		visiting: "Check website for tasting room hours and private event bookings in Red Rock.",
		image: "/images/bastrop-vineyard-wine.jpg",
		imageAlt: "Red Texas wine glasses on an oak barrel overlooking rolling vineyard hills",
	},
	{
		slug: "texas-coffee-works",
		name: "Texas Coffee Works",
		tagline: "Small-batch Bastrop coffee roaster donating proceeds toward Texas land conservation.",
		category: "craft-beverages",
		town: "Bastrop",
		address: "962 State Hwy 71, Unit 103, Bastrop, TX 78602",
		lat: 30.1074,
		lng: -97.3346,
		website: "https://www.texascoffeeworks.com",
		founded: "Bastrop Micro-Roaster",
		products: [
			"Small-Batch Roasted Whole Bean Coffee",
			"Single-Origin & House Espresso Blends",
			"Cold Brew & Wholesale Coffee Supply",
		],
		story: [
			"Roasting right in Bastrop, Texas Coffee Works sources ethically grown beans from sustainable farms and roasts them in precise micro-batches for maximum freshness.",
			"Beyond stocking local cafés across Bastrop County—including Bastrop Cafe—the roastery channels a share of its mission toward protecting Texas wildlife habitat and open land.",
		],
		highlights: [
			"Locally roasted in small batches right in Bastrop, Texas",
			"Supports Texas land conservation through every bag roasted",
			"Supplies beans to local Bastrop coffee shops and direct-to-home subscribers",
		],
		visiting: "Roastery and café located on State Hwy 71 in Bastrop; online bean shipping available.",
		image: "/images/bastrop-coffee-vineyard.jpg",
		imageAlt: "Freshly roasted whole coffee beans and ceramic coffee mug",
	},

	// ── 3. FARMS, RANCHES & HONEY ───────────────────────────────────────────
	{
		slug: "battle-family-farm",
		name: "Battle Family Farm",
		tagline: "Regenerative Bastrop farm raising pasture lamb, free-range eggs, and herbal soaps.",
		category: "farms-honey",
		town: "Bastrop",
		address: "Bastrop, TX (Available at Bastrop 1832 Farmers Market)",
		lat: 30.1325,
		lng: -97.3562,
		website: "https://www.battle-family-farm.com",
		founded: "Regenerative Family Farm",
		products: [
			"Pasture-Raised Lamb",
			"Organic-Fed Free-Range Eggs",
			"Seasonal Heirloom Fruits & Vegetables",
			"Handmade Lavender & Herbal Soaps & Body Oils",
		],
		story: [
			"Practicing organic and regenerative agriculture in Bastrop County, Battle Family Farm builds living soil while raising pasture-raised lamb, chickens, and seasonal produce.",
			"In addition to fresh food, the family crafts botanical body oils and small-batch herbal soaps—connecting directly with neighbors every weekend at local Bastrop and Smithville markets.",
		],
		highlights: [
			"Regenerative, organic-focused Bastrop County family operation",
			"Produces both pasture-raised proteins and handcrafted herbal bath goods",
			"Regular vendor at Bastrop 1832 Farmers Market",
		],
		visiting: "Shop their weekly table at the Bastrop 1832 Farmers Market or order directly online.",
		image: "/images/bastrop-ranch-produce.jpg",
		imageAlt: "Sunlit Bastrop County pasture with woven market baskets of fresh farm produce and eggs",
	},
	{
		slug: "5-n-farms",
		name: "5 N Farms",
		tagline: "All-natural grass-fed, grass-finished Bastrop County beef and seasonal farm produce.",
		category: "farms-honey",
		town: "Bastrop",
		address: "Bastrop County, TX (Available at Bastrop 1832 Farmers Market)",
		lat: 30.0885,
		lng: -97.2741,
		website: "https://www.bastrop1832farmersmarket.com",
		founded: "Local Cattle Ranch",
		products: [
			"100% Grass-Fed, Grass-Finished Beef",
			"Hormone- & Antibiotic-Free Steaks & Roasts",
			"Seasonal Farm Produce",
		],
		story: [
			"5 N Farms raises cattle the traditional Texas pasture way—completely free of added hormones or routine antibiotics, grazed on local Bastrop County grasses from start to finish.",
			"Families across the county rely on them for clean, traceable beef cuts purchased straight from the ranchers who raised them.",
		],
		highlights: [
			"100% grass-fed and grass-finished pastured cattle",
			"Zero added hormones or antibiotics",
			"Direct-to-consumer sales at local Bastrop County farmers markets",
		],
		visiting: "Available Saturdays at the Bastrop 1832 Farmers Market.",
		image: "/images/bastrop-ranch-produce.jpg",
		imageAlt: "Pasture-raised ranchland and fresh harvest in Central Texas",
	},
	{
		slug: "local-honey-bee-company",
		name: "Local Honey Bee Company",
		tagline: "Raw Bastrop County wildflower honey, beeswax candles, and reusable beeswax wraps.",
		category: "farms-honey",
		town: "Bastrop",
		address: "Bastrop, TX (Bastrop 1832 Farmers Market)",
		lat: 30.1148,
		lng: -97.3198,
		website: "https://www.bastrop1832farmersmarket.com",
		founded: "Bastrop Apiary",
		products: [
			"Raw Local Wildflower Honey",
			"Hand-Poured Beeswax Candles",
			"Reusable Beeswax Food Wraps",
			"Small-Batch Roasted Coffee",
		],
		story: [
			"Harvested from hives pollinating Bastrop County's wildflowers, pines, and riverbanks, Local Honey Bee Company bottles unfiltered raw honey prized by locals for both flavor and seasonal allergy relief.",
			"Nothing from the hive goes to waste—their golden beeswax is poured into clean-burning candles and pressed into eco-friendly reusable kitchen wraps.",
		],
		highlights: [
			"Pure, raw, unfiltered Bastrop County honey",
			"Handcrafted beeswax candles and sustainable food wraps",
			"Regular Bastrop 1832 Farmers Market producer alongside Lofty Pines Farm",
		],
		visiting: "Available Saturdays at the Bastrop 1832 Farmers Market (1302 Chestnut St).",
		image: "/images/bastrop-farms-honey.jpg",
		imageAlt: "Glass jars of raw golden Bastrop County wildflower honey and beeswax candles",
	},
	{
		slug: "bp-homestead",
		name: "BP Homestead",
		tagline: "Smithville family homestead crafting raw honey, jams, pickles, and wooden cutting boards.",
		category: "farms-honey",
		town: "Smithville",
		address: "Smithville, TX (Smithville & Bastrop Markets)",
		lat: 30.0176,
		lng: -97.1432,
		website: "https://www.smithvillemarket.com",
		founded: "Smithville Homestead",
		products: [
			"Raw Local Honey",
			"Home-Canned Jams, Jellies & Pickles",
			"Handcrafted Hardwood Cutting Boards",
			"Custom Wooden Kitchen Goods",
		],
		story: [
			"Embodying the self-reliant spirit of rural Bastrop County, BP Homestead blends kitchen preservation with fine woodworking right out of Smithville.",
			"Shoppers can pick up a jar of raw local honey and homemade pickles alongside a hand-finished cutting board built to last for generations.",
		],
		highlights: [
			"Combines small-batch pantry staples with custom woodworking",
			"Produces raw honey, canned jams, jellies, and pickled goods",
			"Regular maker at Smithville and Bastrop County community markets",
		],
		visiting: "Find BP Homestead at local Smithville and Bastrop County farmers markets.",
		image: "/images/bastrop-farms-honey.jpg",
		imageAlt: "Homestead raw honey, canned goods, and handcrafted wooden wares",
	},
	{
		slug: "headlong-farm",
		name: "Headlong Farm",
		tagline: "Small-scale Elgin family farm growing seasonal produce and pasture-raised goods.",
		category: "farms-honey",
		town: "Elgin",
		address: "Elgin, TX (Elgin TX Farmers' Market)",
		lat: 30.3612,
		lng: -97.3548,
		website: "https://www.elginfarmersmarket.com",
		founded: "Elgin Farmstead",
		products: [
			"Seasonal Vegetables & Greens",
			"Pasture-Raised Farm Eggs",
			"Homestead Produce & Herbs",
		],
		story: [
			"Located in the blackland-to-sandyloam countryside surrounding Elgin, Headlong Farm grows fresh, nutrient-dense produce tailored to Central Texas seasons.",
			"They help anchor Elgin's vibrant local food network, bringing farm-fresh harvests straight from the field to neighborhood tables.",
		],
		highlights: [
			"Independent Elgin-area farmstead supporting local food security",
			"Seasonal vegetables, herbs, and homestead staples",
			"Connects with shoppers through the Elgin Farmers' Market",
		],
		visiting: "Available locally at the Elgin Farmers' Market (109 Depot St, Veterans Memorial Park).",
		image: "/images/bastrop-ranch-produce.jpg",
		imageAlt: "Freshly harvested seasonal vegetables and eggs on a wooden farm fence",
	},
	{
		slug: "bastrop-1832-and-elgin-farmers-markets",
		name: "Bastrop 1832 & Elgin Farmers Markets",
		tagline: "Weekly county hubs uniting dozens of Bastrop County growers, bakers, and makers.",
		category: "farms-honey",
		town: "Bastrop",
		address: "1302 Chestnut St, Bastrop, TX 78602 & 109 Depot St, Elgin, TX 78621",
		lat: 30.1116,
		lng: -97.3125,
		website: "https://www.bastrop1832farmersmarket.com",
		founded: "Community Market Hubs",
		products: [
			"Seasonal Bastrop County Produce",
			"Grass-Fed Beef, Pork & Lamb",
			"Raw Honey, Sourdough & Preserves",
			"Handmade Soaps, Crafts & Plants",
		],
		story: [
			"If you want to experience dozens of Bastrop County makers in a single morning, the year-round Bastrop 1832 Farmers Market (Saturdays, 10 AM–2 PM on Chestnut Street) and the Elgin Farmers' Market at Veterans Memorial Park are the heartbeat of the county.",
			"Alongside downtown Bastrop's farm-to-table Store House Market & Eatery (813 Main St, partnered with Eden East Farm), these gathering places keep food dollars circulating right inside local communities.",
		],
		highlights: [
			"Bastrop 1832 Farmers Market runs year-round every Saturday (10 AM–2 PM)",
			"Elgin Farmers' Market gathers local producers at Veterans Memorial Park",
			"Direct-from-maker access to 30+ rotating county farms and artisans",
		],
		visiting: "Bastrop: Saturdays 10 AM–2 PM at 1302 Chestnut St. Elgin: Thursdays at 109 Depot St.",
		image: "/images/bastrop-farms-honey.jpg",
		imageAlt: "Farmers market table overflowing with local honey, produce, and candles",
	},

	// ── 4. BRICK & INDUSTRIAL MANUFACTURING ─────────────────────────────────
	{
		slug: "red-river-brick",
		name: "Red River Brick (Elgin Plant)",
		tagline: "Carrying forward Elgin's 150-year legacy as the Brick Capital of the Southwest.",
		category: "brick-manufacturing",
		town: "Elgin",
		address: "506 Hwy 290 E, Elgin, TX 78621",
		lat: 30.3471,
		lng: -97.3598,
		website: "https://www.redriverbrick.com",
		founded: "Elgin Clay Heritage",
		products: [
			"Elgin Texas Collection Clay Brick",
			"Structural & Architectural Face Brick",
			"Commercial & Residential Masonry",
		],
		story: [
			"Elgin's rich Wilcox Group clay deposits literally built Texas—historic local kilns like Elgin-Butler Brick fired bricks for the Texas State Capitol and landmarks across the University of Texas at Austin.",
			"Today, Red River Brick (a General Shale subsidiary) continues that proud industrial heritage right on Highway 290 East in Elgin, producing durable fired clay bricks used across the Southwest.",
		],
		highlights: [
			"Active structural clay brick plant in Elgin, Texas",
			"Produces the signature Elgin Texas Collection",
			"Continues the legacy of historic Elgin-Butler Brickworks",
		],
		visiting: "Industrial plant & distribution yard at 506 Hwy 290 E, Elgin.",
		image: "/images/elgin-brick-manufacturing.jpg",
		imageAlt: "Freshly fired terracotta and red clay bricks stacked in Elgin, Texas",
		featured: true,
	},
	{
		slug: "carr-lane-manufacturing",
		name: "Carr Lane Manufacturing",
		tagline: "World-class industrial tooling components and precision parts manufactured in Elgin.",
		category: "brick-manufacturing",
		town: "Elgin",
		address: "509 Innovation Way, Elgin, TX 78621",
		lat: 30.3549,
		lng: -97.3455,
		website: "https://www.carrlane.com",
		founded: "Elgin Business Park",
		products: [
			"Jig & Fixture Tooling Components",
			"Toggle Clamps & Drill Bushings",
			"Precision Alignment Pins & Hoist Rings",
		],
		story: [
			"Anchoring Elgin's modern Innovation Way industrial park, Carr Lane Manufacturing produces precision tooling components relied upon by aerospace, automotive, and machine shops around the globe.",
			"Their Elgin expansion underscores how Bastrop County pairs small-town character with high-precision American manufacturing.",
		],
		highlights: [
			"Major tooling and industrial component plant in Elgin Business Park",
			"Supplies critical workholding hardware to global manufacturers",
			"Key high-skill manufacturing employer in Bastrop County",
		],
		visiting: "Industrial manufacturing facility at 509 Innovation Way, Elgin.",
		image: "/images/elgin-brick-manufacturing.jpg",
		imageAlt: "Precision machined steel components and gears on a manufacturing bench",
	},
	{
		slug: "yerico-and-sykes-manufacturing",
		name: "Yerico Manufacturing & Sykes Industries",
		tagline: "Precision metalworking and custom industrial fabrication thriving in Elgin.",
		category: "brick-manufacturing",
		town: "Elgin",
		address: "619 Mogonye Ln & 501 Innovation Way, Elgin, TX 78621",
		lat: 30.3564,
		lng: -97.3489,
		website: "https://www.yericomfg.com",
		founded: "Elgin Industrial Corridor",
		products: [
			"Precision CNC Machined Parts",
			"Custom Metal Fabrication",
			"Industrial Assemblies & Components",
		],
		story: [
			"Together, Yerico Manufacturing (on Mogonye Lane) and Sykes Industries (on Innovation Way) form the backbone of Elgin's precision metalworking and industrial fabrication cluster.",
			"Supported by the Elgin Economic Development Corporation, these shops produce exacting metal parts and assemblies serving Central Texas industry and nationwide supply chains.",
		],
		highlights: [
			"Precision machining and industrial metal fabrication in Elgin",
			"Located within Elgin's growing Highway 290 business park corridor",
			"Supports Central Texas aerospace, energy, and industrial supply chains",
		],
		visiting: "B2B manufacturing facilities in Elgin; contact directly for fabrication inquiries.",
		image: "/images/elgin-brick-manufacturing.jpg",
		imageAlt: "Machined steel parts and calipers inside an Elgin manufacturing shop",
	},
	{
		slug: "spiradrill",
		name: "Spiradrill",
		tagline: "Heavy-duty foundation drilling rigs engineered and assembled in Smithville.",
		category: "brick-manufacturing",
		town: "Smithville",
		address: "112 FM 153, Smithville, TX 78957",
		lat: 30.0159,
		lng: -97.1478,
		website: "https://www.spiradrill.net",
		founded: "Smithville Heavy Equipment",
		products: [
			"Utility & Foundation Drilling Rigs",
			"Custom Truck- & Track-Mounted Drills",
			"Replacement Parts & Heavy Fabrication",
		],
		story: [
			"Just off FM 153 in Smithville, Spiradrill builds rugged, heavy-duty rotary drilling rigs used for utility transmission poles, commercial foundations, and major infrastructure projects across North America.",
			"Each rig showcases heavy Texas steel craftsmanship—engineered, welded, and assembled right in eastern Bastrop County.",
		],
		highlights: [
			"Designs and manufactures heavy drilling machinery in Smithville",
			"Rigs power utility and foundation construction nationwide",
			"Longstanding skilled-trades employer in Smithville",
		],
		visiting: "Manufacturing plant on FM 153 in Smithville; commercial inquiries by appointment.",
		image: "/images/bastrop-tunnel-machinery.jpg",
		imageAlt: "Heavy precision-engineered steel drilling and tunneling machinery inside a Texas plant",
	},
	{
		slug: "ls-electric-america",
		name: "LS Electric America (Bastrop Campus)",
		tagline: "High-tech North American production facility for grid power and switchgear solutions.",
		category: "brick-manufacturing",
		town: "Bastrop",
		address: "409 Technology Dr, Bastrop, TX 78602",
		lat: 30.1205,
		lng: -97.2874,
		website: "https://www.lselectricamerica.com",
		founded: "Bastrop Tech Campus",
		products: [
			"Industrial Power Switchgear",
			"Grid Automation & Distribution Panels",
			"Data Center Electrical Infrastructure",
		],
		story: [
			"LS Electric America chose Bastrop for its flagship North American production facility and technical center on Technology Drive—building critical electrical distribution and automation equipment.",
			"As Central Texas surges with manufacturing and data center infrastructure, the power gear keeping facilities online is increasingly assembled right here in Bastrop.",
		],
		highlights: [
			"Major electrical power equipment manufacturing and engineering campus",
			"Located in Bastrop's Technology Drive industrial hub",
			"Produces power distribution systems serving North American infrastructure",
		],
		visiting: "Commercial manufacturing campus at 409 Technology Dr, Bastrop.",
		image: "/images/bastrop-tunnel-machinery.jpg",
		imageAlt: "Modern industrial engineering and manufacturing plant in Bastrop, Texas",
	},

	// ── 5. AEROSPACE, DEEP TECH & BIOTECH ───────────────────────────────────
	{
		slug: "spacex-starlink-bastrop",
		name: "SpaceX — Starlink & Gigasat Campus",
		tagline: "Massive Bastrop manufacturing hub producing Starlink terminals, PCBs, and satellite hardware.",
		category: "aerospace-tech",
		town: "Bastrop",
		address: "858 FM 1209, Bastrop, TX 78602",
		lat: 30.1458,
		lng: -97.3924,
		website: "https://www.starlink.com",
		founded: "FM 1209 Campus",
		products: [
			"Starlink Satellite Internet Terminals",
			"High-Volume Printed Circuit Boards (PCBs)",
			"Next-Gen Satellite & Solar Hardware",
		],
		story: [
			"Along FM 1209 just northwest of downtown Bastrop, SpaceX operates one of the most ambitious high-tech manufacturing complexes in the United States—producing millions of Starlink user terminals that connect remote communities worldwide.",
			"With one of the largest printed circuit board (PCB) factories in the country and rapid expansion into satellite and solar-cell production, cutting-edge space hardware is literally Made in Bastrop County.",
		],
		highlights: [
			"Primary U.S. manufacturing hub for Starlink satellite internet kits",
			"One of the largest printed circuit board (PCB) production footprints in America",
			"Expanding into next-generation satellite and solar manufacturing lines",
		],
		visiting: "Private aerospace manufacturing campus along FM 1209 (public visitors can stop by nearby Hyperloop Plaza).",
		image: "/images/bastrop-aerospace-tech.jpg",
		imageAlt: "Modern aerospace and satellite hardware cleanroom nestled among Bastrop pines",
		featured: true,
	},
	{
		slug: "the-boring-company",
		name: "The Boring Company",
		tagline: "Corporate headquarters and factory engineering Prufrock tunnel boring machines in Bastrop.",
		category: "aerospace-tech",
		town: "Bastrop",
		address: "858 FM 1209, Bastrop, TX 78602",
		lat: 30.1421,
		lng: -97.3879,
		website: "https://www.boringcompany.com",
		founded: "Bastrop HQ & R&D",
		products: [
			"Prufrock Tunnel Boring Machines (TBMs)",
			"Automated Zero-People-In-Tunnel Systems",
			"Precast Tunnel Liner Segments",
		],
		story: [
			"Headquartered along FM 1209 in Bastrop, The Boring Company designs, machines, and assembles its massive Prufrock tunnel boring machines almost entirely in-house.",
			"The Bastrop campus also features active R&D test tunnels used to pioneer rapid, automated underground transit excavation before machines deploy to cities across the country.",
		],
		highlights: [
			"Global headquarters and primary TBM manufacturing site in Bastrop",
			"Engineers and builds Prufrock-series tunnel boring machines in-house",
			"Features live R&D test tunnels and community-facing Hyperloop Plaza",
		],
		visiting: "Private R&D campus on FM 1209; neighboring Hyperloop Plaza offers public dining and retail.",
		image: "/images/bastrop-tunnel-machinery.jpg",
		imageAlt: "Precision-engineered steel tunnel boring machine cutterhead inside a Texas manufacturing bay",
	},
	{
		slug: "acutronic-bastrop",
		name: "Acutronic (Turbine Operations)",
		tagline: "Precision jet engine and micro-turbine manufacturing established in Bastrop.",
		category: "aerospace-tech",
		town: "Bastrop",
		address: "Bastrop Business & Industrial Park, Bastrop, TX 78602",
		lat: 30.1191,
		lng: -97.2952,
		website: "https://www.acutronic.com",
		founded: "Texas Aerospace Expansion",
		products: [
			"Micro-Turbine Jet Engines",
			"Aerospace Propulsion Components",
			"Precision Motion & Test Hardware",
		],
		story: [
			"Adding another dimension to Bastrop's aerospace corridor, Acutronic established its first Texas jet-engine and micro-turbine manufacturing presence in partnership with the Bastrop Economic Development Corporation.",
			"Their specialized propulsion systems support next-generation unmanned aircraft and defense aerospace applications.",
		],
		highlights: [
			"Acutronic's first Texas turbine manufacturing operation",
			"Produces precision micro-turbine jet propulsion systems",
			"Strengthens Bastrop's growing aerospace engineering ecosystem",
		],
		visiting: "Commercial aerospace facility (not open for public walk-ins).",
		image: "/images/bastrop-aerospace-tech.jpg",
		imageAlt: "Precision aerospace engineering facility in Bastrop, Texas",
	},
	{
		slug: "texas-original",
		name: "Texas Original",
		tagline: "Texas's largest medical cannabis cultivation and lab facility headquartered on FM 969.",
		category: "aerospace-tech",
		town: "Bastrop",
		address: "176 FM 969, Bastrop, TX 78602",
		lat: 30.1304,
		lng: -97.3502,
		website: "https://www.texasoriginal.com",
		founded: "75,000 sq ft Campus",
		products: [
			"Medical-Grade Cannabis Tinctures",
			"Gummies & Precision-Dosed Lozenges",
			"Lab-Tested Compassionate Use Medicine",
		],
		story: [
			"Operating a state-of-the-art 75,000-square-foot greenhouse and pharmaceutical-grade extraction facility on FM 969, Texas Original cultivates and manufactures medical cannabis products for patients across the state under the Texas Compassionate Use Program.",
			"From seed to lab-tested bottle, the entire production lifecycle happens right inside Bastrop County.",
		],
		highlights: [
			"75,000 sq ft cultivation, lab, and headquarters campus in Bastrop",
			"Largest medical cannabis production facility in Texas",
			"Serves registered Texas patients statewide via prescription fulfillment",
		],
		visiting: "Secure medical cultivation & production campus on FM 969 (prescription pickup locations statewide).",
		image: "/images/bastrop-aerospace-tech.jpg",
		imageAlt: "State-of-the-art greenhouse and precision biotech production facility in Bastrop",
	},

	// ── 6. ARTS, CRAFTS & WESTERN GOODS ─────────────────────────────────────
	{
		slug: "texas-boot-company",
		name: "Texas Boot Company",
		tagline: "Bastrop's destination for handmade cowboy boots, exotic leathers, and Western wear.",
		category: "arts-western",
		town: "Bastrop",
		address: "733 Old Austin Hwy, Bastrop, TX 78602",
		lat: 30.1066,
		lng: -97.3389,
		website: "https://www.texasbootcompany.com",
		founded: "Bastrop Western Outfitter",
		products: [
			"Handmade & Exotic Leather Cowboy Boots",
			"Western Hats & Custom Shaping",
			"Tooled Leather Belts & Accessories",
			"Ranch & Rodeo Apparel",
		],
		story: [
			"Just off Highway 71 on Old Austin Highway, Texas Boot Company is one of Central Texas's premier outfitters for classic and exotic handcrafted cowboy boots, fine Western hats, and rugged ranch wear.",
			"Customers travel from across the region for expert boot fitting, custom leather styling, and authentic Texas craftsmanship.",
		],
		highlights: [
			"Premier Central Texas destination for handmade and exotic cowboy boots",
			"Vast curated showroom on Old Austin Highway in Bastrop",
			"Offers Western hats, leather goods, and authentic ranch apparel",
		],
		visiting: "Showroom open daily at 733 Old Austin Hwy, Bastrop.",
		image: "/images/bastrop-arts-western.jpg",
		imageAlt: "Handcrafted stitched leather cowboy boots and artisan crafts",
	},
	{
		slug: "lost-pines-art-center",
		name: "Lost Pines Art Center",
		tagline: "Bastrop's premier visual arts campus showcasing local pottery, glass, woodwork, and fine art.",
		category: "arts-western",
		town: "Bastrop",
		address: "1204 Chestnut St, Bastrop, TX 78602",
		lat: 30.1111,
		lng: -97.3139,
		website: "https://www.lostpinesartcenter.org",
		founded: "Bastrop Arts Anchor",
		products: [
			"Original Regional Paintings & Sculpture",
			"Hand-Thrown Ceramics & Glass Art",
			"Artisan Woodwork & Jewelry",
			"Hands-On Maker Classes & Silo Gallery",
		],
		story: [
			"Built on the historic Powell Cotton Seed Mill site on Chestnut Street—complete with iconic converted grain silos—the Lost Pines Art Center anchors Bastrop's vibrant visual arts community.",
			"Its galleries showcase original works created by Bastrop County painters, potters, woodturners, and glassblowers, while workshops pass traditional craft skills to the next generation.",
		],
		highlights: [
			"11,500+ sq ft art center featuring the signature Silo Gallery",
			"Showcases works made by Bastrop County and Central Texas artists",
			"Hosts First Friday Art Walks, pottery classes, and maker workshops",
		],
		visiting: "Open weekly at 1204 Chestnut Street, steps from the Bastrop 1832 Farmers Market.",
		image: "/images/bastrop-arts-western.jpg",
		imageAlt: "Handmade stoneware pottery, carved Texas wood, and regional fine art",
		featured: true,
	},
	{
		slug: "mary-nichols-art-center-lpaa",
		name: "Lost Pines Artisans Alliance & Mary Nichols Art Center",
		tagline: "Smithville's creative hub for local ceramics, painting, sculpture, and studio workshops.",
		category: "arts-western",
		town: "Smithville",
		address: "301 Burleson St, Smithville, TX 78957",
		lat: 30.0079,
		lng: -97.1574,
		website: "https://www.lostpinesartisansalliance.org",
		founded: "Smithville Arts Collective",
		products: [
			"Original Fine Art & Mixed Media",
			"Hand-Built & Wheel-Thrown Ceramics",
			"Local Sculpture & Photography",
			"Community Art Classes & Exhibitions",
		],
		story: [
			"Located inside the Mary Nichols Art Center on Burleson Street, the Lost Pines Artisans Alliance nurtures and exhibits the rich community of painters, ceramicists, and sculptors living in Smithville and across Bastrop County.",
			"Along with neighboring Smithville Creative Arts' adaptive reuse of a historic livery stable into maker studios, LPAA keeps handcrafted art accessible and thriving.",
		],
		highlights: [
			"Community gallery and teaching studio in historic Smithville",
			"Exhibits original work by Bastrop County painters, potters, and sculptors",
			"Part of Smithville's growing walkable arts and studio district",
		],
		visiting: "Gallery open weekly at 301 Burleson Street in downtown Smithville.",
		image: "/images/smithville-pottery-woodshop.jpg",
		imageAlt: "Ceramicist hands shaping clay on a pottery wheel in a sunlit Smithville studio",
	},
	{
		slug: "mosaic-art-and-home",
		name: "Mosaic Art & Home",
		tagline: "Eclectic Smithville Main Street gallery showcasing artisan furniture, pottery, and prints.",
		category: "arts-western",
		town: "Smithville",
		address: "218 Main St, Smithville, TX 78957",
		lat: 30.0085,
		lng: -97.1586,
		founded: "Smithville Main Street",
		products: [
			"Handcrafted Artisan Furniture",
			"Regional Pottery & Ceramics",
			"Original Paintings & Prints",
			"One-of-a-Kind Handcrafted Decor",
		],
		story: [
			"Born out of Smithville's collaborative maker spirit, Mosaic Art & Home brings together colorful handcrafted furniture, local pottery, and original artwork under one Main Street roof.",
			"Every corner reflects the quirky, independent craftsmanship that has turned downtown Smithville into a beloved day-trip destination for collectors.",
		],
		highlights: [
			"Features handcrafted artisan furniture alongside local pottery and fine art",
			"Located in the heart of historic downtown Smithville",
			"Supports independent Central Texas studio makers",
		],
		visiting: "Walk-in gallery and shop at 218 Main Street, Smithville.",
		image: "/images/smithville-pottery-woodshop.jpg",
		imageAlt: "Handcrafted Texas wood furniture and stoneware pottery inside an artisan studio",
	},

	// ── 7. FILM STUDIOS & LOCAL SERVICES ────────────────────────────────────
	{
		slug: "204-texas-film-studio",
		name: "204 Texas (Line 204 Studios)",
		tagline: "Expansive Bastrop film and television studio complex with soundstages and set mills.",
		category: "film-trades",
		town: "Bastrop",
		address: "West of Lovers Ln, Bastrop, TX 78602",
		lat: 30.1018,
		lng: -97.3022,
		website: "https://www.filmbastropcounty.com",
		founded: "Film Friendly Texas",
		products: [
			"Feature Film & Episodic Soundstages",
			"On-Site Carpentry & Set Fabrication Mills",
			"Production Warehouses & Equipment Support",
		],
		story: [
			"Bastrop County has been the backdrop for iconic Texas cinema for decades—from *Hope Floats* in Smithville to major streaming series—and 204 Texas is scaling that legacy with a sprawling ~600-acre studio development in Bastrop.",
			"With purpose-built soundstages and mill spaces for local carpenters, welders, and set designers, major motion pictures are increasingly built from the ground up in Bastrop County.",
		],
		highlights: [
			"~600-acre studio complex bringing full-scale film infrastructure to Bastrop",
			"Dedicated mill spaces for local set carpentry and scenic fabrication",
			"Backed by Bastrop County's Film Friendly Texas designation",
		],
		visiting: "Commercial production studio campus; production bookings via Film Bastrop County.",
		image: "/images/bastrop-film-welding.jpg",
		imageAlt: "Cinematic studio lighting and custom fabrication workshop in Bastrop County",
	},
	{
		slug: "spiderwood-studios",
		name: "Spiderwood Studios",
		tagline: "152-acre Elgin film, TV, and virtual-production studio campus with soundstages and backlot.",
		category: "film-trades",
		town: "Elgin",
		address: "140 Utley Rd, Elgin, TX 78621",
		lat: 30.2528,
		lng: -97.3905,
		website: "https://www.spiderwoodstudios969.com",
		founded: "Est. 2009",
		products: [
			"Soundstage & Virtual LED Volume Production",
			"152-Acre Natural Texas Backlot",
			"Commercial, Music Video & Feature Production",
		],
		story: [
			"Tucked on 152 scenic acres along Utley Road outside Elgin, Spiderwood Studios has been a creative powerhouse in Bastrop County since 2009.",
			"Combining soundstages and digital volume technology with rolling Texas pastures, creeks, and woodland trails, Spiderwood enables filmmakers to shoot almost any scene without leaving the county.",
		],
		highlights: [
			"152-acre Bastrop County studio campus operating since 2009",
			"Features soundstages, LED volume production, and diverse natural backlots",
			"Hosts feature films, commercials, music videos, and indie productions",
		],
		visiting: "Private production campus at 140 Utley Road, Elgin; bookings by appointment.",
		image: "/images/bastrop-film-welding.jpg",
		imageAlt: "Warm cinema lights illuminating a Bastrop County studio and fabrication set",
	},
	{
		slug: "bastrop-custom-welding-and-fabrication",
		name: "Bastrop Custom Welding & Metal Fabrication",
		tagline: "Skilled county metalworkers building custom ranch gates, structural steel, and scenic pieces.",
		category: "film-trades",
		town: "Bastrop",
		address: "Bastrop & County-Wide Mobile Service, TX 78602",
		lat: 30.1041,
		lng: -97.3168,
		website: "https://www.bastropweldingcompany.com",
		founded: "Local Skilled Trades",
		products: [
			"Custom Texas Ranch Entrance Gates",
			"Structural Steel & Barn Fabrication",
			"Mobile Welding & Heavy Equipment Repair",
			"Architectural & Scenic Metalwork",
		],
		story: [
			"Across Bastrop County's ranches, downtown storefronts, and growing studio sets, local welding and fabrication shops (including Cornerstone Welding and independent county metalworkers) keep Texas ironwork alive.",
			"From custom star-crested ranch gates and pipe fencing to structural steel beams and custom film-set props, these craftspeople turn raw steel into lasting local landmarks.",
		],
		highlights: [
			"Custom ranch gates, ornamental ironwork, and structural steel",
			"Serves homeowners, working ranches, builders, and local film crews",
			"Mobile and in-shop fabrication available county-wide",
		],
		visiting: "Service-based fabrication across Bastrop, Elgin, Smithville, and Cedar Creek.",
		image: "/images/bastrop-film-welding.jpg",
		imageAlt: "Golden sparks flying as a Texas welder fabricates a custom steel ranch gate",
	},
];

export const CATEGORY_MAP: Record<CategorySlug, CategoryInfo> = Object.fromEntries(
	CATEGORIES.map((c) => [c.slug, c])
) as Record<CategorySlug, CategoryInfo>;

export function getCategory(slug: CategorySlug): CategoryInfo {
	return CATEGORY_MAP[slug];
}

export function getMakersByCategory(slug: CategorySlug): Maker[] {
	return MAKERS.filter((m) => m.category === slug);
}

export function getMakersByTown(town: TownName): Maker[] {
	return MAKERS.filter((m) => m.town === town);
}

export function getMakerBySlug(slug: string): Maker | undefined {
	return MAKERS.find((m) => m.slug === slug);
}
