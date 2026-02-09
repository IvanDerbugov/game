
const RUNNER_CONFIG = {
    canvasId: 'runnerCanvas',
    groundHeight: 80,
    playerWidth: 56,
    playerHeight: 56,
    playerCrouchHeight: 36,
    playerStartX: 120,
    gravity: 0.7,
    jumpForce: -14,
    baseSpeed: 3,
    maxSpeed: 9,
    speedIncreasePerSecond: 0.2,
    obstacleMinGap: 280,
    obstacleMaxGap: 450,
    coinSize: 36,
    coinMinGap: 150,
    coinMaxGap: 350,
    coinHeight: 60,
    rewardCoinsPerCollect: 10,
};

let canvas, ctx;
let gameLoopId = null;
let images = {};
let game = {
    running: false,
    score: 0,
    coinsCollected: 0,
    speed: RUNNER_CONFIG.baseSpeed,
    nextObstacleAt: 0,
    nextCoinAt: 0,
    player: null,
    obstacles: [],
    coins: [],
    lawnOffset: 0,
};

function loadImage(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

function loadAllImages() {
    return Promise.all([
        loadImage('img/lawn.svg').then(img => { images.lawn = img; }),
        loadImage('img/mutant.svg').then(img => { images.player = img; }),
        loadImage('img/bacteria.svg').then(img => { images.obstacle = img; }),
        loadImage('img/coin.svg').then(img => { images.coin = img; }),
    ]);
}

function initPlayer() {
    const gh = RUNNER_CONFIG.groundHeight;
    const h = RUNNER_CONFIG.playerHeight;
    const y = canvas.height - gh - h;
    return {
        x: RUNNER_CONFIG.playerStartX,
        y,
        width: RUNNER_CONFIG.playerWidth,
        height: h,
        crouchHeight: RUNNER_CONFIG.playerCrouchHeight,
        vy: 0,
        onGround: true,
        isCrouching: false,
    };
}

function rectOverlap(a, b) {
    return a.x < b.x + b.width && a.x + a.width > b.x &&
           a.y < b.y + b.height && a.y + a.height > b.y;
}

function getPlayerHitbox() {
    const p = game.player;
    const h = p.isCrouching ? p.crouchHeight : p.height;
    const y = p.isCrouching ? p.y + (p.height - h) : p.y;
    return { x: p.x + 8, y, width: p.width - 16, height: h - 8 };
}

function spawnObstacle() {
    const gh = RUNNER_CONFIG.groundHeight;
    const size = 48;
    game.obstacles.push({
        x: canvas.width + 20,
        y: canvas.height - gh - size,
        width: size,
        height: size,
    });
}

function spawnCoin() {
    const gh = RUNNER_CONFIG.groundHeight;
    const s = RUNNER_CONFIG.coinSize;
    const h = RUNNER_CONFIG.coinHeight;
    game.coins.push({
        x: canvas.width + 20,
        y: canvas.height - gh - h - s * 0.5,
        width: s,
        height: s,
    });
}

function update(dt) {
    if (!game.running || !game.player) return;

    const p = game.player;
    const gh = RUNNER_CONFIG.groundHeight;
    const groundY = canvas.height - gh;

    game.speed = Math.min(
        RUNNER_CONFIG.maxSpeed,
        game.speed + RUNNER_CONFIG.speedIncreasePerSecond * (dt / 1000)
    );

    game.score += Math.floor(game.speed * (dt / 100) * 0.1) || 1;
    game.lawnOffset = (game.lawnOffset + game.speed * (dt / 16)) % (images.lawn?.width || 300);

    p.vy += RUNNER_CONFIG.gravity * (dt / 16);
    p.y += p.vy * (dt / 16);

    const standY = canvas.height - gh - (p.isCrouching ? p.crouchHeight : p.height);
    if (p.y >= standY) {
        p.y = standY;
        p.vy = 0;
        p.onGround = true;
    } else {
        p.onGround = false;
    }

    game.obstacles = game.obstacles.filter(obs => {
        obs.x -= game.speed * (dt / 16);
        return obs.x + obs.width > 0;
    });

    if (game.nextObstacleAt <= 0) {
        spawnObstacle();
        game.nextObstacleAt =
            RUNNER_CONFIG.obstacleMinGap +
            Math.random() * (RUNNER_CONFIG.obstacleMaxGap - RUNNER_CONFIG.obstacleMinGap);
    }
    game.nextObstacleAt -= game.speed * (dt / 16);

    game.coins = game.coins.filter(c => {
        c.x -= game.speed * (dt / 16);
        if (c.x + c.width < 0) return false;
        const hit = getPlayerHitbox();
        if (rectOverlap(hit, c)) {
            game.coinsCollected += RUNNER_CONFIG.rewardCoinsPerCollect;
            if (window.audioRight) window.audioRight.play().catch(() => {});
            return false;
        }
        return true;
    });

    if (game.nextCoinAt <= 0) {
        spawnCoin();
        game.nextCoinAt =
            RUNNER_CONFIG.coinMinGap +
            Math.random() * (RUNNER_CONFIG.coinMaxGap - RUNNER_CONFIG.coinMinGap);
    }
    game.nextCoinAt -= game.speed * (dt / 16);

    const hitbox = getPlayerHitbox();
    for (const obs of game.obstacles) {
        if (rectOverlap(hitbox, obs)) {
            gameOver();
            return;
        }
    }

    const scoreEl = document.getElementById('runnerScore');
    const coinsEl = document.getElementById('runnerCoins');
    if (scoreEl) scoreEl.textContent = game.score;
    if (coinsEl) coinsEl.textContent = game.coinsCollected;
}

function draw() {
    if (!ctx || !game.running) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const gh = RUNNER_CONFIG.groundHeight;
    const lawn = images.lawn;
    if (lawn) {
        const tileW = lawn.width || 300;
        const startX = - (game.lawnOffset % tileW);
        for (let x = startX; x < canvas.width + tileW; x += tileW) {
            ctx.drawImage(lawn, x, canvas.height - gh, tileW, gh);
        }
    } else {
        ctx.fillStyle = '#7AC1A3';
        ctx.fillRect(0, canvas.height - gh, canvas.width, gh);
    }
    ctx.fillStyle = '#7AC1A3';
    ctx.fillRect(0, canvas.height - 12, canvas.width, 12);

    if (images.coin) {
        game.coins.forEach(c => {
            ctx.drawImage(images.coin, c.x, c.y, c.width, c.height);
        });
    }

    if (images.obstacle) {
        game.obstacles.forEach(obs => {
            ctx.drawImage(images.obstacle, obs.x, obs.y, obs.width, obs.height);
        });
    }

    const p = game.player;
    if (images.player && p) {
        const drawH = p.isCrouching ? p.crouchHeight : p.height;
        const drawY = p.isCrouching ? p.y + (p.height - drawH) : p.y;
        ctx.drawImage(images.player, p.x, drawY, p.width, drawH);
    }
}

function gameOver() {
    game.running = false;
    if (gameLoopId != null) {
        cancelAnimationFrame(gameLoopId);
        gameLoopId = null;
    }

    document.getElementById('runnerGameOverOverlay').style.display = 'flex';
    document.getElementById('runnerFinalScore').textContent = game.score;
    document.getElementById('runnerFinalCoins').textContent = game.coinsCollected;

    const countEl = document.getElementById('count');
    if (countEl && game.coinsCollected > 0) {
        window.gameState = window.gameState || { coins: 0, purchasedMutants: {}, nextBonusAt: null };
        const current = Number(countEl.textContent) || 0;
        const newTotal = current + game.coinsCollected;
        window.gameState.coins = newTotal;
        countEl.textContent = String(newTotal);
        if (typeof window.saveGameToServer === 'function') window.saveGameToServer();
    }
    if (window.audioLose) window.audioLose.play().catch(() => {});
}

function startGame() {
    document.getElementById('runnerStartOverlay').style.display = 'none';
    document.getElementById('runnerGameOverOverlay').style.display = 'none';

    game = {
        running: true,
        score: 0,
        coinsCollected: 0,
        speed: RUNNER_CONFIG.baseSpeed,
        nextObstacleAt: RUNNER_CONFIG.obstacleMinGap * 0.7,
        nextCoinAt: RUNNER_CONFIG.coinMinGap,
        player: initPlayer(),
        obstacles: [],
        coins: [],
        lawnOffset: 0,
    };

    let lastTime = performance.now();
    function loop(now) {
        if (!game.running) return;
        const dt = Math.min(now - lastTime, 50);
        lastTime = now;
        update(dt);
        draw();
        gameLoopId = requestAnimationFrame(loop);
    }
    gameLoopId = requestAnimationFrame(loop);
}

function setupControls() {
    const c = document.getElementById(RUNNER_CONFIG.canvasId);
    if (!c) return;

    const keyDown = (e) => {
        if (!game.running || !game.player) return;
        if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
            e.preventDefault();
            if (game.player.onGround) {
                game.player.vy = RUNNER_CONFIG.jumpForce;
            }
        }
        if (e.code === 'ArrowDown' || e.code === 'KeyS') {
            e.preventDefault();
            game.player.isCrouching = true;
        }
    };
    const keyUp = (e) => {
        if (e.code === 'ArrowDown' || e.code === 'KeyS') {
            e.preventDefault();
            if (game.player) game.player.isCrouching = false;
        }
    };

    c.addEventListener('keydown', keyDown);
    c.addEventListener('keyup', keyUp);
    c.addEventListener('click', (e) => {
        if (!game.running) return;
        e.preventDefault();
        if (game.player && game.player.onGround) {
            game.player.vy = RUNNER_CONFIG.jumpForce;
        }
    });

    document.getElementById('runnerStartBtn')?.addEventListener('click', () => {
        c.focus();
        startGame();
    });
    document.getElementById('runnerRestartBtn')?.addEventListener('click', () => {
        c.focus();
        startGame();
    });
}

