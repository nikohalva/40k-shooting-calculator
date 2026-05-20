let shooterCount = 0;

// Parse damage value to average
function parseDamage(val) {
    const map = {
        '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6,
        'd3': 2, 'd6': 3.5, 'd3+3': 5, '2d3': 4,
        'd6+1': 4.5, 'd6+2': 5.5, '2d6': 7
    };
    return map[val] || parseFloat(val) || 1;
}

function createShooterHTML(id) {
    return `
    <div class="shooter-card" id="shooter-${id}">
        <div class="shooter-card-header">
            <h3>Weapon ${id}</h3>
            <button class="btn-remove" onclick="removeShooter(${id})">Remove</button>
        </div>
        <div class="input-row">
            <div class="input-group-sm">
                <label>Attacks</label>
                <input type="number" id="s${id}-attacks" value="2" min="1" max="100">
            </div>
            <div class="input-group-sm">
                <label>BS</label>
                <select id="s${id}-bs">
                    <option value="2">2+</option>
                    <option value="3" selected>3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                    <option value="6">6+</option>
                </select>
            </div>
            <div class="input-group-sm">
                <label>Strength</label>
                <input type="number" id="s${id}-strength" value="4" min="1" max="20">
            </div>
            <div class="input-group-sm">
                <label>AP</label>
                <select id="s${id}-ap">
                    <option value="0">0</option>
                    <option value="-1" selected>-1</option>
                    <option value="-2">-2</option>
                    <option value="-3">-3</option>
                    <option value="-4">-4</option>
                    <option value="-5">-5</option>
                    <option value="-6">-6</option>
                </select>
            </div>
            <div class="input-group-sm">
                <label>Damage</label>
                <select id="s${id}-damage">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="d3">D3</option>
                    <option value="d6">D6</option>
                    <option value="d3+3">D3+3</option>
                    <option value="2d3">2D3</option>
                    <option value="d6+1">D6+1</option>
                    <option value="d6+2">D6+2</option>
                    <option value="2d6">2D6</option>
                </select>
            </div>
        </div>
        <div class="input-row">
            <div class="input-group-sm">
                <label>Hit Mod</label>
                <select id="s${id}-hitMod">
                    <option value="-1">-1</option>
                    <option value="0" selected>0</option>
                    <option value="1">+1</option>
                </select>
            </div>
            <div class="input-group-sm">
                <label>Wound Mod</label>
                <select id="s${id}-woundMod">
                    <option value="-1">-1</option>
                    <option value="0" selected>0</option>
                    <option value="1">+1</option>
                </select>
            </div>
        </div>
        <div class="abilities-row">
            <label><input type="checkbox" id="s${id}-torrent"> Torrent</label>
            <label><input type="checkbox" id="s${id}-lethalHits"> Lethal Hits</label>
            <label><input type="checkbox" id="s${id}-sustainedHits"> Sustained
                <span class="sub-input"><input type="number" id="s${id}-sustainedCount" value="1" min="1" max="6"></span>
            </label>
            <label><input type="checkbox" id="s${id}-devastatingWounds"> Devastating</label>
            <label><input type="checkbox" id="s${id}-twinLinked"> Twin-linked</label>
            <label><input type="checkbox" id="s${id}-blast"> Blast</label>
            <label><input type="checkbox" id="s${id}-critHit5"> Crit 5+</label>
            <label><input type="checkbox" id="s${id}-antiX"> Anti
                <span class="sub-input"><select id="s${id}-antiXValue">
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4" selected>4+</option>
                    <option value="5">5+</option>
                </select></span>
            </label>
            <label><input type="checkbox" id="s${id}-rerollHits"> RR Hit 1s</label>
            <label><input type="checkbox" id="s${id}-rerollAllHits"> RR All Hits</label>
            <label><input type="checkbox" id="s${id}-rerollWounds"> RR Wound 1s</label>
            <label><input type="checkbox" id="s${id}-rerollAllWounds"> RR All Wounds</label>
        </div>
    </div>`;
}

function addShooter() {
    shooterCount++;
    const list = document.getElementById('shootersList');
    list.insertAdjacentHTML('beforeend', createShooterHTML(shooterCount));
}

function removeShooter(id) {
    const card = document.getElementById(`shooter-${id}`);
    if (card) card.remove();
}

function getShooterIds() {
    const cards = document.querySelectorAll('.shooter-card');
    return Array.from(cards).map(c => parseInt(c.id.replace('shooter-', '')));
}

