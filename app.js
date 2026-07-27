// ==========================================
// 1. SOUND FX SYNTHESISER class
// ==========================================
class HighTechAudio {
    constructor() {
        this.ctx = null;
        this.muted = false;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playClick() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1400, now + 0.05);

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        osc.start(now);
        osc.stop(now + 0.06);
    }

    playToggle() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.setValueAtTime(600, now + 0.04);

        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

        osc.start(now);
        osc.stop(now + 0.1);
    }

    playSwoosh() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        
        // Low sub-bass whoosh
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.28);

        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

        osc.start(now);
        osc.stop(now + 0.29);

        // High crackling discharge
        const oscC = this.ctx.createOscillator();
        const gainC = this.ctx.createGain();
        oscC.connect(gainC);
        gainC.connect(this.ctx.destination);
        oscC.type = 'sawtooth';
        oscC.frequency.setValueAtTime(1000, now);
        oscC.frequency.exponentialRampToValueAtTime(100, now + 0.15);
        gainC.gain.setValueAtTime(0.02, now);
        gainC.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        
        oscC.start(now);
        oscC.stop(now + 0.16);
    }

    playSuccess() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Major Chords)

        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + (idx * 0.05));
            gain.gain.setValueAtTime(0.06, now + (idx * 0.05));
            gain.gain.exponentialRampToValueAtTime(0.001, now + (idx * 0.05) + 0.35);

            osc.start(now + (idx * 0.05));
            osc.stop(now + (idx * 0.05) + 0.35);
        });
    }

    playFail() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(100, now + 0.2);

        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        osc.start(now);
        osc.stop(now + 0.2);
    }
}

const sfx = new HighTechAudio();

// ==========================================
// 2. COSMIC CANVAS PARTICLES ENGINE
// ==========================================
const canvas = document.getElementById('space-bg');
const ctx = canvas.getContext('2d');

let stars = [];
const numStars = 120;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Initialize Stars
for (let i = 0; i < numStars; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        speedX: Math.random() * 0.12 - 0.06,
        speedY: Math.random() * 0.12 - 0.06,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleDir: Math.random() > 0.5 ? 1 : -1,
        color: Math.random() > 0.6 ? '#00f3ff' : (Math.random() > 0.6 ? '#bd00ff' : '#ffffff')
    });
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw subtle nebula ambient background glow
    const grad = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 50, canvas.width / 2, canvas.height / 2, canvas.width);
    grad.addColorStop(0, '#0a0928');
    grad.addColorStop(0.5, '#050616');
    grad.addColorStop(1, '#020308');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw and update stars
    stars.forEach(star => {
        // Move slowly
        star.x += star.speedX;
        star.y += star.speedY;

        // Wrap boundaries
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;

        // Twinkle
        star.alpha += star.twinkleSpeed * star.twinkleDir;
        if (star.alpha > 0.95 || star.alpha < 0.15) {
            star.twinkleDir *= -1;
        }

        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.alpha;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1.0;
    requestAnimationFrame(animateStars);
}
requestAnimationFrame(animateStars);


// ==========================================
// 3. MAIN GAME STATE ENGINE
// ==========================================
const gameState = {
    audioInitialized: false,
    
    // Trio mode balances
    astronautCoins: 12654000,
    robotCoins: 20000000,
    foxCoins: 8412300,

    // Parkour mode metrics
    pkCoins: 1500,
    pkGems: 82,
    runnerSpeed: 50,
    gravityPower: -10, // -10 corresponds to -1.0G
    gravityFlipsCount: 0,
    isBootsUpgraded: false,
    isShieldUpgraded: false,

    // Clicker mode metrics
    clickerCoins: 1000,
    earnPerTap: 1,
    profitPerHour: 0,
    maxEnergy: 1000,
    currentEnergy: 1000,

    // Clicker Upgrade inventories
    upgrades: {
        thruster: { level: 0, cost: 100, costScale: 1.6, rate: 50 },
        portal: { level: 0, cost: 450, costScale: 1.7, rate: 250 },
        visor: { level: 0, cost: 1800, costScale: 1.85, rate: 1200 },
        reactor: { level: 0, cost: 10000, costScale: 2.1, rate: 8000 }
    },

    // Missions check states
    missions: {
        daily: { claimed: false, reward: 500 },
        invert: { claimed: false, reward: 1500, targetFlips: 5 },
        join: { claimed: false, reward: 2500 }
    }
};

// Start Screen overlay closure
document.getElementById('btn-start').addEventListener('click', () => {
    sfx.init();
    sfx.playSuccess();
    document.getElementById('intro-modal').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('intro-modal').classList.add('hidden');
    }, 400);
});

