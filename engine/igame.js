let igames = [];
//let active_limit = 100;
let active_set = new Set();
let details = null;

function setIGFinished() {
	igame = {"id":`ig${igames.length+1}`,"name":"Underground Factories RPG","activeSpeed":3.208748381789648,"idleSpeed":1.0184922518315616,"idleSpeedRatio":0.991585718970645,"idleBankRatio":0.7326238515097157,"idleStart":15,"stepProgress":[0,11.63593361623221],"layers":[[0,5],[0,7],[0,9]],"layerSpeed":[1.0736845903438565,1.1958837433355856,1.5374328028438475],"layerFamiliarity":[1,15,200,2500,30000,150000,1000000,6000000,50000000],"layerCuriosity":[1,1,1,1,1,1,1,1],"gameProgress":[0,355],"boredomMult":0.003980894283279744,"upgrades":{"l1_ap":{"name":"Auto-prestige layer 1","desc":"Automate that before it becomes a chore.","eff_desc":"Prestige Layer 1 will prestige automatically.","cost":10},"fg_1":{"name":"Launch tutorial","desc":"Should not have skipped that, i guess.","effect":2.078591508467868,"eff_desc":"Increase Familiarity gain x2.08.<br/><b>Retroactive</b>","cost":35},"l2_ap":{"name":"Auto-prestige layer 2","desc":"Obviously i need that, too.","eff_desc":"Prestige Layer 2 will prestige automatically.","cost":85},"bdr_2":{"name":"Refresh the page","desc":"Oh there was an update, neat.","effect":1.2217932499178747,"eff_desc":"Reduce Boredom gain x1.22.<br/><b>Retroactive</b>","cost":100},"spd_3":{"name":"Hold down the spacebar","desc":"Oldest trick in the book.","effect":1.5284296630325571,"eff_desc":"Increase all speed x1.53.","cost":185},"fg_4":{"name":"Switch to scientific notation","desc":"Why wasn't that the default option?","effect":1.758054345495572,"eff_desc":"Increase Familiarity gain x1.76.<br/><b>Retroactive</b>","cost":240},"spd_5":{"name":"Enter gift codes","desc":"A welcome bonus.","effect":1.4034087455044082,"eff_desc":"Increase all speed x1.40.","cost":310},"l3_ap":{"name":"Auto-prestige layer 3","desc":"Almost there.","eff_desc":"Prestige Layer 3 will prestige automatically.","cost":645},"fg_6":{"name":"Learn shortcuts","desc":"My keys are hot now.","effect":1.8016756839217574,"eff_desc":"Increase Familiarity gain x1.80.<br/><b>Retroactive</b>","cost":925},"spd_7":{"name":"Read the wiki","desc":"The optimal strategy changed. Again.","effect":1.6709846704702045,"eff_desc":"Increase all speed x1.67.","cost":2770}},"boughtUpgrades":new Set(),"active":false,"idle":false,"completed":false,"abandoned":false,"canPrestige":false,"autoPrestige":true,"canUpgrade":false,"canUpgradeSet":new Set(),"familiarity":0,"curiosityGained":0,"boredomGained":0.00877898371160772,"played":0,"idled":0,"penalty":0,"metaMults":{"boredom":1,"boredomCap":1,"curiosity":1,"familiarity":1,"idleSpeed":1,"idleSpend":1,"activeSpeed":1},"boredomCap":51,"auto":{"pauseFam":false,"autoFam":false}}
	igames.push(igame);
	igameContainer = getIGameCardHTML(game, igame);
	$("#igames").append(igameContainer);
	showDetails(igame);
}

function setIGFinished2() {
	igame = {"id":`ig${igames.length+1}`,"name":"Super Animals Layers","activeSpeed":2.1937732330945003,"idleSpeed":1.5108584749759395,"idleSpeedRatio":2.0093315786853463,"idleBankRatio":1.7846151946225621,"idleStart":30,"stepProgress":[0,10.991443414271535],"layers":[[0,5],[0,6],[0,8],[0,9]],"layerSpeed":[1.062269735175495,1.1802245381288174,1.5565900889485436,3.610256146216799],"layerFamiliarity":[8,25,350,5000,30000,225000,1200000],"layerCuriosity":[0.5,0.75,1,1.5,2,2.5,3],"gameProgress":[0,2435],"boredomMult":0.011455680412739274,"upgrades":{"fg_1":{"name":"Launch tutorial","desc":"Should not have skipped that, i guess.","effect":2.1220300684973132,"eff_desc":"Increase Familiarity gain x2.12.<br/><b>Retroactive</b>","cost":55},"l1_ap":{"name":"Auto-prestige layer 1","desc":"Automate that before it becomes a chore.","eff_desc":"Prestige Layer 1 will prestige automatically.","cost":80},"off_2":{"name":"Automation upgrades","desc":"It plays itself. As it should.","effect":1.2003725705612864,"eff_desc":"Faster idle spending x1.20.","cost":215},"fg_3":{"name":"Switch to scientific notation","desc":"Why wasn't that the default option?","effect":1.9689154715497459,"eff_desc":"Increase Familiarity gain x1.97.<br/><b>Retroactive</b>","cost":375},"l2_ap":{"name":"Auto-prestige layer 2","desc":"Obviously i need that, too.","eff_desc":"Prestige Layer 2 will prestige automatically.","cost":505},"bdr_4":{"name":"Refresh the page","desc":"Oh there was an update, neat.","effect":1.3977424880479998,"eff_desc":"Reduce Boredom gain x1.40.<br/><b>Retroactive</b>","cost":530},"off_5":{"name":"Set an alarm","desc":"Checking back at optimal time.","effect":1.8623594648660986,"eff_desc":"Faster idle spending x1.86.","cost":895},"l3_ap":{"name":"Auto-prestige layer 3","desc":"Almost there.","eff_desc":"Prestige Layer 3 will prestige automatically.","cost":4190},"spd_6":{"name":"Hold down the spacebar","desc":"Oldest trick in the book.","effect":1.380479916256507,"eff_desc":"Increase all speed x1.38.","cost":4635},"off_7":{"name":"Offline achievements","desc":"You unlocked: \"Wasn't Even Here\".","effect":1.2265439721878502,"eff_desc":"Faster idle spending x1.23.","cost":8370},"l4_ap":{"name":"Auto-prestige layer 4","desc":"Wait, there's more?","eff_desc":"Prestige Layer 4 will prestige automatically.","cost":34910}},"boughtUpgrades":new Set(),"active":false,"idle":false,"completed":false,"abandoned":false,"canPrestige":false,"autoPrestige":true,"canUpgrade":false,"canUpgradeSet":new Set(),"familiarity":0,"curiosityGained":0,"boredomGained":0.012028464433376239,"played":0,"idled":0,"penalty":0,"metaMults":{"boredom":1,"boredomCap":1,"curiosity":1,"familiarity":1,"idleSpeed":1,"idleSpend":1,"activeSpeed":1},"boredomCap":201,"auto":{"pauseFam":false,"autoFam":false}}
	igames.push(igame);
	igameContainer = getIGameCardHTML(game, igame);
	$("#igames").append(igameContainer);
	showDetails(igame);
}