function readShooter(id) {
    return {
        id,
        attacks: parseInt(document.getElementById(`s${id}-attacks`).value),
        bs: parseInt(document.getElementById(`s${id}-bs`).value),
        strength: parseInt(document.getElementById(`s${id}-strength`).value),
        ap: parseInt(document.getElementById(`s${id}-ap`).value),
        damageVal: document.getElementById(`s${id}-damage`).value,
        hitMod: parseInt(document.getElementById(`s${id}-hitMod`).value),
        woundMod: parseInt(document.getElementById(`s${id}-woundMod`).value),
        torrent: document.getElementById(`s${id}-torrent`).checked,
        lethalHits: document.getElementById(`s${id}-lethalHits`).checked,
        sustainedHits: document.getElementById(`s${id}-sustainedHits`).checked,
        sustainedCount: parseInt(document.getElementById(`s${id}-sustainedCount`).value) || 1,
        devastatingWounds: document.getElementById(`s${id}-devastatingWounds`).checked,
        twinLinked: document.getElementById(`s${id}-twinLinked`).checked,
        blast: document.getElementById(`s${id}-blast`).checked,
        critHit5: document.getElementById(`s${id}-critHit5`).checked,
        antiX: document.getElementById(`s${id}-antiX`).checked,
        antiXValue: parseInt(document.getElementById(`s${id}-antiXValue`).value) || 4,
        rerollHitOnes: document.getElementById(`s${id}-rerollHits`).checked,
        rerollAllHits: document.getElementById(`s${id}-rerollAllHits`).checked,
        rerollWoundOnes: document.getElementById(`s${id}-rerollWounds`).checked,
        rerollAllWounds: document.getElementById(`s${id}-rerollAllWounds`).checked,
    };
}

function readTarget() {
    return {
        toughness: parseInt(document.getElementById('toughness').value),
        save: parseInt(document.getElementById('save').value),
        invuln: parseInt(document.getElementById('invuln').value),
        fnp: parseInt(document.getElementById('fnp').value),
        woundsPerModel: parseInt(document.getElementById('wounds').value),
        modelCount: parseInt(document.getElementById('modelCount').value),
    };
}

