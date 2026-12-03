class Upgrade {
	constructor(rand, resourceName, resource, id, nameDesc, effectBand, effDesc, costs, colorScheme=null, lock=false, obf=false) {
		this.resourceName = resourceName;
		this.resource = resource;
		this.id = id;
		this.nameDesc = nameDesc;
		this.costs = costs;
		this.amt = this.costs.length;
		if (effectBand != null)
			this.effects = new Array(this.amt).fill(1).map((a)=>resolveBand(rand, ...effectBand));
		this.effDesc = effDesc;
		this.colorScheme = colorScheme ?? ["btn-secondary", "btn-success"];
		this.lock = lock;
		this.obf = obf;

		this.bought = 0;
		this.hasLayoutUpdates = true;
		this.generateHtml();
		this.update();
	}
	
	getEffect() {
		return this.effects.slice(0, this.bought).reduce((a,b)=>a*b, 1);
	}
	
	getName() {
		const lastIdx = this.nameDesc.length - 1;
		const curIdx = Math.min(this.bought, this.amt - 1);

		let name = this.nameDesc[Math.min(curIdx, lastIdx)][0];

		if (this.amt > 1 && curIdx >= lastIdx) {
			name += " " + (curIdx - lastIdx + 1);
		}
		return name;
	}
	
	getDesc() {
		const lastIdx = this.nameDesc.length - 1;
		const curIdx = Math.min(this.bought, this.amt - 1);

		let desc = this.nameDesc[Math.min(curIdx, lastIdx)][1];
		return desc;
	}
	
	getEffDesc() {
		let effDesc = this.effDesc;
		if (this.effects != null)
			effDesc = effDesc.replace("%%", this.effects[this.bought - (this.isCompleted()?1:0)].toFixed(2))
		return effDesc;
	}
	
	isCompleted() {
		return this.bought == this.amt;
	}
	
	getNextCost() {
		return this.isCompleted() ? this.costs[this.amt-1] : this.costs[this.bought];
	}
	
	canAfford() {
		return this.getNextCost() <= this.resource[1] - this.resource[2];
	}
	
	generateHtml() {
		if (this.htmlButton != null)
			this.htmlButton.remove();
		this.htmlButton = $("<button></button>",{
			"id": `upg_${this.id}`,
			"class": `btn grid-item mx-1 ${this.colorScheme[0]}`,
			"type": "button",
			on: {
				click: ()=>{this.purchase();}
			},
		});
		
		this.htmlCost = $(`<span class="small fst-italic text-end m-1 px-0">${this.resourceName} cost: ${this.getNextCost()}</span>`);
		this.htmlName = ($(`<span class="fw-bold text-wrap m-1 px-0">${this.getName()}</span>`));
		this.htmlDesc = ($(`<span class="small fst-italic text-wrap m-1 px-0">"${this.getDesc()}"</span>`));
		this.htmlEffDesc = $(`<span class="small text-wrap m-1 px-0">${this.getEffDesc()}</span>`);
		
		this.htmlButton.append(this.htmlCost);
		this.htmlButton.append(this.htmlName);
		this.htmlButton.append(this.htmlDesc);
		this.htmlButton.append(this.htmlEffDesc);
		
		return this.htmlButton;
	}
	
	purchase() {
		//console.log(this.isCompleted());
		//console.log(this.canAfford());
		if (!this.lock && !this.isCompleted() && this.canAfford()) {
			this.resource[2] += this.getNextCost();
			this.bought++;
			this.hasLayoutUpdates = true;
		}
	}
	
	update() {
		if (this.htmlButton == null) return;
		const canAfford = this.canAfford();
		const isCompleted = this.isCompleted();
		if (isCompleted) {
		    if (this.htmlButton.hasClass(this.colorScheme[0]))
			    this.htmlButton.removeClass(this.colorScheme[0]).addClass(this.colorScheme[1]);
        }
		else {
		    if (this.htmlButton.hasClass(this.colorScheme[1]))
			    this.htmlButton.removeClass(this.colorScheme[1]).addClass(this.colorScheme[0]);
        }
		this.htmlButton.prop("disabled", this.lock || !canAfford || isCompleted || this.obf);
		if (this.obf) {
			this.htmlButton.addClass("blur");
		}
		
		if (this.hasLayoutUpdates) {
		    this.hasLayoutUpdates = false;
            this.htmlCost.text(`(${this.bought}) ${this.resourceName} cost: ${this.getNextCost()}`);
            this.htmlName.text(this.getName());
            this.htmlDesc.text(this.getDesc());
            this.htmlEffDesc.html(this.getEffDesc());
        }
	}
}

function upgradeBoughtAmt(game, upgId) {
    return upgId in game.upgrades ? game.upgrades[upgId].bought : 0;
}