function generateGame(rand, game, genre, forced=null,) {
	let template = GENRE_TEMPLATES[genre];
	
	igame = {};
	igame.id = "ig" + igames.length+1;
	igame.name = getRandomName(genre);
	igame.genre = genre;
	
	igame.activeSpeed = forced?.activeSpeed ?? resolveBand(rand, ...template.activeSpeed);
	igame.idleSpeed = forced?.idleSpeed ?? resolveBand(rand, ...template.idleSpeed);
	igame.idleSpeedRatio = forced?.idleSpeedRatio ?? resolveBand(rand, ...template.idleSpeedRatio);
	igame.idleBankRatio = forced?.idleBankRatio ?? resolveBand(rand, ...template.idleBankRatio);
	igame.idleStart = template.idleStart;
	igame.stepProgress = [0.0, forced?.stepProgress ?? resolveBand(rand, ...template.stepProgress, true)];
	
	igame.layers = [];
	igame.layerSpeed = forced?.layerSpeed ?? template.layerSpeed;
	let layerProgress = forced?.layerStart ?? resolveBand(rand, ...template.layerStart, true);
//	let layerSpeed = forced?.layerSpeedStart ?? resolveBand(rand, ...template.layerSpeedStart);
	for (let i=0; i<(forced?.layers ?? resolveBand(rand, ...template.layers, true)); i++) {
		igame.layers.push([0, layerProgress]);
//		igame.layerSpeed.push(layerSpeed);
		layerProgress += forced?.layerStep ?? resolveBand(rand, ...template.layerStep, true);
//		layerSpeed = Math.pow(1 + layerSpeed, forced?.layerSpeedStep ?? resolveBand(rand, ...template.layerSpeedStep)) - 1;
	}
	igame.layerBonus = forced?.layerBonus ?? template.layerBonus;
	
	igame.layerFamiliarity = forced?.layerFamiliarity ?? template.layerFamiliarity;
	igame.layerCuriosity = forced?.layerCuriosity ?? template.layerCuriosity;
	igame.curiosityMult = forced?.curiosityMult ?? template.curiosityMult;
	igame.gameProgress = [0, getIGameTotalProgress(igame)];
	igame.layerProgress = new Array(igame.layers.length).fill(false);
	igame.boredomMult = forced?.boredomMult ?? resolveBand(rand, ...template.boredomMult);

	igame.boughtUpgrades = new Set();
	
	igame.active = false;
	igame.idle = false;
	
	igame.completed = false;
	igame.abandoned = false;
	igame.canPrestige = false;
	igame.autoPrestige = true;
	igame.canUpgrade = false;
	igame.canUpgradeSet = null;
	
	igame.familiarity = [0,0,0];
	igame.curiosityGained = 0;
	igame.boredomGained = 0;
	igame.played = 0;
	igame.idled = 0;
	igame.idleBank = 0;
	igame.idleSpending = 0;
	igame.penalty = 0;
	
	igame.metaMults = {
		boredom: getGlobalBoredomMult(game),
		boredomCap: getGlobalBoredomCapIncrease(game),
		curiosity: getGlobalCuriosityMult(game),
		familiarity: getGlobalFamiliarityMult(game),
		activeSpeed: getGlobalActiveSpeedMult(game),
		idleSpeed: getGlobalIdleSpeedMult(game),
		idleSpend: getGlobalIdleSpendMult(game),
	}
	igame.boredomCap = template.boredomCap + igame.metaMults.boredomCap;
	igame.idleThreshold = template.idleThreshold;

	igame.auto = {
		fam: upgradeBoughtAmt(game, "b_s") > 0 ? "pause" : "off"
	}
	
	generateUpgrades(rand, igame, template);
	igame.upgChanged = true;
	
	return igame;
}