// Sound toggler
const soundToggleBtn = document.getElementById('sound-toggle');
const iconOn = document.getElementById('sound-icon-on');
const iconOff = document.getElementById('sound-icon-off');

soundToggleBtn.addEventListener('click', () => {
    sfx.muted = !sfx.muted;
    if (sfx.muted) {
        iconOn.classList.add('hidden');
        iconOff.classList.remove('hidden');
        soundToggleBtn.classList.add('muted');
    } else {
        iconOn.classList.remove('hidden');
        iconOff.classList.add('hidden');
        soundToggleBtn.classList.remove('muted');
        sfx.init();
        sfx.playClick();
    }
});


// ==========================================
// 4. MAIN HUD SCENE ROUTER
// ==========================================
const navButtons = document.querySelectorAll('.hud-nav button');
const scenes = document.querySelectorAll('.scene');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetScene = btn.getAttribute('data-target');
        
        // Remove active states
        navButtons.forEach(b => b.classList.remove('active'));
        scenes.forEach(s => s.classList.remove('active'));

        // Set active states
        btn.classList.add('active');
        const activeScene = document.getElementById(`scene-${targetScene}`);
        if (activeScene) {
            activeScene.classList.add('active');
        }

        sfx.playToggle();
    });
});


// ==========================================
// 5. INTERACTIFS: COSMIC TRIO VIEWPORTS
// ==========================================
// Clicking phone cards puts them in active zoom state
const phones = document.querySelectorAll('.phone-wrapper');
phones.forEach(phone => {
    phone.addEventListener('click', (e) => {
        // Only trigger focus change if not clicking buttons or portals directly
        if (e.target.closest('.footer-btn') || e.target.closest('.portal-container')) return;
        
        phones.forEach(p => p.classList.remove('active-focus'));
        phone.classList.add('active-focus');
        sfx.playClick();
    });
});

// Setup click action on Portals in Trio Showrooms
function spawnFloatText(element, text, colorClass) {
    const rect = element.getBoundingClientRect();
    const floating = document.createElement('div');
    floating.className = `float-click-val ${colorClass}`;
    floating.innerText = text;
    
    // Position floating item randomly inside portal frame bounds
    const offsetX = Math.random() * 60 - 30;
    const offsetY = Math.random() * 60 - 30;
    
    floating.style.left = `${rect.left + rect.width / 2 + offsetX}px`;
    floating.style.top = `${rect.top + rect.height / 2 + offsetY}px`;
    floating.style.position = 'fixed';
    
    document.body.appendChild(floating);
    
    // Auto-destruct after duration
    setTimeout(() => {
        floating.remove();
    }, 720);
}

// Astronaut tap portal
document.querySelector('#phone-astronaut .portal-container').addEventListener('click', function(e) {
    gameState.astronautCoins += 15;
    document.getElementById('astro-coins').innerText = gameState.astronautCoins.toLocaleString();
    spawnFloatText(this, '+15', 'pink-glow');
    sfx.playClick();
});

// Robot tap portal
document.querySelector('#phone-robot .portal-container').addEventListener('click', function(e) {
    gameState.robotCoins += 25;
    document.getElementById('robot-coins').innerText = gameState.robotCoins.toLocaleString();
    spawnFloatText(this, '+25', 'blue-glow');
    sfx.playClick();
});

