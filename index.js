let gs = 1.0;

function render(game, delta) {
    if (!game.tutorials.all && !game.tutorials.intro) { // Game start
        game.tutorials.intro = true;
        const bodyHtml = $("<div></div>");
        bodyHtml.append($("<p>"+
        "Time to play some games! Click <b>Discover games</b> button to see what is available."+
        "<br><br></p>"));
        bodyHtml.append(createCheckbox("disable_tutorial", "Skip tutorials", game.tutorials.all, ()=>{game.tutorials.all=!game.tutorials.all}));
        createModal(title="Introduction", body=bodyHtml, dismissText="OK");
    }

    if (!game.tutorials.all && game.tutorials.discovery && !game.tutorials.firstGame) { // After first discovery
        game.tutorials.firstGame = true;
        const bodyHtml = $("<div></div>");
        bodyHtml.append($("<p>"+
        "Games have layered progression system, and every time you progress far enough you can Prestige.<br>"+
        "Doing so will grant increased speed so you climb back faster. Also it will increase your <u>Familiarity</u> with the game, unlocking game upgrades, that make games faster and less tedious.<br><br>"+
        "Hit <b>Play</b> to start playing already!"+
        "<br><br></p>"));
        bodyHtml.append(createCheckbox("disable_tutorial", "Skip tutorials", game.tutorials.all, ()=>{game.tutorials.all=!game.tutorials.all}));
        createModal(title="Introduction", body=bodyHtml, dismissText="OK");
    }

    if (!game.tutorials.all && !game.tutorials.idleBank && game.igames.length > 0 && canIGameIdle(game.igames[0])) { // Idle becomes available
        game.tutorials.idleBank = true;
        game.igames.forEach((g)=> {g.active=false;g.idle=false;});
        const bodyHtml = $("<div></div>");
        bodyHtml.append($("<p>"+
        "After playing for a while, you can take a small break and go <b>Idle</b>. The longer you have played, the longer the break will be.<br>"+
        "Games will continue to progress in Idle mode while you do other things.<br>"+
        "You cannot Idle forever though, automation can only carry you so far.<br><br>"+
        "Idle progress speed is soft-capped by Active playing speed, and it can vary for different games."+
        "<br><br></p>"));
        bodyHtml.append(createCheckbox("disable_tutorial", "Skip tutorials", game.tutorials.all, ()=>{game.tutorials.all=!game.tutorials.all}));
        createModal(title="Introduction", body=bodyHtml, dismissText="OK");
    }

    if (!game.tutorials.all && !game.tutorials.boredom && game.igames.length > 0 && game.igames[0].boredomGained >= game.stats.boredomThreshold) { // Boredom speed divider start (at 5.0 boredom per game)
        game.tutorials.boredom = true;
        game.igames.forEach((g)=> {g.active=false;g.idle=false;});
        const bodyHtml = $("<div></div>");
        bodyHtml.append($("<p>"+
        "After playing a game for some time, you start feeling bored from it, and increasing <u>Boredom</u> slows your progress down.<br><br>"+
        // "And at some point you will lose interest completely, abandoning the game" - removed. Natural conclusion from abandon tutorial
        "While Idle, Boredom gain is much smaller, allowing you to progress farther with smart use of Idle mode."+
        "<br><br></p>"));
        bodyHtml.append(createCheckbox("disable_tutorial", "Skip tutorials", game.tutorials.all, ()=>{game.tutorials.all=!game.tutorials.all}));
        createModal(title="Introduction", body=bodyHtml, dismissText="OK");
    }

    if (!game.tutorials.all && !game.tutorials.abandon && game.igames.length > 0 && game.igames[0].abandoned) { // First abandonment
        game.tutorials.abandon = true;
        game.igames.forEach((g)=> {g.active=false;g.idle=false;});
        const bodyHtml = $("<div></div>");
        bodyHtml.append($("<p>"+
        "The game became too boring to play further. You can let it Idle for a bit, but it's time to move on.<br>"+
        "It was not meaningless though, you have learned some common game mechanics and your game <u>Mastery</u> have increased!<br><br>"+
        "That also freed up your <u>Game Slot</u> - you can only keep so many games going at once, so let one go to pick up the next.<br>"+
        "Time to fill it again: let's discover something new. Hopefully it will be more captivating."+
        "<br><br></p>"));
        bodyHtml.append(createCheckbox("disable_tutorial", "Skip tutorials", game.tutorials.all, ()=>{game.tutorials.all=!game.tutorials.all}));
        createModal(title="Introduction", body=bodyHtml, dismissText="OK");
    }

    if (!game.tutorials.all && !game.tutorials.bc && game.igames.length > 0 && game.bc) { // Boredom/Curiosity upgrades tab unlock
        game.tutorials.bc = true;
        game.igames.forEach((g)=> {g.active=false;g.idle=false;});
        const bodyHtml = $("<div></div>");
        bodyHtml.append($("<p>"+
        "While playing you also gain <u>Curiosity</u>. Both Curiosity and your total accumulated Boredom can be used to help you with game progression and management.<br><br>"+
        "Check the <b>Bored Curiosity</b> Tab to check them out!"+
        "<br><br></p>"));
        bodyHtml.append(createCheckbox("disable_tutorial", "Skip tutorials", game.tutorials.all, ()=>{game.tutorials.all=!game.tutorials.all}));
        createModal(title="Introduction", body=bodyHtml, dismissText="OK");
    }

	$("#boredom").text(game.stats.boredom[0].toFixed(2));
	$("#curiosity").text(game.stats.curiosity[0].toFixed(2));
	$("#mastery").text(game.stats.mastery[0].toFixed(2));
	
	IGameRender(game);
	updateBCUpgradesView(game);
	$("#t1").prop("disabled", game.igames.filter((a)=>!(a.abandoned || a.completed)).length >= game.igameSlots);
}