function generateUpgrades(rand, igame, template) {
	igame.upgrades = {};
	
	// Auto-prestige
	let apCosts = [];
	let layerCost = igame.layers[0][1] * igame.layerFamiliarity[0] * 2;
	for (let i=1; i<igame.layers.length; i++) {
		apCosts.push(Math.round((layerCost + igame.layerFamiliarity[i] * 0.07) / 5) * 5)
		layerCost = layerCost * igame.layers[i][1] + igame.layers[i][0] * igame.layerFamiliarity[i];
	}
	apCosts.push(Math.round((layerCost + igame.layerFamiliarity[igame.layers.length-1] * 0.07) / 5) * 5);
	let upg = UPGRADES["l_ap"];
	igame.upgrades["l_ap"] = new Upgrade(rand, "Familiarity", igame.familiarity, "l_ap", upg.name_desc, null, upg.eff_desc, apCosts);
	//igame.upgrades["l_ap"].bought = igame.upgrades["l_ap"].amt;

	let expectedLayerFamiliarity = [];
	layerCost = 1;
	for (let i=0; i<igame.layers.length; i++) {
		expectedLayerFamiliarity.push(igame.layers.slice(0, i+1).reduce((a,b,idx)=>a+b[1]*igame.layerFamiliarity[idx], 0));
		layerCost *= igame.layers[i][1];
	}
//	console.log(expectedLayerFamiliarity);
	
	// Other upgrades
	let expectedUpgrades = [];
	let upgradeCount = Math.round(Math.pow(igame.layers.length, 0.7) * 3.5 + 4);
	while (expectedUpgrades.length < upgradeCount) {
	    let upgs = structuredClone(template.upgrades);
	    // Batched: familiarity gain first, then others randomly
	    if (upgs.includes("fg")) {
	        upgs = ["fg", ...shuffleArray(rand, upgs.filter((a)=>a!="fg"))];
	    } else {
	        upgs = shuffleArray(rand, upgs);
	    }
//	    console.log(upgs)
	    for (const upg of upgs)
	        expectedUpgrades.push(upg);
	}
	expectedUpgrades = expectedUpgrades.slice(0, upgradeCount);

	/*for (let i=1; i<upgradeCount; i++) {
		// select random upgrade series, no consecutive duplicates
		const prev = expectedUpgrades[i-1];
		const prevId = template.upgrades.indexOf(prev);
		let r = Math.floor(Math.random() * (template.upgrades.length-1));
		if (r>=prevId) r++;
		expectedUpgrades.push(template.upgrades[r]);
	}*/
	
	// Costs
	
	//// layer weights
	const p = 1.3; // early-bias exponent
	const weights = new Array(igame.layers.length).fill(0);
	const activeLayers = Math.max(igame.layers.length, 2);
	for (let i=1; i<activeLayers; i++)
		weights[i] = Math.pow(1 - i / igame.layers.length, p);
	const wSum = weights.reduce((a,b)=>a+b,0);
	
	//// apportion with largest remained
	const raw = weights.map((w)=>(wSum>0?(w/wSum)*expectedUpgrades.length:0));
	const counts = raw.map(Math.floor);
	let leftover = expectedUpgrades.length - counts.reduce((a,b)=>a+b,0);
	
	//// give leftovers to largest parts first
	const order = raw
		.map((v,i)=>({i,frac: v - Math.floor(v)}))
		.sort((a,b)=>b.frac - a.frac || a.i - b.i);
	for (let k=0; leftover > 0 && k < order.length; k++) {
		const idx = order[k].i;
		if (weights[idx] == 0) continue; // skip quiet layers
		counts[idx]++;
		leftover--;
	}
	
	// spread leftovers
	let guard = 0;
	while (leftover > 0 && guard++ < expectedUpgrades.length * 10) {
		for (let i=0; i < activeLayers && leftover > 0; i++) {
			counts[i]++;
			leftover--;
		}
	}
//	console.log("Counts:" + JSON.stringify(counts));
	
	//// assign costs
	let costs = [];
	for (let i=0; i<igame.layers.length; i++) {
		const k = counts[i];
		if (k == 0) continue;
		const layerYield = Math.max(expectedLayerFamiliarity[i], Number.EPSILON);
		
		//// pick ascending anchor fractions
		let picked;
		if (k <= template.upgradeAnchors.length) {
			picked = [];
			for (let j=0; j<k; j++) {
				const t = k == 1 ? 0.5 : j / (k-1);
				const lo = template.upgradeAnchors[0];
				const hi = template.upgradeAnchors[template.upgradeAnchors.length - 1];
				picked.push(lo + (hi - lo) * t);
			}
		} else {
			//// extend if more upgrades than anchors
			picked = template.upgradeAnchors.slice();
			const ratio = template.upgradeAnchors.length > 1 ? template.upgradeAnchors[1] / template.upgradeAnchors[0] : 3;
			while (picked.length < k) picked.push(picked[picked.length-1] * ratio);
		}
		
		for (let j=0; j<k; j++) {
			const anchor = picked[j];
			costs.push(Math.round(layerYield * 3 * anchor / 5)*5);
		}
	}
	costs = costs.sort((a,b)=>a-b);
//	console.log("Costs:" + JSON.stringify(costs));
	
	let upgCosts = {};
	for (let i=0; i<expectedUpgrades.length; i++) {
		if (!(expectedUpgrades[i] in upgCosts))
			upgCosts[expectedUpgrades[i]] = [];
		upgCosts[expectedUpgrades[i]].push(costs[i]);
	}
	for (const [id, cost] of Object.entries(upgCosts)) {
		const upg = UPGRADES[id];
		igame.upgrades[id] = new Upgrade(rand, "Familiarity", igame.familiarity, id, upg.name_desc, upg.band, upg.eff_desc, upgCosts[id]);
	}
	
	//igame.upgrades = Object.fromEntries(Object.entries({ ...igame.upgrades, ...upgrades}).sort(([,a],[,b])=>a.cost-b.cost));
}

function canIGameIdle(igame) {
//	return igame.idled / igame.idleBankRatio <= igame.played + igame.idleStart;
    return !igame.completed && (igame.idleSpending > 0 || igame.idleBank >= (igame.abandoned ? Number.EPSILON : igame.idleThreshold));
}

function toggleActive(game, igame, state=null) {
	if (igame.active == state) return;
	if (state == null) state = !igame.active;
	if (state) {
		if (igame.completed || igame.abandoned || igame.idleSpending > 0) return;
		igame.active = true;
//		igame.idle = false;
        active_set.add(igame.id);
        if (active_set.size > game.igameActiveSlots) {
            const first = active_set.values().next().value;
            toggleActive(game, game.igames.find((g)=>g.id==first), false);
            active_set.delete(first)
        }
		/*
		active_list.push(igame.id);
		while (active_list.length > game.igameActiveSlots) {
			toRemove = active_list.shift();
			toggleActive(game, game.igames.find((g)=>g.id==toRemove));
		}*/
	} else {
		igame.active = false;
		active_set.delete(igame.id)
		/*i = active_list.indexOf(igame.id);
		if (~i) active_list.splice(i, 1);*/
	}
}

function toggleIdle(igame, state=null) {
    if (igame.idle == state) return;
	if (state == null) state = !igame.idle;
	if (state) {
	    if (!canIGameIdle(igame)) return;
		igame.active = false;
		active_set.delete(igame.id);
		/*i = active_list.indexOf(igame.id);
		if (~i) active_list.splice(i, 1);*/
		igame.idle = true;
		if (igame.idleSpending == 0)
		    igame.idleSpending = igame.idleBank;
	} else {
		igame.idle = false;
	}
}

