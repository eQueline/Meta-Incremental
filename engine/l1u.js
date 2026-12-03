// Burn idle time faster
const BOREDOM_UPGRADES = {
	"b_s": {
		name_desc: [["Stopwatch", "Bingeing was probably not a good idea."]],
		eff_desc: "Unlock Automation tab.",
		cost: [40],
	},
	"b_scp": {
		name_desc: [["Source code peek", "What does that one do?"]],
		eff_desc: "Reveal values of game prestige multipliers in Details tab.",
		cost: [50],
	},
	"b_ss": {
		name_desc: [["Save-scum", "That RNG is outrageous!"]],
		eff_desc: "+20 bonus to Boredom cap for future games.",
		cost: [150, 500, 1500],
	},
	"b_dte": {
		name_desc: [["DevTools Exploit", "Let's speed things up a bit."]],
		eff_desc: "Increase Curiosity gain x%% for future games.",
		band: [1.25, 0],
		cost: [150, 400, 1500],
	},
	"b_mc": {
		name_desc: [["Modding community", "Modding is not cheating! Supposedly..."]],
		eff_desc: "Increase Familiarity gain x%% for future games.",
		band: [1.3, 0],
		cost: [200, 750, 2500],
	},
	"b_ac": {
		name_desc: [["Autoclicker", "Bored of those upgrades already."]],
		eff_desc: "Unlock Familiarity upgrades automation.",
		cost: [400],
	},
	"b_tbd1": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
	"b_tbd2": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
	"b_tbd3": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
	"b_tbd4": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
	"b_tbd5": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
	"b_tbd6": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
}

// mastery upgrade
const CURIOSITY_UPGRADES = {
	"c_igr": {
		name_desc: [["Incremental Games Reddit", "There's a couple interesting ones there."]],
		eff_desc: "+1 Game slot<br><i>Unlock: Finished Idle</i>",
		lock: true,
		cost: [65, 400, 1200],
	},
	"c_sc": {
		name_desc: [["Steam curators", "Why search when someone already have?"]],
		eff_desc: "+1 Discovery choice.<br><i>Unlock: Finished Roguelite</i>",
		lock: true,
		cost: [100, 800, 6000],
	},
	"c_gl": {
		name_desc: [["Googology lecture", "My new favourite notation."]],
		eff_desc: "Decrease Boredom gain x%% for future games.<br><i>Unlock: Finished Incremental</i>",
		lock: true,
		band: [1.4, 0],
		cost: [125, 750, 5000],
	},
	"c_wl": {
		name_desc: [["Watch letsplays", "I'm not afraid of spoilers."]],
		eff_desc: "Show more info about games on discovery.<br><i>Unlock: Finished Tycoon</i>",
		lock: true,
		cost: [130],
	},
	"c_cf": {
		name_desc: [["Chrome flags", "Don't need the second screen anymore."]],
		eff_desc: "+1 Attention slot.",
		cost: [150],
	},
    "c_gt": {
		name_desc: [["Game tierlist", "Those are all slopbuster!"]],
		eff_desc: "Choose a genre to bias game search.<br><i>Unlock: Finished 1 of each genre.</i>",
		lock: true,
		cost: [250],
	},
    /*"c_ss": {
		name_desc: [["Spreadsheets", "It's like a game in itself."]],
		eff_desc: ".<br><i>Unlock: Finished Tycoon</i>",
		cost: [130],
	},*/
	"c_tbd1": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
	"c_tbd2": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
	"c_tbd3": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
	"c_tbd4": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
	"c_tbd5": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
	"c_tbd6": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
	"c_tbd7": {
		name_desc: [["", ""]],
		eff_desc: "",
		cost: [2000],
	},
}

function createBoredomUpgradesHTML(game, container) {
	const upgradesContainer = $("<div></div>", {
		"class": "row p-0 mx-0 mt-2 justify-content-end",
	});
	container.append(upgradesContainer);
	for (let [id, upgrade] of Object.entries(BOREDOM_UPGRADES)) {
		if (id.includes("tbd")) {
			upgrade.cost = [Math.floor(Math.random() * 10000)];
			upgrade.name_desc = [[gw(3, Math.floor(Math.random() * 8)+10), gw(6, Math.floor(Math.random() * 12)+16)]];
			upgrade.eff_desc = gw(5, Math.floor(Math.random() * 10)+15);
		}
		const upg = new Upgrade(game.rand, "Boredom", game.stats.boredom, id, upgrade.name_desc, upgrade.band, upgrade.eff_desc, upgrade.cost, ["btn-upg-gray", "btn-success"], upgrade.lock, id.includes("tbd"));
		upgradesContainer.append(upg.htmlButton);
		game.upgrades[id] = upg;
	}
}

function createCuriosityUpgradesHTML(game, container) {
	const upgradesContainer = $("<div></div>", {
		"class": "row p-0 mx-0 mt-2",
	});
	container.append(upgradesContainer);
	for (let [id, upgrade] of Object.entries(CURIOSITY_UPGRADES)) {
		if (id.includes("tbd")) {
			upgrade.cost = [Math.floor(Math.random() * 10000)];
			upgrade.name_desc = [[gw(3, Math.floor(Math.random() * 8)+10), gw(6, Math.floor(Math.random() * 12)+16)]];
			upgrade.eff_desc = gw(5, Math.floor(Math.random() * 10)+15);
		}
		const upg = new Upgrade(game.rand, "Curiosity", game.stats.curiosity, id, upgrade.name_desc, upgrade.band, upgrade.eff_desc, upgrade.cost, ["btn-upg-gray", "btn-success"], upgrade.lock, id.includes("tbd"));
		upgradesContainer.append(upg.htmlButton);
		game.upgrades[id] = upg;
	}
}

function updateBCUpgradesView(game) {
	for (const [id, upg] of Object.entries(game.upgrades)) {
		upg.update();
	}
}

function gw(N, M) {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  const lengths = new Array(N).fill(1);
  let remaining = M - N;
  while (remaining > 0) {
    const idx = Math.floor(Math.random() * N);
    lengths[idx]++;
    remaining--;
  }
  const words = lengths.map(len => {
    let word = "";
    for (let i = 0; i < len; i++) {
      word += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return word;
  });
  return words.join(" ");
}