window.gameState = window.gameState || { coins: 0, purchasedMutants: {}, nextBonusAt: null };
let count = document.getElementById('count');
if (count) count.textContent = String(window.gameState.coins || 0);

const minBonusEl = document.getElementById('minBonus')
const secBonusEl = document.getElementById('secBonus')
let remainsSec
let timerInterval = null

export function setTimer(sec) {
    if (timerInterval) clearInterval(timerInterval)
    const timeNow = Date.now()
    remainsSec = Math.max(0, sec * 1000)

    function updateTimer() {
        if (!minBonusEl || !secBonusEl) return
        let min = Math.floor(remainsSec / 60 / 1000)
        let s = Math.floor(remainsSec / 1000 % 60)
        minBonusEl.textContent = String(min).padStart(2, '0')
        secBonusEl.textContent = String(s).padStart(2, '0')
    }

    function tick() {
        updateTimer()
        remainsSec -= 1000
        if (remainsSec < 0) {
            clearInterval(timerInterval)
            timerInterval = null
        }
    }

    updateTimer()
    timerInterval = setInterval(tick, 1000)
}

export function initBonusTimerFromStorage() {
    const next = window.gameState && window.gameState.nextBonusAt != null ? window.gameState.nextBonusAt : null;
    if (next != null && !isNaN(next) && Date.now() < next) {
        setTimer((next - Date.now()) / 1000);
        return;
    }
    setTimer(0);
}

initBonusTimerFromStorage()
window.applyBonusTimerFromStorage = initBonusTimerFromStorage






function createHandler(element, closeFunction) {
    return function (event) {
        if (!element.contains(event.target)) closeFunction();
    };
}
const btnBonus = document.querySelector('.bonus');
const wrapModalBonus = document.querySelector('.wrapModalGetBonus');
const windowModalBonus = document.querySelector('.modalGetBonus');
const btnCloseModalBonus = document.getElementById('closeModalGetBonus');
const handleOutsideClickBonus = createHandler(windowModalBonus, closeModalGetBonus);

let pendingBonus = 0;
let rouletteSoundTimeoutId = null;

btnBonus.addEventListener('click', () => {
    if (remainsSec < 0) {
        wrapModalBonus.style.setProperty('--modal-display', 'block')
        btnCloseModalBonus.addEventListener('click', closeModalGetBonus)
        setTimeout(() => document.addEventListener('click', handleOutsideClickBonus), 50)


        let arrBonus = []
        for (let i = 1; i <= 100; i++) {
            arrBonus.push(i)
        }

        const runString = document.querySelector('.runString')
        arrBonus.forEach((value) => {
            const span = document.createElement('span')
            span.textContent = value
            runString.appendChild(span)
        })


        let randomValue = Math.random()
        let resultRandomValue = Math.round(randomValue / 0.01) * 0.01
        runString.style.setProperty('--value', resultRandomValue)

        pendingBonus = Number((resultRandomValue * 100).toFixed())

        runString.addEventListener('animationstart', function onRouletteStart() {
            runString.removeEventListener('animationstart', onRouletteStart)
            rouletteSoundTimeoutId = setTimeout(() => {
                if (window.bonusRuler) {
                    window.bonusRuler.currentTime = 0
                    window.bonusRuler.play().catch(() => {})
                }
            }, 500)
        })
        runString.addEventListener('animationend', function onRouletteEnd() {
            runString.removeEventListener('animationend', onRouletteEnd)
            if (rouletteSoundTimeoutId) clearTimeout(rouletteSoundTimeoutId)
            if (window.bonusRuler) {
                window.bonusRuler.pause()
                window.bonusRuler.currentTime = 0
            }
            if (window.audioWin) {
                window.audioWin.play().catch(() => {})
            }
        })
    }
    else {
        minBonusEl.classList.add('timer-pulse')
        secBonusEl.classList.add('timer-pulse')
        setTimeout(() => {
            minBonusEl.classList.remove('timer-pulse')
            secBonusEl.classList.remove('timer-pulse')
        }, 400)
    }
})

function closeModalGetBonus() {
    wrapModalBonus.style.setProperty('--modal-display', 'none')
    btnCloseModalBonus.removeEventListener('click', closeModalGetBonus)
    document.removeEventListener('click', handleOutsideClickBonus)
    if (rouletteSoundTimeoutId) {
        clearTimeout(rouletteSoundTimeoutId)
        rouletteSoundTimeoutId = null
    }
    if (window.bonusRuler) {
        window.bonusRuler.pause()
        window.bonusRuler.currentTime = 0
    }

    if (pendingBonus > 0) {
        window.gameState.coins = (window.gameState.coins || 0) + pendingBonus;
        if (count) count.textContent = String(window.gameState.coins);
        pendingBonus = 0;
    }
    const BONUS_COOLDOWN_SEC = 60;
    window.gameState.nextBonusAt = Date.now() + BONUS_COOLDOWN_SEC * 1000;
    setTimer(BONUS_COOLDOWN_SEC);
    if (typeof window.saveGameToServer === 'function') window.saveGameToServer();
}