function getIGamePrestigeSpeedMult(igame) {
	let speed = 1;
	for (let i=0; i<igame.layers.length; i++) {
		speed += igame.layerSpeed[i] * igame.layers[i][0] + igame.layers[i][0] * igame.layers[i][0] / 10;
	}
	//speed *= igame.layerBonus.filter((l,idx)=>igame.layerProgress[idx]).reduce((a,b)=>a*b, 1.0);
	return speed;
}
function getIGameBoredomSpeedMult(game, igame, boredom=null) {
    if (boredom == null) boredom = igame.boredomGained;
    return Math.pow(Math.max(0, boredom - game.stats.boredomThreshold) + 1, 0.5);
}
function getIGameSpeedMult(game, igame) {
    let speed = 1.0;
	speed *= getIGamePrestigeSpeedMult(igame);
	if ("spd" in igame.upgrades)
		speed *= igame.upgrades["spd"].getEffect();
	return speed * igame.metaMults.activeSpeed;
}
function getIGameIdleSpeedMult(game, igame) {
	return getIGameSpeedMult(game, igame) * igame.metaMults.idleSpeed;
}
function getIGameActiveSpeedMult(game, igame) {
	return getIGameSpeedMult(game, igame) * igame.metaMults.activeSpeed / getIGameBoredomSpeedMult(game, igame);
}

function getIGameIdleSpendMult(igame) {
	let speed = 1.0;
	if ("off" in igame.upgrades)
		speed *= igame.upgrades["off"].getEffect();
	return speed * igame.metaMults.idleSpend;
}

function getIGameTotalProgress(igame) {
	let gameProgress = 0;
	gameProgress += igame.layers.reduce((a,b)=>a*b[1], 1);
	for (let i=1; i<igame.layers.length; i++)
	gameProgress += igame.layers.slice(0, -i).reduce((a,b)=>a*b[1], 1);
	return gameProgress;
}
function getIGameCurrentProgress(igame) {
	let gameProgress = igame.layers[0][0];
	let layerCost = 1;
	for (let j=1; j<igame.layers.length; j++) {
		layerCost *= igame.layers[j-1][1];
		gameProgress += layerCost * (igame.layers[j][0]);
	}
	return gameProgress;
}

function getIGameFamiliarityGainMulti(igame) {
	gain = 1.0;
	if ("fg" in igame.upgrades)
		gain *= igame.upgrades["fg"].getEffect();
	return gain * igame.metaMults.familiarity;
}
function getIGameFamiliarityGain(igame) {
	let familiarity = 0;
	let layerCost = 1;
	for (let i=0; i<igame.layers.length; i++) {
		familiarity += Math.floor(igame.gameProgress[0] / layerCost) * igame.layerFamiliarity[i];
		layerCost *= igame.layers[i][1];
	}
	familiarity *= getIGameFamiliarityGainMulti(igame);
	return familiarity;
}

function getIGameCuriosityGainMulti(igame) {
	return igame.curiosityMult * igame.metaMults.curiosity;
}
function getIGameCuriosityGain(igame) {
	let curiosity = igame.layerCuriosity.filter((a,i)=>igame.layerProgress[i]).reduce((a,b)=>a+b,0);
	curiosity += Math.pow(igame.gameProgress[0], 1);
//	let layerCost = 1;
//	for (let i=0; i<igame.layers.length; i++) {
//		curiosity += Math.floor(igame.gameProgress[0] / layerCost) * igame.layerCuriosity[i];
//		layerCost *= igame.layers[i][1];
//	}
	curiosity *= getIGameCuriosityGainMulti(igame);
	return curiosity;
}
function getIGameLayerCuriosityGain(igame, layer) {
    let progress = 0;
    for (let i=igame.layers.length-1; i>=layer; i--) {
        progress = progress * igame.layers[i][1] + igame.layers[i][0];
    }
    return getIGameCuriosityGainMulti(igame) * progress * igame.layerCuriosity[layer];
}

function getIGameBoredomGainMulti(igame) {
	gain = 1.0;
	if ("bdr" in igame.upgrades)
		gain /= igame.upgrades["bdr"].getEffect();
	return gain / igame.metaMults.boredom;
}
function getIGameBoredomGain(igame) {
	let boredom = Math.pow(igame.played + 1, 2) + Math.pow(igame.idled + 1, 2) / 10;
//	let boredom = Math.pow(igame.played + igame.idled / 10 + 1, 2);
	return Math.min(igame.boredomCap, getIGameBoredomGainMulti(igame) * (boredom * igame.boredomMult) + igame.penalty);
	// Math.sqrt(10 * igames[0].boredomCap * bMult / igames[0].boredomMult / (Math.pow(igames[0].idleBankRatio, 2) + 10))
}

function calculateIGameStats(game, igame) {
	igame.gameProgress[0] = getIGameCurrentProgress(igame);
	igame.gameProgress[1] = getIGameTotalProgress(igame);
	igame.curiosityGained = getIGameCuriosityGain(igame);
	igame.familiarity[1] = getIGameFamiliarityGain(igame);
	let newFam = igame.familiarity[1] - igame.familiarity[2];
	if (newFam != igame.familiarity[0]) {
		igame.familiarity[0] = newFam;
		igame.upgChanged = true;
	}
	igame.boredomGained = getIGameBoredomGain(igame);
	if (!igame.abandoned && igame.boredomGained >= igame.boredomCap) {
		igame.abandoned = true;
		toggleActive(game, igame, false);
	}
	if (igame.abandoned && igame.boredomGained < igame.boredomCap) {
		igame.abandoned = false;
	}
}