function calculateShooter(shooter, target) {
    const log = [];
    const { toughness, save, invuln, fnp, woundsPerModel, modelCount } = target;
    let { attacks, bs, strength, ap, damageVal, hitMod, woundMod } = shooter;
    const damage = parseDamage(damageVal);

    log.push({ type: 'header', text: `WEAPON ${shooter.id}: A${attacks} BS${bs}+ S${strength} AP${ap} D${damageVal.toString().toUpperCase()}` });

    // Blast
    if (shooter.blast) {
        const bonus = Math.floor(modelCount / 5);
        attacks += bonus;
        log.push({ type: 'ability', text: `Blast: +${bonus} attacks (${modelCount} models in unit) → ${attacks} total attacks` });
    }

    const critHitThreshold = shooter.critHit5 ? 5 : 6;
    const critWoundThreshold = shooter.antiX ? shooter.antiXValue : 6;

    if (shooter.critHit5) log.push({ type: 'ability', text: `Critical Hit on 5+ (threshold: ${critHitThreshold}+)` });
    if (shooter.antiX) log.push({ type: 'ability', text: `Anti-X: Critical wound threshold set to ${critWoundThreshold}+` });

    // =====================
    // STEP A: HIT ROLLS
    // =====================
    log.push({ type: 'step', text: 'STEP A: Hit Rolls' });

    let expectedNormalHits = 0;
    let expectedCritHits = 0;

    if (shooter.torrent) {
        expectedNormalHits = attacks;
        expectedCritHits = 0;
        log.push({ type: 'detail', text: `Torrent: All ${attacks} attacks auto-hit (no hit roll)` });
        log.push({ type: 'result', text: `→ ${attacks.toFixed(2)} hits (all normal, 0 crits)` });
    } else {
        const effectiveHitTarget = Math.max(2, Math.min(6, bs - hitMod));
        log.push({ type: 'detail', text: `BS ${bs}+ with modifier ${hitMod >= 0 ? '+' : ''}${hitMod} → need ${effectiveHitTarget}+ to hit` });

        let pMiss = 0, pNormalHit = 0, pCritHit = 0;

        for (let die = 1; die <= 6; die++) {
            if (die === 1) {
                pMiss += 1 / 6;
            } else if (die >= critHitThreshold) {
                pCritHit += 1 / 6;
            } else if (die >= effectiveHitTarget) {
                pNormalHit += 1 / 6;
            } else {
                pMiss += 1 / 6;
            }
        }

        log.push({ type: 'detail', text: `Base probabilities: ${(pNormalHit * 100).toFixed(1)}% normal hit, ${(pCritHit * 100).toFixed(1)}% crit hit, ${(pMiss * 100).toFixed(1)}% miss` });

        // Apply re-rolls
        if (shooter.rerollAllHits) {
            const addedNormal = pMiss * pNormalHit;
            const addedCrit = pMiss * pCritHit;
            pMiss = pMiss * pMiss;
            pNormalHit += addedNormal;
            pCritHit += addedCrit;
            log.push({ type: 'ability', text: `Re-roll all failed hits → ${(pNormalHit * 100).toFixed(1)}% normal, ${(pCritHit * 100).toFixed(1)}% crit, ${(pMiss * 100).toFixed(1)}% miss` });
        } else if (shooter.rerollHitOnes) {
            const pOnes = 1 / 6;
            const addedNormal = pOnes * pNormalHit;
            const addedCrit = pOnes * pCritHit;
            pNormalHit += addedNormal;
            pCritHit += addedCrit;
            pMiss -= pOnes * (1 - pMiss);
            log.push({ type: 'ability', text: `Re-roll 1s to hit → ${(pNormalHit * 100).toFixed(1)}% normal, ${(pCritHit * 100).toFixed(1)}% crit` });
        }

        expectedNormalHits = attacks * pNormalHit;
        expectedCritHits = attacks * pCritHit;
        log.push({ type: 'result', text: `→ ${expectedNormalHits.toFixed(2)} normal hits + ${expectedCritHits.toFixed(2)} critical hits` });
    }

    // Sustained Hits
    let sustainedExtraHits = 0;
    if (shooter.sustainedHits) {
        sustainedExtraHits = expectedCritHits * shooter.sustainedCount;
        log.push({ type: 'ability', text: `Sustained Hits ${shooter.sustainedCount}: ${expectedCritHits.toFixed(2)} crits × ${shooter.sustainedCount} = +${sustainedExtraHits.toFixed(2)} extra hits` });
    }

    // Lethal Hits
    let lethalAutoWounds = 0;
    if (shooter.lethalHits) {
        lethalAutoWounds = expectedCritHits;
        log.push({ type: 'ability', text: `Lethal Hits: ${expectedCritHits.toFixed(2)} crit hits auto-wound (skip wound roll)` });
    }

    // Hits proceeding to wound roll
    let hitsToWound = expectedNormalHits + sustainedExtraHits;
    if (!shooter.lethalHits) {
        hitsToWound += expectedCritHits;
    }

    const totalHits = expectedNormalHits + expectedCritHits + sustainedExtraHits;
    log.push({ type: 'result', text: `→ Total hits: ${totalHits.toFixed(2)} | Proceeding to wound roll: ${hitsToWound.toFixed(2)}` });

    // =====================
    // STEP B: WOUND ROLLS
    // =====================
    log.push({ type: 'step', text: 'STEP B: Wound Rolls' });

    let baseWoundTarget;
    if (strength >= 2 * toughness) {
        baseWoundTarget = 2;
        log.push({ type: 'detail', text: `S${strength} ≥ 2×T${toughness} → wound on 2+` });
    } else if (strength > toughness) {
        baseWoundTarget = 3;
        log.push({ type: 'detail', text: `S${strength} > T${toughness} → wound on 3+` });
    } else if (strength === toughness) {
        baseWoundTarget = 4;
        log.push({ type: 'detail', text: `S${strength} = T${toughness} → wound on 4+` });
    } else if (strength * 2 <= toughness) {
        baseWoundTarget = 6;
        log.push({ type: 'detail', text: `S${strength} ≤ ½×T${toughness} → wound on 6+` });
    } else {
        baseWoundTarget = 5;
        log.push({ type: 'detail', text: `S${strength} < T${toughness} → wound on 5+` });
    }

    const effectiveWoundTarget = Math.max(2, Math.min(6, baseWoundTarget - woundMod));
    if (woundMod !== 0) {
        log.push({ type: 'detail', text: `Wound modifier ${woundMod >= 0 ? '+' : ''}${woundMod} → effective wound target: ${effectiveWoundTarget}+` });
    }

    let pWoundMiss = 0, pNormalWound = 0, pCritWound = 0;

    for (let die = 1; die <= 6; die++) {
        if (die === 1) {
            pWoundMiss += 1 / 6;
        } else if (die >= critWoundThreshold) {
            pCritWound += 1 / 6;
        } else if (die >= effectiveWoundTarget) {
            pNormalWound += 1 / 6;
        } else {
            pWoundMiss += 1 / 6;
        }
    }

    log.push({ type: 'detail', text: `Wound probabilities: ${(pNormalWound * 100).toFixed(1)}% normal, ${(pCritWound * 100).toFixed(1)}% crit, ${(pWoundMiss * 100).toFixed(1)}% miss` });

    // Apply wound re-rolls
    const effectiveRerollAllWounds = shooter.rerollAllWounds || shooter.twinLinked;
    if (effectiveRerollAllWounds) {
        const addedNormal = pWoundMiss * pNormalWound;
        const addedCrit = pWoundMiss * pCritWound;
        pNormalWound += addedNormal;
        pCritWound += addedCrit;
        pWoundMiss = pWoundMiss * pWoundMiss;
        const source = shooter.twinLinked ? 'Twin-linked' : 'Re-roll all wounds';
        log.push({ type: 'ability', text: `${source}: → ${(pNormalWound * 100).toFixed(1)}% normal, ${(pCritWound * 100).toFixed(1)}% crit, ${(pWoundMiss * 100).toFixed(1)}% miss` });
    } else if (shooter.rerollWoundOnes) {
        const pOnes = 1 / 6;
        const addedNormal = pOnes * pNormalWound;
        const addedCrit = pOnes * pCritWound;
        pNormalWound += addedNormal;
        pCritWound += addedCrit;
        pWoundMiss -= pOnes * (1 - pWoundMiss);
        log.push({ type: 'ability', text: `Re-roll wound 1s: → ${(pNormalWound * 100).toFixed(1)}% normal, ${(pCritWound * 100).toFixed(1)}% crit` });
    }

    const normalWounds = hitsToWound * pNormalWound;
    const critWounds = hitsToWound * pCritWound;

    // Devastating Wounds
    let devastatingMortalWounds = 0;
    let woundsToSave;
    if (shooter.devastatingWounds) {
        devastatingMortalWounds = critWounds;
        woundsToSave = normalWounds + lethalAutoWounds;
        log.push({ type: 'ability', text: `Devastating Wounds: ${critWounds.toFixed(2)} crit wounds bypass saves as mortal wounds` });
    } else {
        woundsToSave = normalWounds + critWounds + lethalAutoWounds;
    }

    const totalWounds = normalWounds + critWounds + lethalAutoWounds;
    log.push({ type: 'result', text: `→ ${normalWounds.toFixed(2)} normal wounds + ${critWounds.toFixed(2)} crit wounds + ${lethalAutoWounds.toFixed(2)} lethal auto-wounds = ${totalWounds.toFixed(2)} total` });

    // =====================
    // STEP C: SAVING THROWS
    // =====================
    log.push({ type: 'step', text: 'STEP C: Saving Throws' });

    let modifiedSave = save - ap;
    let effectiveSave = modifiedSave;

    log.push({ type: 'detail', text: `Base save ${save}+ modified by AP${ap} → ${modifiedSave}+` });

    if (invuln > 0 && (effectiveSave > invuln || effectiveSave > 6)) {
        effectiveSave = invuln;
        log.push({ type: 'detail', text: `Invulnerable save ${invuln}++ is better → using ${invuln}+` });
    }

    let saveProb;
    if (effectiveSave > 6) {
        saveProb = 0;
        log.push({ type: 'detail', text: `No save possible (target > 6)` });
    } else {
        effectiveSave = Math.max(2, effectiveSave);
        saveProb = (7 - effectiveSave) / 6;
        log.push({ type: 'detail', text: `Effective save: ${effectiveSave}+ (${(saveProb * 100).toFixed(1)}% success, ${((1 - saveProb) * 100).toFixed(1)}% fail)` });
    }

    const failSaveProb = 1 - saveProb;
    const failedSaves = woundsToSave * failSaveProb;
    const totalUnsaved = failedSaves + devastatingMortalWounds;

    log.push({ type: 'result', text: `→ ${woundsToSave.toFixed(2)} wounds to save × ${(failSaveProb * 100).toFixed(1)}% fail = ${failedSaves.toFixed(2)} failed saves` });
    if (devastatingMortalWounds > 0) {
        log.push({ type: 'result', text: `→ + ${devastatingMortalWounds.toFixed(2)} devastating mortal wounds = ${totalUnsaved.toFixed(2)} total unsaved` });
    }

    // =====================
    // STEP D: DAMAGE
    // =====================
    log.push({ type: 'step', text: 'STEP D: Inflict Damage' });

    let fnpMultiplier = 1;
    if (fnp > 0) {
        const fnpProb = (7 - fnp) / 6;
        fnpMultiplier = 1 - fnpProb;
        log.push({ type: 'detail', text: `Feel No Pain ${fnp}+: each wound point has ${(fnpMultiplier * 100).toFixed(1)}% chance of sticking` });
    }

    const totalDamage = totalUnsaved * damage * fnpMultiplier;
    log.push({ type: 'detail', text: `${totalUnsaved.toFixed(2)} unsaved × ${damage} damage × ${(fnpMultiplier * 100).toFixed(1)}% FNP pass-through = ${totalDamage.toFixed(2)} total damage` });

    // Models killed
    let modelsKilled;
    const effectiveDamagePerWound = damage * fnpMultiplier;
    if (effectiveDamagePerWound >= woundsPerModel) {
        modelsKilled = totalUnsaved;
        log.push({ type: 'detail', text: `Damage per wound (${effectiveDamagePerWound.toFixed(1)}) ≥ wounds per model (${woundsPerModel}) → each unsaved kills a model` });
    } else {
        const woundsNeededPerKill = Math.ceil(woundsPerModel / effectiveDamagePerWound);
        modelsKilled = totalUnsaved / woundsNeededPerKill;
        log.push({ type: 'detail', text: `Need ~${woundsNeededPerKill} unsaved wounds to kill a ${woundsPerModel}W model` });
    }

    log.push({ type: 'final', text: `→ RESULT: ${totalDamage.toFixed(2)} damage, ${modelsKilled.toFixed(2)} models killed` });

    return {
        totalHits,
        totalWounds,
        totalUnsaved,
        totalDamage,
        modelsKilled,
        log
    };
}