// Fox tap portal
document.querySelector('#phone-fox .portal-container').addEventListener('click', function(e) {
    gameState.foxCoins += 18;
    document.getElementById('fox-coins').innerText = gameState.foxCoins.toLocaleString();
    spawnFloatText(this, '+18', 'yellow-glow');
    sfx.playClick();
});


// ==========================================
// 6. INTERACTIFS: PARKOUR RUNNER PORTAL
// ==========================================
const tapGameArea = document.getElementById('parkour-tap-area');
const runnerSprite = document.getElementById('runner-sprite');

// Slider controls
const speedSlider = document.getElementById('slider-speed');
const speedText = document.getElementById('val-speed');
const hudSpeedText = document.getElementById('hud-val-speed');

speedSlider.addEventListener('input', () => {
    gameState.runnerSpeed = parseInt(speedSlider.value);
    speedText.innerText = `${gameState.runnerSpeed} m/s`;
    hudSpeedText.innerText = `${gameState.runnerSpeed}M/S`;
    
    // Dynamically accelerate background grid scroll speed
    const duration = 200 / gameState.runnerSpeed;
    document.querySelector('.bg-parallax-grid').style.animationDuration = `${duration}s`;
});

const gravitySlider = document.getElementById('slider-gravity');
const gravityText = document.getElementById('val-gravity');
const hudGText = document.getElementById('hud-val-g');

function updateGravityVisual(val) {
    const gVal = (val / 10).toFixed(1);
    const isInverted = runnerSprite.classList.contains('runner-upsidedown');
    gravityText.innerText = `${isInverted ? '-' : '+'}${gVal} G (${isInverted ? 'Inverted' : 'Standard'})`;
    hudGText.innerText = `${isInverted ? '-' : '+'}${gVal}G`;
}

gravitySlider.addEventListener('input', () => {
    gameState.gravityPower = parseInt(gravitySlider.value);
    updateGravityVisual(gameState.gravityPower);
});

// Gravity flip actions
function triggerGravityFlip() {
    const isInverted = runnerSprite.classList.contains('runner-upsidedown');
    sfx.playSwoosh();
    
    if (isInverted) {
        runnerSprite.classList.remove('runner-upsidedown');
        runnerSprite.classList.add('runner-rightside');
    } else {
        runnerSprite.classList.add('runner-upsidedown');
        runnerSprite.classList.remove('runner-rightside');
    }

    gameState.gravityFlipsCount++;
    updateGravityVisual(gameState.gravityPower);

    // Give some coins simulation on flips
    const reward = Math.floor(Math.random() * 8 + 4);
    gameState.pkCoins += reward;
    document.getElementById('pk-coins').innerText = gameState.pkCoins.toLocaleString();
    document.getElementById('pk-hud-coins').innerText = gameState.pkCoins.toLocaleString();
    
    // Spawn floating coins inside phone screen
    spawnFloatText(runnerSprite, `+${reward}🪙`, 'text-cyan');

    // Trigger ring particle pulse indicators
    const ring1 = document.getElementById('test-ring-1');
    const ring2 = document.getElementById('test-ring-2');
    
    ring1.style.transform = 'scale(1.3)';
    ring2.style.transform = 'scale(1.3)';
    setTimeout(() => {
        ring1.style.transform = 'scale(1.0)';
        ring2.style.transform = 'scale(1.0)';
    }, 150);

    // Update invert task condition if playing Tap-to-earn
    const invertTaskBtn = document.querySelector('#task-invert .claim-task-btn');
    if (!gameState.missions.invert.claimed) {
        if (gameState.gravityFlipsCount >= gameState.missions.invert.targetFlips) {
            invertTaskBtn.classList.remove('disabled');
            invertTaskBtn.removeAttribute('disabled');
            invertTaskBtn.innerText = 'CLAIM';
            document.querySelector('#task-invert .t-reward').innerText = 'Status: READY FOR CLAIM!';
        } else {
            document.querySelector('#task-invert .t-reward').innerText = `Flip gravity ${gameState.gravityFlipsCount}/${gameState.missions.invert.targetFlips} times`;
        }
    }
}