function progressIGames(delta) {
	game.igames.forEach((igame)=>{
		progressIGame(game, igame, delta * gs);
		calculateIGameStats(igame);
		checkUpgradesIGame(igame);
		if (igame.completed || igame.abandoned) {
            if (!game.genres.has("Simulator") && igame.genre == "Simulator") game.genres.add("Simulator");
            if (!game.genres.has("Idle") && igame.genre == "Idle") game.genres.add("Idle");
            if (!game.genres.has("Incremental") && igame.genre == "Incremental") game.genres.add("Incremental");
            if (!game.genres.has("Tycoon") && igame.genre == "Tycoon") game.genres.add("Tycoon");
            if (!game.genres.has("Roguelite") && igame.genre == "Roguelite") game.genres.add("Roguelite");
		}
	});

    if (game.genres.has("Idle")) game.upgrades["c_igr"].lock = false;
    if (game.genres.has("Roguelite")) game.upgrades["c_sc"].lock = false;
    if (game.genres.has("Incremental")) game.upgrades["c_gl"].lock = false;
    if (game.genres.has("Tycoon")) game.upgrades["c_wl"].lock = false;
    if (game.genres.size >= 5) game.upgrades["c_gt"].lock = false;
    
	game.stats.boredom[1] = game.igames.reduce((a,b)=>a+b.boredomGained, 0)
	//game.stats.boredom[2] = [...game.upgrades.b].reduce((a,b)=>a+BOREDOM_UPGRADES[b].cost, 0)
	game.stats.boredom[0] = game.stats.boredom[1] - game.stats.boredom[2] + 0;
	
	game.stats.curiosity[1] = game.igames.reduce((a,b)=>a+b.curiosityGained, 0);
	//game.stats.curiosity[2] = [...game.upgrades.c].reduce((a,b)=>a+CURIOSITY_UPGRADES[b].cost, 0)
	game.stats.curiosity[0] = game.stats.curiosity[1] - game.stats.curiosity[2];
	
	game.stats.mastery[0] = game.igames.reduce((a,b)=>a+b.gameProgress[0]/b.gameProgress[1], 0) * 100;
}

function refreshGames(rand) {
	//game.nextGames = [generateGame(game, "Roguelite")];
	//return;
	
	game.nextGames = [];
	rand = randGen(rand*999999999);
	if (game.igames.length == 0) {
		game.nextGames.push(generateGame(rand, game, "Simulator", {
			layers: 3,
			layerStart: 5,
			layerStep: 3,
			activeSpeed: 4.0,
			idleSpeed: 2.0,
			boredomMult: 0.0025
		}));
		return;
	} else if (game.igames.length == 1) {
		game.nextGames.push(generateGame(rand, game, "Idle", {
			layers: 4,
		}));
		game.nextGames.push(generateGame(rand, game, "Idle", {
			layers: 4,
		}));
		return;
	} else {
	    let allGenres = new Set(GENRES);
//	    let newGenres = Array.from(allGenres.difference(new Set(["Simulator", "Idle"])));
	    let newGenres = Array.from(allGenres.difference(game.genres));
	    if (newGenres.length > 0)
	        game.nextGames.push(generateGame(rand, game, newGenres[Math.floor(rand() * newGenres.length)]));
		for (let i=0; i<game.igameDiscoveryCount-game.nextGames.length; i++) {
			game.nextGames.push(generateGame(rand, game, GENRES[Math.floor(rand() * GENRES.length)]));
			//game.nextGames.push(generateGame(rand, game, GENRES[Math.floor(Math.random() * 3)]));
		}
	}
}