function calculateAll() {
    const ids = getShooterIds();
    if (ids.length === 0) return;

    const target = readTarget();
    const allResults = [];
    const allLogs = [];

    let combinedHits = 0, combinedWounds = 0, combinedUnsaved = 0, combinedDamage = 0, combinedKills = 0;

    // Clear previous per-shooter results
    document.getElementById('shooterResults').innerHTML = '';

    for (const id of ids) {
        const shooter = readShooter(id);
        const result = calculateShooter(shooter, target);
        allResults.push(result);
        allLogs.push(...result.log);

        combinedHits += result.totalHits;
        combinedWounds += result.totalWounds;
        combinedUnsaved += result.totalUnsaved;
        combinedDamage += result.totalDamage;
        combinedKills += result.modelsKilled;

        // Per-shooter result card
        const shooterResultHTML = `
        <div class="shooter-result visible">
            <h3>Weapon ${id}</h3>
            <div class="result-grid">
                <div class="result-item">
                    <span class="result-label">Hits</span>
                    <span class="result-value">${result.totalHits.toFixed(2)}</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Wounds</span>
                    <span class="result-value">${result.totalWounds.toFixed(2)}</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Unsaved</span>
                    <span class="result-value">${result.totalUnsaved.toFixed(2)}</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Damage</span>
                    <span class="result-value">${result.totalDamage.toFixed(2)}</span>
                </div>
                <div class="result-item highlight">
                    <span class="result-label">Models Killed</span>
                    <span class="result-value">${result.modelsKilled.toFixed(2)}</span>
                </div>
            </div>
        </div>`;
        document.getElementById('shooterResults').insertAdjacentHTML('beforeend', shooterResultHTML);
    }

    // Combined results
    const combinedHTML = `
        <div class="result-item">
            <span class="result-label">Total Hits</span>
            <span class="result-value">${combinedHits.toFixed(2)}</span>
        </div>
        <div class="result-item">
            <span class="result-label">Total Wounds</span>
            <span class="result-value">${combinedWounds.toFixed(2)}</span>
        </div>
        <div class="result-item">
            <span class="result-label">Failed Saves</span>
            <span class="result-value">${combinedUnsaved.toFixed(2)}</span>
        </div>
        <div class="result-item">
            <span class="result-label">Total Damage</span>
            <span class="result-value">${combinedDamage.toFixed(2)}</span>
        </div>
        <div class="result-item highlight">
            <span class="result-label">Models Killed</span>
            <span class="result-value">${combinedKills.toFixed(2)}</span>
        </div>`;
    document.getElementById('combinedResults').innerHTML = combinedHTML;
    document.getElementById('results').classList.add('visible');

    // Render log
    let logHTML = '';
    for (const entry of allLogs) {
        logHTML += `<div class="log-${entry.type}">${entry.text}</div>`;
    }
    document.getElementById('logContent').innerHTML = logHTML;
    document.getElementById('logSection').classList.add('visible');
}

// Initialize with one shooter on page load
document.addEventListener('DOMContentLoaded', () => {
    addShooter();
});
