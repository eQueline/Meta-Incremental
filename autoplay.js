function autoBaseTasks(game, igame) {
	if (igame.completed) return true;
	/*if (igame.abandoned) {
		if (!igame.idle && canIGameIdle(igame)) {
			toggleIdle(igame, true);
			return true;
		}
	}*/
	if (igame.canPrestige) {
		prestigeIGame(game, igame, 1);
	}
	return false;
}

function canPurchase(igame, upg) {
    return upg in igame.upgrades && !igame.upgrades[upg].isCompleted() && igame.upgrades[upg].canAfford();
}

function nextCost(igame, upg) {
    return (upg in igame.upgrades && !igame.upgrades[upg].isCompleted()) ? igame.upgrades[upg].getNextCost() : null;
}

function autoPurchase(igame, upg) {
	if (canPurchase(igame, upg)) {
		igame.upgrades[upg].purchase();
		return true;
	}
	return false;
}

// Strategies
function autoStrategyWorst(game, autoGame) {
	let igame;
	if (autoGame != null) 
		igame = game.igames[autoGame];
	else {
		if (game.igames.length == 0) return true;
		igame = game.igames[game.igames.length-1];
	}
	if (autoBaseTasks(game, igame)) return;

	if (igame.abandoned) {
	    toggleIdle(igame, true);
	    return;
	}

	if (!igame.active) {
		toggleActive(igame, true);
		return;
	}
}

function autoStrategyNaive(game, autoGame) {
	let igame;
	if (autoGame != null) 
		igame = game.igames[autoGame];
	else {
		if (game.igames.length == 0) return true;
		igame = game.igames[game.igames.length-1];
	}
	if (autoBaseTasks(game, igame)) return;
	
	if (autoPurchase(igame, "l_ap")) return;
	if (autoPurchase(igame, "fg")) return;
	if (autoPurchase(igame, "spd")) return;
	if (autoPurchase(igame, "bdr")) return;
	if (autoPurchase(igame, "off")) return;

	if (canIGameIdle(igame) && (igame.idleBank - igame.idleThreshold >= 60) || igame.abandoned) {
		toggleIdle(igame, true);
		return;
	} else {
		toggleActive(igame, true);
		return;
	}
}

function autoStrategyBest(game, autoGame) {
	let igame;
	if (autoGame != null)
		igame = game.igames[autoGame];
	else {
		if (game.igames.length == 0) return true;
		igame = game.igames[game.igames.length-1];
	}
	if (autoBaseTasks(game, igame)) return;

    // Immediate bdr|spd
	if (autoPurchase(igame, "bdr")) return;
	if (autoPurchase(igame, "spd")) return;

	if (canPurchase(igame, "fg")) {
        let fgCost = nextCost(igame, "fg");
        let fam = getIGameFamiliarityGain(igame) - igame.familiarity[2];
        let fgFam = (fam + igame.familiarity[2]) * igame.upgrades["fg"].effects[igame.upgrades["fg"].bought] - igame.familiarity[2];

        // Immediate fg+(bdr|spd)
        let bdrCost = nextCost(igame, "bdr");
        if (bdrCost != null && fgFam - fgCost >= bdrCost) {
            autoPurchase(igame, "fg");
            autoPurchase(igame, "bdr");
            return;
        }
        let spdCost = nextCost(igame, "spd");
        if (spdCost != null && fgFam - fgCost >= spdCost) {
            autoPurchase(igame, "fg");
            autoPurchase(igame, "spd");
            return;
        }
	};

	//if (autoPurchase(igame, "off")) return;
	//if (autoPurchase(igame, "l_ap")) return;
	if (canIGameIdle(igame))
        toggleIdle(igame, true);
    else
        toggleActive(igame, true);

    /*let activeSpeed = getIGameSpeedMult(game, igame) * igame.activeSpeed;
    let boredomMult = getIGameBoredomSpeedMult(game, igame);
    let activeRate = activeSpeed / boredomMult / Math.max(igame.played, Number.EPSILON);

    let idleSpeed = canIGameIdle(igame) ? Math.min(activeSpeed / boredomMult * igame.idleSpeedRatio, getIGameIdleSpeedMult(game, igame) * igame.idleSpeed) : 0;
    let idleRate = 8 * idleSpeed / Math.max(igame.idled, Number.EPSILON);

    let terminalIdleSpeed = Math.min(activeSpeed / getIGameBoredomSpeedMult(game, igame, igame.boredomCap) * igame.idleSpeedRatio, getIGameIdleSpeedMult(game, igame) * igame.idleSpeed);
    let bankGainRate = igame.idleBankRatio * terminalIdleSpeed / Math.max(igame.played, Number.EPSILON);
    let bankLossRate = terminalIdleSpeed / Math.max(igame.idled / 8, Number.EPSILON);

    let activeScore = activeRate + bankGainRate;
    let idleScore = idleRate - bankLossRate;
    if (activeScore > idleScore + 0.05) {
        toggleActive(igame, true);
		return;
    } else {
        if (canIGameIdle(igame))
            toggleIdle(igame, true);
        else
            toggleActive(igame, true);
		return;
    }*/
}