tapGameArea.addEventListener('click', triggerGravityFlip);

// Upgrades inside Parkour view
document.getElementById('upg-boots').querySelector('button').addEventListener('click', function() {
    if (gameState.pkCoins >= 350 && !gameState.isBootsUpgraded) {
        gameState.pkCoins -= 350;
        gameState.isBootsUpgraded = true;
        this.innerText = 'MAX LEVEL';
        this.classList.add('disabled');
        this.setAttribute('disabled', 'true');
        
        document.getElementById('pk-coins').innerText = gameState.pkCoins.toLocaleString();
        document.getElementById('pk-hud-coins').innerText = gameState.pkCoins.toLocaleString();
        
        // Increase maximum speed limit of boots
        speedSlider.max = 220;
        
        sfx.playSuccess();
    } else if (gameState.pkCoins < 350) {
        sfx.playFail();
    }
});

document.getElementById('upg-shield').querySelector('button').addEventListener('click', function() {
    if (gameState.pkCoins >= 800 && !gameState.isShieldUpgraded) {
        gameState.pkCoins -= 800;
        gameState.isShieldUpgraded = true;
        this.innerText = 'MAX LEVEL';
        this.classList.add('disabled');
        this.setAttribute('disabled', 'true');

        document.getElementById('pk-coins').innerText = gameState.pkCoins.toLocaleString();
        document.getElementById('pk-hud-coins').innerText = gameState.pkCoins.toLocaleString();

        sfx.playSuccess();
    } else if (gameState.pkCoins < 800) {
        sfx.playFail();
    }
});


// ==========================================
// 7. INTERACTIFS: TAP-TO-EARN (HAMSTER ENGINE)
// ==========================================
const tapperClickZone = document.getElementById('tapper-zone');
const clickerBalanceText = document.getElementById('c-balance');
const userRankingText = document.getElementById('lb-user-coins');
const energyCurrent = document.getElementById('c-energy-current');
const energyFillBar = document.getElementById('c-energy-fill');

tapperClickZone.addEventListener('click', function(e) {
    if (gameState.currentEnergy >= gameState.earnPerTap) {
        // Deduct energy
        gameState.currentEnergy -= gameState.earnPerTap;
        energyCurrent.innerText = gameState.currentEnergy;
        energyFillBar.style.width = `${(gameState.currentEnergy / gameState.maxEnergy) * 100}%`;

        // Add coins
        gameState.clickerCoins += gameState.earnPerTap;
        updateClickerBalance();

        // Spawn float indicators
        spawnFloatText(this, `+${gameState.earnPerTap}`, 'blue-glow');
        sfx.playClick();
    } else {
        sfx.playFail();
        spawnFloatText(this, 'LOW ENERGY!', 'pink-glow');
    }
});

function updateClickerBalance() {
    clickerBalanceText.innerText = gameState.clickerCoins.toLocaleString();
    userRankingText.innerText = gameState.clickerCoins.toLocaleString();
    document.getElementById('lb-user-coins').innerText = gameState.clickerCoins.toLocaleString();
}

// Automatically regenerate energy over time (1 tick per 200ms)
setInterval(() => {
    if (gameState.currentEnergy < gameState.maxEnergy) {
        gameState.currentEnergy = Math.min(gameState.maxEnergy, gameState.currentEnergy + 2);
        energyCurrent.innerText = gameState.currentEnergy;
        energyFillBar.style.width = `${(gameState.currentEnergy / gameState.maxEnergy) * 100}%`;
    }
}, 500);