function progressIGame(game, igame, delta) {
	if (igame.completed) {
		toggleActive(game, igame, false);
		game.idle = false;
		return;
	}
	let canIdle = canIGameIdle(igame);
	if (igame.abandoned) {
		if (igame.active) toggleActive(game, igame, false);
		if (!canIdle) {
			game.idle = false;
			return;
		}
	}
	// TODO pausing

    const tickProgress = delta / 1000;
	let idleSpendMult = getIGameIdleSpendMult(igame);
	if (!igame.canPrestige) {
		if (igame.active) {
			igame.played += tickProgress;
			igame.idleBank += tickProgress * igame.idleBankRatio;
        }
		else if (igame.idle) {
			igame.idled += tickProgress * idleSpendMult;
			igame.idleBank -= tickProgress * idleSpendMult;
        }
	}
	
	let progressDelta = 0.0;
	let activeSpeed = getIGameActiveSpeedMult(game, igame) * igame.activeSpeed;
	if (igame.active) {
		progressDelta += tickProgress * activeSpeed;
	} else if (igame.idle && canIdle) {
        if (igame.idleBank <= 0) {
            igame.idleBank = 0;
            igame.idleSpending = 0;
            igame.idle = false;
        } else {
		    let idleSpeed = Math.min(activeSpeed * igame.idleSpeedRatio, getIGameIdleSpeedMult(game, igame) * igame.idleSpeed);
		    progressDelta += tickProgress * idleSpendMult * idleSpeed;
		}
	}

    //console.log(igame.idle, progressDelta);
	
	if (igame.stepProgress[0] + progressDelta >= igame.stepProgress[1]) {
		const gameProgress = Math.floor((igame.stepProgress[0] + progressDelta) / igame.stepProgress[1]);
		igame.stepProgress[0] = igame.stepProgress[0] % igame.stepProgress[1];
		
		canAutoPrestige = true;
		let layerProgress = gameProgress;
		for (let layerId=0; layerId<igame.layers.length; layerId++) {
			if (layerProgress > 0 && !hasAutoPrestige(game, igame, layerId)) {
				canAutoPrestige = false;
				break;
			}
			layerProgress = Math.floor((igame.layers[layerId][0] + layerProgress) / igame.layers[layerId][1]);
		}
		
		if (canAutoPrestige) {
			prestigeIGame(game, igame, gameProgress);
		} else {
			igame.stepProgress[0] = igame.stepProgress[1];
			igame.canPrestige = true;
		}
		
	} else {
		igame.stepProgress[0] += progressDelta;
	}
}

function checkUpgradesIGame(igame) {
	// Upgrades
	igame.canUpgrade = false;
	let canUpgradeSet = new Set();
	for (let [id, upgrade] of Object.entries(igame.upgrades)) {
		let canUpgrade = !upgrade.isCompleted() && upgrade.canAfford();
		if (canUpgrade) {
			if (igame.auto.fam == "auto") {
				upgrade.purchase();
				if (igame.familiarity[1] - igame.familiarity[2] < 0)
				    continue;
                continue;
			}
			igame.canUpgrade = igame.canUpgrade || canUpgrade;
			if (canUpgrade) canUpgradeSet.add(id);
		}
	}
	if (igame.canUpgrade && igame.auto.fam == "pause") {
        let pause = false;
        if (igame.canUpgradeSet == null)
            pause = true;
        else
            for (const id of canUpgradeSet)
                if (!igame.canUpgradeSet.has(id)) {
                    pause = true;
                    break;
                }
        if (pause) {
            igame.idle = false;
            igame.active = false;
        }
	}
	if (igame.canUpgrade) {
		$(`#${igame.id}`).addClass("has-update");
	} else {
		$(`#${igame.id}`).removeClass("has-update");
	}
	igame.canUpgradeSet = canUpgradeSet;
}

function hasAutoPrestige(game, igame, curLayerId) {
	return (upgradeBoughtAmt(game, "l_ap") > curLayerId);
//	return true; // TODO dev
}

function prestigeIGame(game, igame, gameProgress) {
	/*if (igame.completed || igame.abandoned) {
		toggleActive(game, igame, false);
		return;
	}*/
	
	igame.canPrestige = false;
	
	let curLayerId = 0;
	let curLayer = igame.layers[curLayerId];
	igame.layerProgress[curLayerId] = true;
	curLayer[0] += gameProgress;
	igame.stepProgress[0] = 0.0;
	
	while (curLayer[0] >= curLayer[1]) {
		let nextLayerSteps = Math.floor(curLayer[0] / curLayer[1]);
		curLayer[0] = curLayer[0] % curLayer[1];
		curLayerId++;
		curLayer = igame.layers[curLayerId];
		if (curLayerId > igame.layers.length - 1) {
			if (nextLayerSteps > 0) igame.completed = true;
			break;
		}
		igame.layerProgress[curLayerId] = true;
		curLayer[0] += nextLayerSteps;
	}
	if (igame.completed) {
		toggleActive(game, igame, false);
		for (let layer of igame.layers) layer[0] = layer[1];
	}
}

function showDetails(igame) {
	if (details == igame) return;
	details = igame;
	$("#igame_details > .igame-details").replaceWith(getIGameDetailsHTML(igame));
	$(".igame").removeClass("bg-success-subtle");
	$(`#${igame.id}`).addClass("bg-success-subtle");
}

