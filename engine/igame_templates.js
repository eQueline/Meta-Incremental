const UPGRADES = {
	"l_ap": {
		name_desc: [
			["Auto-prestige layer 1", "Automate that before it becomes a chore."],
			["Auto-prestige layer 2", "Obviously i need that, too."],
			["Auto-prestige layer 3", "Almost there."],
			["Auto-prestige layer 4", "Wait, there's more?"],
			["Auto-prestige layer 5", "Surely the last one..."],
			["Auto-prestige layer 6", "...It was not."],
			["Auto-prestige layer 7", "This is becoming ridiculous."],
			["Auto-prestige layer 8", "Another one."],
			["Auto-prestige layer 9", "And another one."],
			["Auto-prestige layer 10", "it dont stop."],
			["Auto-prestige layer 11", "Digging down."],
			["Auto-prestige layer 12", "At this point i'm just watching"],
		],
		eff_desc: "Layer will prestige automatically.",
	},
	"fg": {
		name_desc: [
			["Launch tutorial", "Should not have skipped that, i guess."],
			["Switch to scientific notation", "Why wasn't that the default option?"],
			["Learn shortcuts", "My keys are hot now."],
			["Study achievements", "Technically not Meta-gaming."],
		],
		eff_desc: "Increase Familiarity gain x%%.<br><b>Retroactive</b>",
		band: [1.35, 0.05]
	},
	"bdr": {
		name_desc: [
			["Refresh the page", "Oh there was an update, neat."],
			["Enable the news ticker", "Those are HILARIOUS!"],
			["Toggle dark mode", "My eyes!"],
			["Stare at the progress bar", "It's moving... Slowly..."],
		],
		eff_desc: "Reduce Boredom gain x%%.<br><b>Retroactive</b>",
		band: [1.2, 0.025]
	},
	"spd": {
		name_desc: [
			["Hold down the spacebar", "Oldest trick in the book."],
			["Enter gift codes", "A welcome bonus."],
			["Close other tabs", "More RAM, more speed."],
			["Read the wiki", "The optimal strategy changed. Again."],
		],
		eff_desc: "Increase all speed x%%.",
		band: [1.3, 0.05]
	},
	"off": {
		name_desc: [
			["Automation upgrades", "It plays itself. As it should."],
			["Set an alarm", "Checking back at optimal time."],
			["Offline achievements", "You unlocked: \"Wasn't Even Here\"."],
			["Change system time", "Nobody will notice."]
		],
		eff_desc: "Faster idle spending x%%.",
		band: [1.6, 0.4]
	}
}

const GENRES = ["Simulator", "Idle", "Incremental", "Tycoon", "Roguelite"];
/*
Simulator	Low layer count		medium requirement		tame idle speed					balanced upgrades			Fast, Mastery farm
Idle		Medium layer count	medium-low requirement	bonuses to idle speed and bank	same with upgrades			Medium Boredom farm
Incremental	Big layer count		rising requirements		slight bias towards idle		more different upgrades		Medium Curiosity farm
Tycoon		Medium layer count	higher requirements		slight bias towards active
Roguelite	few layers			high requirements 		no idle							more active upgrades
*/
const NAME_PREFIX = ["Last", "Amazing", "Random", "Galaxy", "Underground", "One More", "Space", "Hyper", "Ghost", "Way of", "Relics of", "Super", "Eternal", "Theory of"];
const NAME_MIDDLE = ["Tower", "Animals", "Light", "Darkness", "Time", "Solar", "Automation", "Progress", "Magic", "Matter", "Antimatter", "City", "Factory", "Adventure", "Dice"];
const NAME_SUFFIX = {
	Idle: ["Idle", "Idling", "Progression", "Research", "Grinder", "Mining"],
	Incremental: ["Incremental", "Dimensions", "Layers", "Levels", "Ascending", "Progression", "Evolutions", "Tree"],
	Tycoon: ["Tycoon", "Evolution", "Life", "Inc.", "Industries", "Emperor", "Kingdom", "Business"],
	Roguelite: ["Rogue", "Deckbuilding", "Survivor", "Adventure", "Lootboxes", "Loop", "Dungeon", "Loops"],
	Simulator: ["Simulator", "Clicker", "RPG", "Hero", "Battles", "Factory", "Craft", "Merge"],
}
function getRandomName(genre=null) {
	if (genre == null)
		genre = GENRES[Math.floor(Math.random() * GENRES.length)];
	let name = [
		NAME_PREFIX[Math.floor(Math.random() * NAME_PREFIX.length)],
		NAME_MIDDLE[Math.floor(Math.random() * NAME_MIDDLE.length)],
		NAME_SUFFIX[genre][Math.floor(Math.random() * NAME_SUFFIX[genre].length)]
	];
	if (Math.random() < 0.25) name.shift();
	return name.join(" ");
}