// Passive income ticker (adds Profit Per Hour dynamically every second)
setInterval(() => {
    if (gameState.profitPerHour > 0) {
        const increment = Math.ceil(gameState.profitPerHour / 3600);
        gameState.clickerCoins += increment;
        updateClickerBalance();
    }
}, 1000);

// Tab navigation within the simulated tapphone mockup
const phoneFooterTabs = document.querySelectorAll('.phone-footer-tabs button');
const shopPanelSections = document.querySelectorAll('.shop-panel .panel-section');

phoneFooterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetTab = tab.getAttribute('data-tab');

        phoneFooterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        shopPanelSections.forEach(sec => sec.classList.remove('active'));
        const activeSec = document.getElementById(`clicker-tab-${targetTab}`);
        if (activeSec) {
            activeSec.classList.add('active');
        }

        sfx.playClick();
    });
});

// Upgrades system
const shopCards = document.querySelectorAll('.shop-card');
shopCards.forEach(card => {
    const upgradeId = card.getAttribute('data-upgrade');
    const uConfig = gameState.upgrades[upgradeId];
    
    // Set initial levels and costs
    const lvEl = card.querySelector('.upg-lv');
    const costEl = card.querySelector('.upg-cost');
    lvEl.innerText = uConfig.level;
    costEl.innerText = uConfig.cost.toLocaleString();

    card.querySelector('.buy-upgrade-btn').addEventListener('click', () => {
        if (gameState.clickerCoins >= uConfig.cost) {
            // Deduct cost
            gameState.clickerCoins -= uConfig.cost;
            updateClickerBalance();

            // Increase level & stats
            uConfig.level++;
            gameState.profitPerHour += uConfig.rate;
            document.getElementById('c-pph').innerText = `+${(gameState.profitPerHour / 1000).toFixed(1)}K`;

            // Scale next cost
            uConfig.cost = Math.floor(uConfig.cost * uConfig.costScale);

            // Update DOM UI
            lvEl.innerText = uConfig.level;
            costEl.innerText = uConfig.cost.toLocaleString();

            // Dynamic upgrades on clicker power
            if (upgradeId === 'thruster' && uConfig.level % 3 === 0) {
                gameState.earnPerTap += 1;
                document.getElementById('c-ept').innerText = `+${gameState.earnPerTap}`;
            }

            sfx.playSuccess();
        } else {
            sfx.playFail();
            alert('Insufficient Space Coins! Click more to scan minerals.');
        }
    });
});


// ==========================================
// 8. INTERACTIFS: TASK / MISSION CHECKLISTS
// ==========================================
document.getElementById('task-daily').querySelector('.claim-task-btn').addEventListener('click', function() {
    if (!gameState.missions.daily.claimed) {
        gameState.missions.daily.claimed = true;
        gameState.clickerCoins += gameState.missions.daily.reward;
        updateClickerBalance();
        
        this.innerText = 'CLAIMED';
        this.classList.add('disabled');
        this.setAttribute('disabled', 'true');
        sfx.playSuccess();
    }
});

document.getElementById('task-invert').querySelector('.claim-task-btn').addEventListener('click', function() {
    if (!gameState.missions.invert.claimed && gameState.gravityFlipsCount >= gameState.missions.invert.targetFlips) {
        gameState.missions.invert.claimed = true;
        gameState.clickerCoins += gameState.missions.invert.reward;
        updateClickerBalance();

        this.innerText = 'CLAIMED';
        this.classList.add('disabled');
        this.setAttribute('disabled', 'true');
        document.querySelector('#task-invert .t-reward').innerText = 'Status: Completed!';
        sfx.playSuccess();
    }
});

document.getElementById('task-join').querySelector('.claim-task-btn').addEventListener('click', function() {
    if (!gameState.missions.join.claimed) {
        gameState.missions.join.claimed = true;
        gameState.clickerCoins += gameState.missions.join.reward;
        updateClickerBalance();

        this.innerText = 'CLAIMED';
        this.classList.add('disabled');
        this.setAttribute('disabled', 'true');
        sfx.playSuccess();
    }
});
