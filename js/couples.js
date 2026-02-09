function randomDiap(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function initCouplesPage() {
    const couples = document.querySelectorAll('.couple-card');

    couples.forEach(couple => {
        couple.style.order = `${randomDiap(1, 10)}`;
    });

    const couplesGrid = document.querySelector('.couples-grid');
    const arrayCouples = [];
    const allCards = document.querySelectorAll('.couple-card');
    let countTrueCards = 0;

    function youWin() {
        const wrapModalWin = document.getElementById('wrapModalWin');
        const closeBtn = document.getElementById('closeModalWin');
        const countElement = document.getElementById('count');
        
        if (!wrapModalWin || !closeBtn || !countElement) return;
        
        function closeWinModal() {
            wrapModalWin.classList.remove('show');
            setTimeout(() => {
                wrapModalWin.style.display = 'none';
                closeBtn.removeEventListener('click', closeWinModal);
                wrapModalWin.removeEventListener('click', handleOutsideClick);
                window.location.hash = 'Ferm';
            }, 300);
        }
        
        function handleOutsideClick(e) {
            if (e.target === wrapModalWin) {
                closeWinModal();
            }
        }
        
        wrapModalWin.style.display = 'block';
        
        setTimeout(() => {
            wrapModalWin.classList.add('show');
        }, 10);
        
        window.gameState = window.gameState || { coins: 0, purchasedMutants: {}, nextBonusAt: null };
        const currentCoins = Number(countElement.textContent) || 0;
        const reward = 50;
        const newTotal = currentCoins + reward;
        window.gameState.coins = newTotal;
        animateCoins(countElement, currentCoins, newTotal);
        if (typeof window.saveGameToServer === 'function') window.saveGameToServer();

        if (window.audioWin) {
            window.audioWin.play().catch(() => {
            });
        }
        
        closeBtn.addEventListener('click', closeWinModal);
        wrapModalWin.addEventListener('click', handleOutsideClick);
    }
    
    function animateCoins(element, start, end) {
        const duration = 1000;
        const steps = 30;
        const stepValue = (end - start) / steps;
        let current = start;
        let step = 0;
        
        const interval = setInterval(() => {
            step++;
            current += stepValue;
            element.textContent = Math.floor(current);
            
            if (step >= steps) {
                element.textContent = end;
                clearInterval(interval);
            }
        }, duration / steps);
    }
    function identicalСards() {
        countTrueCards += 2;
        const clickedCards = document.querySelectorAll('.couple-card.flipped:not(.matched)');
        clickedCards.forEach(card => {
            card.classList.add('matched');
            card.classList.remove('flipped', 'clicked');
        });
        
        if (window.audioRight) {
            window.audioRight.play().catch(() => {
            });
        }
        
        if (countTrueCards === allCards.length) {
            setTimeout(() => {
                youWin();
            }, 500);
        }
    }
    function notIdenticalСards() {
        const clickedCards = document.querySelectorAll('.couple-card.flipped:not(.matched)');
        clickedCards.forEach(card => {
            card.classList.remove('flipped', 'clicked');
        });
        
        if (window.audioLose) {
            window.audioLose.play().catch(() => {
            });
        }
    }
    couplesGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.couple-card');
        if (!card || card.classList.contains('flipped') || card.classList.contains('matched')) return;

        card.classList.add('flipped', 'clicked');
        const img = card.querySelector('.card-back img');
        arrayCouples.push({
            src: img.src,
            card: card
        });

        if (arrayCouples.length === 2) {
            allCards.forEach(card => {
                card.style.pointerEvents = 'none';
            });
            setTimeout(() => {
                if (arrayCouples[0].src === arrayCouples[1].src) {
                    identicalСards();
                } else {
                    notIdenticalСards();
                }
                arrayCouples.length = 0;
                allCards.forEach(card => {
                    if (!card.classList.contains('matched')) {
                        card.style.pointerEvents = 'auto';
                    }
                });
            }, 1500);
        }
    });
}

window.initCouplesPage = initCouplesPage;