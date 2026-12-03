function randGen(seed) {
    if (seed == null) seed = Math.random() * 999999999;
    return function() {
        let t = seed += 0x6D2B79F5;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
}

function formatToSeconds(totalSeconds) {
	if (totalSeconds <= 0) {
		return '00:00:00';
	}
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = Math.floor(totalSeconds % 60);

	return [hours, minutes, seconds]
	.map(unit => String(unit).padStart(2, '0'))
	.join(':');
}

function formatToMilliSeconds(totalSeconds) {
	if (totalSeconds <= 0) {
		return '00:00:00.0';
	}
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = Math.floor(totalSeconds % 60);
	const ms = Math.floor(totalSeconds % 6 * 10);

	return [hours, minutes, seconds]
	.map(unit => String(unit).padStart(2, '0'))
	.join(':') + '.' + String(ms).padStart(1, '0');
}

function resolveBand(rand, base, variance, round=false) {
	let value = base - variance + rand() * variance * 2;
	if (round) value = Math.round(value);
		return value;
}

function shuffleArray(rand, ar) {
    for (let i=ar.length-1; i>0; i--) {
        const j = Math.floor(rand() * (i+1));
        [ar[i], ar[j]] = [ar[j], ar[i]];
    }
    return ar
}

function createCheckbox(id, labelText=null, initial=false, callback=null) {
	let container = $("<div class=\"form-check\"></div>");
	let input = $("<input></input>", {
		"id": id,
		"class": "form-check-input",
		"type": "checkbox",
		"value": ""
	});
	input.checked = initial;
	if (callback != null)
		input.on('change', callback);
	container.append(input);
	if (labelText != null) {
		let label = $("<label></label>", {
			"id": `${id}_label`,
			"class": "form-check-label",
			"for": id,
			"html": labelText
		});
		container.append(label);
	}
	return container;
}

function createSwitch(id, labelText=null, callback=null) {
	let container = $("<div class=\"form-check form-switch\"></div>");
	let input = $("<input></input>", {
		"id": id,
		"class": "form-check-input",
		"type": "checkbox",
		"role": "switch",
	});
	if (callback != null)
		input.on('change', callback);
	container.append(input);
	if (labelText != null) {
		let label = $("<label></label>", {
			"id": `${id}_label`,
			"class": "form-check-label",
			"for": id,
			"html": labelText
		});
		container.append(label);
	}
	return container;
}

function createRadioButtons(id, labelText=null, buttonLabels=[], values=[], callback=null) {
	let container = $("<div class=\"row\"></div>");
	if (labelText != null) {
        container.append($(`<p class="col-3 m-0 d-flex justify-content-center align-items-center">${labelText}</p>`));
    }
	let buttonContainer = $("<div></div>", {
	    "id": id,
	    "class": "col-9 btn-group",
	    "role": "group",
	})
	container.append(buttonContainer);

	for (let i=0; i<buttonLabels.length; i++) {
        let input = $("<input></input>", {
            "id": `${id}_${i}`,
            "name": `${id}_group`,
            "class": "btn-check",
            "type": "radio",
            "autocomplete": "off",
            "value": values[i],
            on: {change: callback}
        });
        buttonContainer.append(input);

        let label = $("<label></label>", {
            "class": "btn btn-outline-primary",
            "for": `${id}_${i}`,
            "html": buttonLabels[i]
        });
        buttonContainer.append(label);
	}
	return container;
}

function setRadioState(id, state, scope=null) {
    if (scope == null) scope = $(this);
    $(`#${id} input[value=${state}]`, scope)[0].checked = true;
}

function createModal(title, body, dismissText="Cancel") {
	const modal = $(`
	<div class="modal fade" tabindex="-1" aria-hidden="true">
	  <div class="modal-dialog modal-xl">
		<div class="modal-content">
		  <div class="modal-header">
			<h4 class="modal-title">${title}</h4>
			<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
		  </div>
		  <div class="modal-body"></div>
		  <div class="modal-footer">
			<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">${dismissText}</button>
		  </div>
		</div>
	  </div>
	</div>
	`);
	$(".modal-body", modal).append(body);
	$("body").append(modal);
	const modalInstance = new bootstrap.Modal(modal);
	
	modal.on("show.bs.modal",  () => $(".btn", body).prop("disabled", true));
	modal.on("shown.bs.modal", () => $(".btn", body).prop("disabled", false));
	modal.on("hide.bs.modal",  () => $(".btn", body).prop("disabled", true));
	modal.on("hidden.bs.modal", ()=>{
		modalInstance.dispose();
		modal.remove();
	});
	
	modalInstance.show();
	return modalInstance;
}