function getIGameCardHTML(game, igame) {
	const container = $("<div></div>", {
		"id": igame.id,
		"class": "igame row border p-1 mt-2",
		on: {
			click: ()=>{showDetails(igame);}
		}
	});
	// Main
	const info = $("<div></div>", {"class": "col-4",})
	container.append(info);
	
	const name = $(`<div class="row"><b>${igame.name}</b></div>`);
	info.append(name);

    const genre = $("<div></div>", {
		"class": "row",
		"html": `<i>${igame.genre}</i>`
	});
	info.append(genre);

	const boredom = $("<div></div>", {
		"id": `${igame.id}_info_boredom`,
		"class": "row",
		"text": "Boredom: 0.00%"
	});
	info.append(boredom);
	
	const familiarity = $("<div></div>", {
		"id": `${igame.id}_info_familiarity`,
		"class": "row",
		"text": "Familiarity: 0.0"
	});
	info.append(familiarity);
	
	
	const controls = $("<div></div>", {"class": "d-flex flex-column justify-content-center col-8 p-1"})
	container.append(controls);	
	
	// Progress
	const progressBars = $("<div></div>", {"class": "row justify-content-center mb-2 gx-0"})
	controls.append(progressBars);
	
	
	//// Game progress
	const gameProgressContainer = $("<div></div>", {
		"class": "col-5 mx-2 text-center",
	})
	progressBars.append(gameProgressContainer);
	
	const gameProgressLabel = $("<div></div>", {
		"class": "",
		"text": "Completion"
	});
	gameProgressContainer.append(gameProgressLabel);
	
	const gameProgressWrapper = $("<div></div>", {
		"id": igame.id + "_game_p_wrapper",
		"class": "progress position-relative",
		"role": "progressbar",
		"style": "height: 30px;"
	});
	gameProgressContainer.append(gameProgressWrapper);
	
	const gameProgressBar = $("<div></div>", {
		"id": igame.id + "_game_p_bar",
		"class": "progress-bar bg-success",
		"style": "width: 0%; transition: none;",
		"html": `<span id="${igame.id}_game_p_bar_label" class="position-absolute w-100 d-flex justify-content-center align-items-center text-dark fs-6">test</span>`
	});
	gameProgressWrapper.append(gameProgressBar);
	
	//// Step progress
	const stepProgressContainer = $("<div></div>", {
		"class": "col-5 mx-2 text-center",
	})
	progressBars.append(stepProgressContainer);
	
	const stepProgressLabel = $("<div></div>", {
		"class": "",
		"text": "Prestige"
	});
	stepProgressContainer.append(stepProgressLabel);
	
	const stepProgressWrapper = $("<div></div>", {
		"id": igame.id + "_step_p_wrapper",
		"class": "progress position-relative",
		"role": "progressbar",
		"style": "height: 30px;"
	});
	
	stepProgressContainer.append(stepProgressWrapper)
	const stepProgressBar = $("<div></div>", {
		"id": igame.id + "_step_p_bar",
		"class": "progress-bar bg-info",
		"style": "width: 0%; transition: none;",
		"html": `<span id="${igame.id}_step_p_bar_label" class="position-absolute w-100 d-flex justify-content-center align-items-center text-dark fs-6"></span>`
	});
	stepProgressWrapper.append(stepProgressBar);
	
	// Buttons
	const buttons = $("<div></div>", {"class": "row justify-content-center gx-0"})
	controls.append(buttons);
	
	//// Active
	const activeButton = $("<button></button>", {
		"id": igame.id + "_active_btn",
		"class": "btn col-3 mx-1 btn-secondary",
		"type": "button",
		"text": "Play",
		on: {
			click: (e)=>{e.stopPropagation(); toggleActive(game, igame);} // if (igame.active) igame.penalty++;
		}
	});
	buttons.append(activeButton);
	
	//// Idle
	const idleButtonContainer = $("<div></div>", {
		"class": "col-3 mx-1",
	});
	buttons.append(idleButtonContainer);
	const idleButton = $("<button></button>", {
		"id": igame.id + "_idle_btn",
		"class": "btn col-12 m-0 btn-secondary",
		"type": "button",
		"text": "Idle",
		on: {
			click: (e)=>{e.stopPropagation(); toggleIdle(igame);}
		}
	});
	idleButtonContainer.append(idleButton);
	////// Idle progress
	const idleProgressContainer = $("<div></div>", {
		"class": "col-12 mt-1",
	})
	idleButtonContainer.append(idleProgressContainer);
	
	const idleProgressWrapper = $("<div></div>", {
		"id": igame.id + "_idle_p_wrapper",
		"class": "progress position-relative",
		"role": "progressbar",
		"style": "height: 3px;"
	});
	
	idleProgressContainer.append(idleProgressWrapper)
	const idleProgressBar = $("<div></div>", {
		"id": igame.id + "_idle_p_bar",
		"class": "progress-bar bg-secondary",
		"style": "width: 0%; transition: none;",
	});
	idleProgressWrapper.append(idleProgressBar);
	
	//// Prestige
	const prestigeButton = $("<button></button>", {
		"id": igame.id + "_prestige_btn",
		"class": "btn btn-success col-4 mx-1",
		"type": "button",
		"text": "Prestige",
		on: {
			click: (e)=>{e.stopPropagation(); prestigeIGame(game, igame, 1);}
		}
	});
	buttons.append(prestigeButton);
	
	return container;
}