function searchIGame() {
    refreshGames(game.igameSeed);
	const body = $("<div class=\"row gx-4 gy-4\"></div>");
	if (!game.tutorials.discovery) {
	    body.append("<p>Could only find this one for now. Let's try it! Looking forward to completing it.</p>")
	}
	
	const genres = ["Simulator", "Idle", "Incremental", "Simulator", "Idle", "Incremental"];
	for (let igame of game.nextGames) {
		const igameContainer = $("<div></div>", {
			"class": "col-4",
		});
		let igameBody = $("<button></button>", {
			"class": "col-12 btn btn-primary",
			"type": "button",
			on: {
				click: ()=>{
				    game.tutorials.discovery = true;
					addIGame(igame);
					game.igameSeed = game.rand();
					modal.hide();
				}
			}
		});
		igameBody.prop("disabled", true);
		igameBody.append(`<p class="text-center fw-bold m-1">${igame.name}</p>`);
		igameBody.append(`<p class="m-0">Genre: ${igame.genre}</p>`);
		igameBody.append(`<p class="m-0">Layers: ${igame.layers.length}</p>`);
		igameBody.append(`<p class="m-0">Boredom cap: ${igame.boredomCap}</p>`);
		igameBody.append(`<p class="m-0">Estimated time: ${formatToSeconds(Math.sqrt(20 * igame.boredomCap * getIGameBoredomGainMulti(igame) * 1.3 / igame.boredomMult / (Math.pow(igame.idleBankRatio, 2) + 20))*(1+igame.idleBankRatio))}</p>`);
		
		igameContainer.append(igameBody);
		
		body.append(igameContainer);
	}
	
	const modal = createModal("Choose the next game:", body);
}

/*function generateIGame(genre) {
	let igame = generateGame(game, genre);
	let igameContainer = getIGameCardHTML(igame);
	$("#igames").append(igameContainer);
	showDetails(igame);
}*/

function generateTestGames(seed, amt, genre, force=null) {
    let rand = [randGen(seed), randGen(seed), randGen(seed)];
    for (let i=0; i<amt; i++) {
//		addIGame(generateGame(rand, game, "Idle", null));
//		addIGame(generateGame(rand[Math.floor(i/(testAmt/3))], game, "Simulator", force
//      {
//			layers: 4,
//			layerStart: 4,
//			layerStep: 3,
//			activeSpeed: 3.0,
//			idleSpeed: 2.15,
//			boredomMult: 0.0025,
//		}));
//        addIGame(generateGame(rand[Math.floor(i/(testAmt/3))], game, "Idle", force
//      {
//			layers: 5,
//		}));
        addIGame(generateGame(rand[Math.floor(i/(amt/3))], game, genre, force));
	}
}

function addIGame(igame) {
	game.igames.push(igame)
	let igameContainer = getIGameCardHTML(igame);
	$("#igames").append(igameContainer);
	showDetails(igame);
}

function getGlobalBoredomMult() {
	let mult = 1.0;
	if ("c_gl" in game.upgrades)
		mult *= game.upgrades["c_gl"].getEffect();
	return mult;
}
function getGlobalBoredomCapIncrease() {
	let increase = 0.0;
	if ("b_ss" in game.upgrades)
		increase += 20 * game.upgrades["b_ss"].bought;
	return increase;
}
function getGlobalCuriosityMult() {
	let mult = 1.0;
	if ("b_dte" in game.upgrades)
		mult *= game.upgrades["b_dte"].getEffect();
	return mult;
}
function getGlobalFamiliarityMult() {
	let mult = 1.0;
    if ("b_mc" in game.upgrades)
		mult *= game.upgrades["b_mc"].getEffect();
	return mult;
}
function getGlobalIdleSpeedMult() {
	let mult = 1.0;
	return mult;
}
function getGlobalActiveSpeedMult() {
	let mult = 1.0;
	return mult;
}
function getGlobalIdleSpendMult() {
	let mult = 1.0;
	return mult;
}