function resizeCanvas() {
    if (!canvas) return;
    const container = canvas.parentElement;
    if (!container) return;
    const w = container.clientWidth || window.innerWidth;
    const h = Math.min(400, Math.max(300, Math.floor(w * 0.45)));
    if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        if (game.running && game.player) {
            game.player.y = canvas.height - RUNNER_CONFIG.groundHeight - game.player.height;
            if (game.player.isCrouching) {
                game.player.y = canvas.height - RUNNER_CONFIG.groundHeight - game.player.crouchHeight;
            }
        }
    }
}

export function initRunnerPage() {
    canvas = document.getElementById(RUNNER_CONFIG.canvasId);
    if (!canvas) return;

    ctx = canvas.getContext('2d');
    canvas.setAttribute('tabindex', '0');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    canvas.focus();

    loadAllImages().then(() => {
        setupControls();
        document.getElementById('runnerScore').textContent = '0';
        document.getElementById('runnerCoins').textContent = '0';
    }).catch(() => {
        setupControls();
    });
}

export function cleanupRunnerPage() {
    game.running = false;
    if (gameLoopId != null) {
        cancelAnimationFrame(gameLoopId);
        gameLoopId = null;
    }
    window.removeEventListener('resize', resizeCanvas);
    canvas = null;
    ctx = null;
}

window.initRunnerPage = initRunnerPage;
window.cleanupRunnerPage = cleanupRunnerPage;