function getIGameDetailsHTML(igame) {
	// Details
	const details = $("<div></div>", {
		"id": `${igame.id}_details`,
		"class": "igame-details container border p-2 mt-2"
	});
	
	// Tab setup
	const tabNav = $("<ul></ul>", {
		"id": `${igame.id}_details_tab_nav`,
		"class": "nav nav-tabs justify-content-center",
		"role": "tablist"
	});
	details.append(tabNav);
	const tabContent = $("<div></div>", {
		"id": `${igame.id}_details_tab_content`,
		"class": "tab-content"
	});
	details.append(tabContent)
	
	// Stats
	const tabStats = $("<li></li>", {
		"class": "nav-item",
		"role": "presentation"
	});
	const tabStatsButton = $("<button></button>", {
		"id": `${igame.id}_details_tab_stats`,
		"class": "nav-link active",
		"data-bs-toggle": "tab",
		"data-bs-target": `#${igame.id}_details_tab_stats_content`,
		"type": "button",
		"role": "tab",
		"aria-controls": `#${igame.id}_details_tab_stats_content`,
		"aria-selected": "true",
		"text": "Stats"
	});
	tabStats.append(tabStatsButton);
	tabNav.append(tabStats)
	
	const tabStatsContent = $("<div></div>", {
		"id": `${igame.id}_details_tab_stats_content`,
		"class": "tab-pane fade show active",
		"role": "tabpanel",
		"aria-labelledby": `${igame.id}_details_tab_stats`,
		"tab-index": "0"
	});
	tabContent.append(tabStatsContent);
	createIGameStatsHTML(igame, tabStatsContent);

	
	// Upgrades
	const tabUpgrades = $("<li></li>", {
		"class": "nav-item",
		"role": "presentation"
	});
	const tabUpgradesButton = $("<button></button>", {
		"id": `${igame.id}_details_tab_upgrades`,
		"class": "nav-link",
		"data-bs-toggle": "tab",
		"data-bs-target": `#${igame.id}_details_tab_upgrades_content`,
		"type": "button",
		"role": "tab",
		"aria-controls": `#${igame.id}_details_tab_upgrades_content`,
		"aria-selected": "false",
		"text": "Upgrades"
	});
	tabUpgrades.append(tabUpgradesButton);
	tabNav.append(tabUpgrades);
	
	const tabUpgradesContent = $("<div></div>", {
		"id": `${igame.id}_details_tab_upgrades_content`,
		"class": "tab-pane fade",
		"role": "tabpanel",
		"aria-labelledby": `${igame.id}_details_tab_upgrades`,
		"tab-index": "0"
	});
	tabContent.append(tabUpgradesContent);
	createIGameUpgradesHTML(igame, tabUpgradesContent);
	
	
	// Automation
	const tabAutomation = $("<li></li>", {
		"class": "nav-item",
		"role": "presentation"
	});
	const tabAutomationButton = $("<button></button>", {
		"id": `${igame.id}_details_tab_automation`,
		"class": "nav-link blur",
		"data-bs-toggle": "tab",
		"data-bs-target": `#${igame.id}_details_tab_automation_content`,
		"type": "button",
		"role": "tab",
		"aria-controls": `#${igame.id}_details_tab_automation_content`,
		"aria-selected": "false",
		"text": "Automation"
	});
	tabAutomationButton.prop("disabled", true);
	tabAutomation.append(tabAutomationButton);
	tabNav.append(tabAutomation);
	
	const tabAutomationContent = $("<div></div>", {
		"id": `${igame.id}_details_tab_automation_content`,
		"class": "tab-pane fade",
		"role": "tabpanel",
		"aria-labelledby": `${igame.id}_details_tab_automation`,
		"tab-index": "0"
	});
	tabContent.append(tabAutomationContent);
	createIGameAutomationHTML(igame, tabAutomationContent);
	
	return details;
}

function createIGameStatsHTML(igame, container) {
	container.append($(`<div class="row text-start"><div class="col-4">Actively played for:</div><div id="${igame.id}_details_active_played" class="col-4"></div></div>`));
	container.append($(`<div class="row text-start"><div class="col-4">Idled for:</div><div id="${igame.id}_details_idled" class="col-4"></div></div>`));
	container.append($(`<div class="row text-start"><div class="col-4">Can idle for:</div><div id="${igame.id}_details_idling_available" class="col-4"></div></div>`));
	container.append($("<hr class=\"my-1\"></hr>"));
	container.append($(`<div class="row text-start"><div class="col-4">Active speed:</div><div id="${igame.id}_details_aspeed" class="col-4"></div></div>`));
	container.append($(`<div class="row text-start"><div class="col-4">Idle speed:</div><div id="${igame.id}_details_ispeed" class="col-4"></div></div>`));
	container.append($("<hr class=\"my-1\"></hr>"));
	for (let i=0; i<igame.layers.length; i++) {
		layer = igame.layers[i];
		container.append($(`<div class="row text-start"><div class="col-4">Prestige layer ${i+1} progress:</div><div id="${igame.id}_details_l${i+1}" class="col-4"></div></div>`));
	}
	container.append($(`<div id="${igame.id}_details_prestige_speed_container" class="row text-start" style="display: none;"><div class="col-4">Total Prestige speed multi:</div><div id="${igame.id}_details_prestige_speed" class="col-4"></div></div>`));
	container.append($("<hr class=\"my-1\"></hr>"));
	container.append($(`<div class="row text-start"><div class="col-4">Boredom gained:</div><div id="${igame.id}_details_boredom" class="col-4"></div></div>`));
	container.append($(`<div class="row text-start"><div class="col-4">Curiosity gained:</div><div id="${igame.id}_details_curiosity" class="col-4"></div></div>`));
	
}

function createIGameUpgradesHTML(igame, container) {
	const upgradesContainer = $("<div></div>", {
		"class": "row mx-0 mt-2",
	});
	container.append(upgradesContainer);
	for (let [id, upgrade] of Object.entries(igame.upgrades)) {
		upgradesContainer.append(upgrade.generateHtml());
		igame.upgChanged = true;
	}
}

function createIGameAutomationHTML(igame, container) {
	container.append($(`<div class="text-center"><h5>Game automation</h5></div>`));
	container.append(createRadioButtons(`${igame.id}_auto_upgrades`, "Upgrades", ["Off", "Pause", "Auto"], ["off", "pause", "auto"], (e) => {
	    igame.auto.fam = e.target.value;
	}));
	setRadioState(`${igame.id}_auto_upgrades`, igame.auto.fam, container);

//	container.append(createSwitch(`${igame.id}_auto_pause_fam`, "Pause Active play when Familiarity upgrade available", ()=>{igame.auto.pauseFam=!igame.auto.pauseFam;}));
//	$(`#${igame.id}_auto_pause_fam`).checked = igame.auto.pauseFam;
//	$(`#${igame.id}_auto_pause_fam`).prop("disabled", true);

//	container.append(createSwitch(`${igame.id}_auto_upg_fam`, "Automatically purchase Familiarity upgrades", ()=>{igame.auto.autoFam=!igame.auto.autoFam;}));
//	$(`#${igame.id}_auto_upg_fam`).checked = igame.auto.autoFam;
//	$(`#${igame.id}_auto_upg_fam`).prop("disabled", true);
	//container.append($("<p><i>*The default order may not be optimal.</i></p>"))
}