let game;
function init() {
    game = {};
	game.paused = false;
	game.rand = randGen();
	game.igameSeed = randGen()();
	let stats = {};
	stats.boredom = [0.0, 0.0, 0.0]; // total, gained, spent
	stats.boredomThreshold = 5;
	stats.curiosity = [0.0, 0.0, 0.0];
	stats.mastery = [0];
	game.stats = stats;
	game.igameDiscoveryCount = 3;
	game.igames = igames;
	game.upgrades = {}
	game.genres = new Set();
	game.igameSlots = 1;
	game.activeLimit = 1000;
	game.bc = false;

	game.tutorials = {
	    all: false,
	    intro: false,
	    discovery: false,
	    firstGame: false,
	    idleBank: false,
	    boredom: false,
	    bc: false,
	}

	//refreshGames();

	requestAnimationFrame((ts) => {gameLoop(ts, null, game);});
}

gs = 20;
let testAmt = 90;
let autoPlay = false;
let autoInit = false;
function gameLoop(ts, lastTime, game) {
	if (lastTime === undefined) lastTime = ts;
	const delta = ts - lastTime;
	lastTime = ts;

	if (autoPlay) {
		for (let i=0; i<testAmt; i++) {
		    if (i<testAmt/3) autoStrategyWorst(game, i);
			if (i>=testAmt/3 && i<testAmt/3*2) autoStrategyNaive(game, i);
			if (i>=testAmt/3*2 && i<testAmt) autoStrategyBest(game, i);
        }
		if (game.igames.filter((a)=>!(a.abandoned || a.completed) || canIGameIdle(a)).length == 0) {
			autoPlay = false;
			let strats = [];
			for (let gIdx=0; gIdx<testAmt/3; gIdx++) {
			    let stratRes = [game.igames[testAmt/3*2 + gIdx].gameProgress[0]];
			    for (let s=0; s<3; s++) {
			        let g = game.igames[testAmt/3*s + gIdx];
                    stratRes.push(g.curiosityGained.toFixed(0))
//					stratRes.push(g.layers.map((l,lI)=>getIGameLayerCuriosityGain(g, lI).toFixed(0)).join("/"))
                    stratRes.push((g.gameProgress[0]/g.gameProgress[1]*100).toFixed(2)+"%")
                    stratRes.push([g.gameProgress[0], ...Object.values(g.upgrades).filter((u)=>["fg", "spd", "bdr"].includes(u.id)).sort((a,b)=>a.id.localeCompare(b.id)).map((upg)=>upg.bought)].join("/"))
//                  stratRes.push(g.stepProgress[1])
//                  stratRes.push(g.idleSpeedRatio.toFixed(2))
//                  stratRes.push(g.idleBankRatio.toFixed(2))
			    }
			    strats.push(stratRes);
            }
            strats = strats.sort((a,b)=>a[0]-b[0]).map((a)=>a.slice(1).join("\t"));
            console.log(strats.join("\n"));
		}
	}
	
	
	progressIGames(Math.min(delta, 20));
	if (!game.bc & game.stats.boredom[0] >= 100) {
		$("#main_tab_bc_upgrades").removeClass("blur").prop("disabled", false);
		game.bc = true;
	}
    if ($("#b_upgrades").children().length == 0) {
		createBoredomUpgradesHTML(game, $("#b_upgrades"));
		createCuriosityUpgradesHTML(game, $("#c_upgrades"));
	}
	
	game.igameSlots = 1000;
	if ("c_igr" in game.upgrades && game.upgrades["c_igr"].bought > 0)
	    game.igameSlots += 1; 
	    
    game.igameDiscoveryCount = 3;
	if ("c_sc" in game.upgrades && game.upgrades["c_sc"].bought > 0)
	    game.igameDiscoveryCount += 1;

    game.activeLimit = 1000;
    if ("c_cf" in game.upgrades && game.upgrades["c_cf"].bought > 0)
	    game.activeLimit += 1;
	
	
	if (autoInit) {
		autoInit = false;
		game.upgrades["b_scp"].bought = 1;
//		game.upgrades["b_ss"].bought = 1; // BDCap
//		game.upgrades["c_gl"].bought = 1; // BDR
//		game.upgrades["b_mc"].bought = 2; // Fam
		generateTestGames(888, testAmt, "Roguelite");
//        generateTestGames(888, testAmt, "Simulator", {
//			layers: 4,
//			layerStart: 4,
//			layerStep: 3,
//			activeSpeed: 4,
//			idleSpeed: 2,
//			boredomMult: 0.0025
//		});
		autoPlay = true;
	}
	render(game, delta);
	if (stop) return;
	
	requestAnimationFrame((ts) => {gameLoop(ts, lastTime, game);});
	
}
let stop = false;

init();