const GENRE_TEMPLATES = {
	Simulator: {
		activeSpeed: [4, 0.25],
		idleSpeed: [2, 0.125],
		idleSpeedRatio: [2.0, 0.1],
		stepProgress: [16.4, 1.4],
		layers: [4.3, 0.4],
		layerStart: [4.5, 0.4],
		layerStep: [3.3, 0.8],
//		layerSpeedStart: [0.065, 0.0025],
//		layerSpeedStep: [2.2, 0.075], // quadratic
        layerSpeed: [0.15, 0.25, 0.4, 0.8, 1.2],
		layerBonus: [1.2, 1.6, 2, 2.75, 4],
		layerFamiliarity: [2, 10, 75, 2500, 30000, 150000, 1000000, 6000000, 50000000],
		layerCuriosity: [1, 3, 8, 20, 60, 200],
		curiosityMult: 0.2,
		boredomMult: [0.0025, 0.0005],
		boredomCap: 50,
		idleThreshold: 15,
		idleBankRatio: [0.85, 0.05],
		idleStart: 0.0,
		upgrades: ["fg", "spd", "bdr"],
		upgradeAnchors: [0.1, 0.3, 0.6],
	},
	Idle: {
		activeSpeed: [3.15, 0.05],
		idleSpeed: [4.5, 0.1],
		idleSpeedRatio: [3.5, 0.15],
		stepProgress: [15.6, 1.2],
		layers: [5.2, 0.5],
		layerStart: [6.9, 0.85],
		layerStep: [1.5, 0.3],
//		layerSpeedStart: [0.065, 0.0025],
//		layerSpeedStep: [2.75, 0.025], // quadratic
        layerSpeed: [0.075, 0.15, 0.45, 0.8, 1.2, 1.5],
		layerBonus: [1.15, 1.30, 2.25, 3.0, 4.0, 5.0],
		layerFamiliarity: [4, 24, 120, 500, 3000, 22500, 100000],
		layerCuriosity: [1, 4, 9, 16, 25, 36, 49],
		curiosityMult: 0.3,
		boredomMult: [0.004, 0.0005],
		boredomCap: 115,
		idleThreshold: 30,
		idleBankRatio: [1.35, 0.025],
		idleStart: 0.0,
		upgrades: ["fg", "spd", "bdr", "off"],
		upgradeAnchors: [0.15, 0.35, 0.65],
	},
	Incremental: {
		activeSpeed: [4.5, 0.1],
		idleSpeed: [3.15, 0.055],
		idleSpeedRatio: [2.75, 0.075],
		stepProgress: [18.75, 1.45],
		layers: [5.35, 0.6],
		layerStart: [5.4, 0.25],
		layerStep: [1.75, 0.4],
//		layerSpeedStart: [0.06, 0.003],
//		layerSpeedStep: [2.1, 0.075], // quadratic
        layerSpeed: [0.2, 0.4, 0.7, 1.1, 1.6, 2.25, 3.0, 4.0],
		layerBonus: [1.2, 1.4, 1.6, 1.9, 2.3, 3, 5, 10, 25],
		layerFamiliarity: [1.5, 4, 16, 64, 256, 1024, 4096, 16384, 65536, 262144, 1048576],
		layerCuriosity: [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048],
		curiosityMult: 0.3,
		boredomMult: [0.0018, 0.0003],
		boredomCap: 65,
		idleThreshold: 25,
		idleBankRatio: [1.1, 0.04],
		idleStart: 0.0,
		upgrades: ["fg", "spd", "bdr", "off"],
		upgradeAnchors: [0.25, 0.6, 1.0],
	},
	Tycoon: {
		activeSpeed: [5.5, 0.15],
		idleSpeed: [2.5, 0.05],
		idleSpeedRatio: [1.5, 0.05],
		stepProgress: [21.0, 1.6],
		layers: [4.4, 0.5],
		layerStart: [10.2, 0.5],
		layerStep: [0.3, 0.6],
//		layerSpeedStart: [0.06, 0.0025],
//		layerSpeedStep: [2.4, 0.05], // quadratic
        layerSpeed: [0.15, 0.25, 0.4, 0.6, 0.9],
		layerBonus: [1.25, 1.75, 2.5, 4.0, 8.0],
		layerFamiliarity: [3, 30, 300, 3000, 30000],
		layerCuriosity: [2.5, 5, 10, 20, 40],
		curiosityMult: 0.2,
		boredomMult: [0.0015, 0.00025],
		boredomCap: 80,
		idleThreshold: 10,
		idleBankRatio: [0.6, 0.05],
		idleStart: 0.0,
		upgrades: ["fg", "spd", "bdr"],
		upgradeAnchors: [0.15, 0.35, 0.75],
	},
	Roguelite: {
		activeSpeed: [3.0, 0.15],
		idleSpeed: [0, 0],
		idleSpeedRatio: [0, 0],
		stepProgress: [60.0, 5.0],
		layers: [3, 0],
		layerStart: [26.7, 2.5],
		layerStep: [-3.4, 2.2],
//		layerSpeedStart: [0.19, 0.005],
//		layerSpeedStep: [2.05, 0.025], // quadratic
        layerSpeed: [0.15, 0.2, 0.35],
		layerBonus: [1.15, 1.3, 1.9],
		layerFamiliarity: [5, 15, 100],
		layerCuriosity: [1, 15, 100],
		curiosityMult: 0.5,
		boredomMult: [0.000275, 0.000015],
		boredomCap: 60,
		idleThreshold: 1,
		idleBankRatio: [0, 0],
		idleStart: 0.0,
		upgrades: ["fg", "spd", "bdr"],
		upgradeAnchors: [0.05, 0.25, 0.7],
	},
}