function updateIGamesView(game) {
	for (igame of igames) {
		if (igame.completed) {
			$(`#${igame.id}_step_p_bar`).css("width", "100%");
			$(`#${igame.id}_game_p_bar`).css("width", "100%");
		} else {
			const step_percentage = Math.round(igame.stepProgress[0] / igame.stepProgress[1] * 100);
			$(`#${igame.id}_step_p_bar`).css("width", `${step_percentage}%`);
			
			const game_percentage = Math.floor(igame.gameProgress[0] / igame.gameProgress[1] * 100)
			$(`#${igame.id}_game_p_bar`).css("width", `${game_percentage}%`);
		}
		
		$(`#${igame.id}_step_p_bar_label`).text(`${Math.floor(igame.stepProgress[0])} / ${Math.floor(igame.stepProgress[1])}`);
		$(`#${igame.id}_game_p_bar_label`).text(`${Math.floor(igame.gameProgress[0])} / ${Math.floor(igame.gameProgress[1])}`);
		
		$(`#${igame.id}_info_boredom`).text(`Boredom: ${(igame.boredomGained / igame.boredomCap * 100).toFixed(2)}%`);
		$(`#${igame.id}_info_familiarity`).text(`Familiarity: ${Math.floor(igame.familiarity[0])}`);
		
		const activeButton = $(`#${igame.id}_active_btn`);
		activeButton.removeClass("btn-secondary").removeClass("btn-success");
		if (igame.active) {
			activeButton.addClass("btn-success");
			activeButton.text("● Play");
		} else {
			activeButton.addClass("btn-secondary");
			activeButton.text("Play");
		}
		activeButton.prop("disabled", igame.completed || igame.abandoned || igame.idleSpending > 0);
		
		const idleButton = $(`#${igame.id}_idle_btn`);
		idleButton.removeClass("btn-secondary").removeClass("btn-success");
		if (igame.idle) {
			idleButton.addClass("btn-success");
			idleButton.text("● Idle");
		} else {
			idleButton.addClass("btn-secondary");
			idleButton.text("Idle");
		}
		let canIdle = canIGameIdle(igame);
		idleButton.prop("disabled", !canIdle && (igame.idleSpending == 0));
		
//		const idleTotal = (igame.played + 0.1 + igame.idleStart) * igame.idleBankRatio;
//		$(`#${igame.id}_idle_p_bar`).css("width", `${Math.round((idleTotal - igame.idled) / idleTotal * 100)}%`);

        $(`#${igame.id}_idle_p_bar`).removeClass("bg-info").removeClass("bg-success");
        $(`#${igame.id}_idle_p_bar`).addClass(canIdle?"bg-success":"bg-secondary");
        if (igame.idleSpending == 0)
            $(`#${igame.id}_idle_p_bar`).css("width", `${Math.round(Math.min(1, igame.idleBank / igame.idleThreshold) * 100)}%`);
        else
		    $(`#${igame.id}_idle_p_bar`).css("width", `${Math.round(igame.idleBank / igame.idleSpending * 100)}%`);

		$(`#${igame.id}_prestige_btn`).prop("disabled", !igame.canPrestige);
	}
}

function updateDetailsView(game) {
	if (details != null) {
		igame = details;
		let canIdle = canIGameIdle(igame);
		// Info
		$(`#${igame.id}_details_active_played`).text(formatToSeconds(igame.played));
		$(`#${igame.id}_details_idled`).text(formatToSeconds(igame.idled));
		$(`#${igame.id}_details_idling_available`).text(formatToSeconds((igame.played + 0.1 + igame.idleStart) * igame.idleBankRatio - igame.idled));
		if (!canIdle) {
			$(`#${igame.id}_details_idling_available`).addClass("text-danger");
			$(`#${igame.id}_details_idled`).addClass("text-danger");
		} else {
			$(`#${igame.id}_details_idling_available`).removeClass("text-danger");
			$(`#${igame.id}_details_idled`).removeClass("text-danger");
		}
		
		let speedMult = getIGameActiveSpeedMult(game, igame) * igame.activeSpeed;
		$(`#${igame.id}_details_aspeed`).text((speedMult).toFixed(2));
		speedMult = Math.min(speedMult * igame.idleSpeedRatio, getIGameIdleSpeedMult(game, igame)*igame.idleSpeed);
		$(`#${igame.id}_details_ispeed`).text((speedMult).toFixed(2));
		
		for (let i=0; i<igame.layers.length; i++) {
			layer = igame.layers[i];
			if (upgradeBoughtAmt(game, "b_scp") > 0)
				$(`#${igame.id}_details_l${i+1}`).text(`${layer[0]}/${layer[1]} (+${((igame.layerSpeed[i] * layer[0] + layer[0] * layer[0] / 10) * 100).toFixed(0)}%)`); //${igame.layerProgress[i] ? igame.layerBonus[i] : 1.0}
			else
				$(`#${igame.id}_details_l${i+1}`).text(`${layer[0]}/${layer[1]}`);
		}
		if (upgradeBoughtAmt(game, "b_scp") > 0) {
			$(`#${igame.id}_details_prestige_speed_container`).show();
			$(`#${igame.id}_details_prestige_speed`).text('x' + getIGamePrestigeSpeedMult(igame).toFixed(2));
		}
		
		$(`#${igame.id}_details_boredom`).text(igame.boredomGained.toFixed(2));
		if (igame.abandoned) {
			$(`#${igame.id}_details_boredom`).addClass("text-danger");
		}
		$(`#${igame.id}_details_curiosity`).text(igame.curiosityGained.toFixed(1));
		
		// Upgrades
		if (igame.upgChanged) {
			for (let [id, upgrade] of Object.entries(igame.upgrades)) {
				upgrade.update();
			}
			igame.upgChanged = false;
		}
		if (igame.canUpgrade) {
			$(`#${igame.id}_details_tab_upgrades`).addClass("has-update");
		} else {
			$(`#${igame.id}_details_tab_upgrades`).removeClass("has-update");
		}
		
		// Automation
		if (
			upgradeBoughtAmt(game, "b_s") > 0 ||
			upgradeBoughtAmt(game, "b_ac") > 0
			) {
			$(`#${igame.id}_details_tab_automation`).removeClass("blur").prop("disabled", false);
            $(`#${igame.id}_auto_upgrades_1`).prop("disabled", !(upgradeBoughtAmt(game, "b_s") > 0));
            $(`#${igame.id}_auto_upgrades_2`).prop("disabled", !(upgradeBoughtAmt(game, "b_ac") > 0));
        }
	}
}

function IGameRender(game) {
	updateIGamesView(game);
	updateDetailsView(game);
}