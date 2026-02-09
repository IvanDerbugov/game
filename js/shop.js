"use strict";

export function initShopPage() {
    window.gameState = window.gameState || { coins: 0, purchasedMutants: {}, nextBonusAt: null };
    const purchasedMutants = window.gameState.purchasedMutants && typeof window.gameState.purchasedMutants === 'object' ? window.gameState.purchasedMutants : {};

    function updateOwnedCounts() {
        const data = window.gameState && window.gameState.purchasedMutants ? window.gameState.purchasedMutants : {};
        document.querySelectorAll('.mutant-owned-count').forEach(span => {
            const btnId = span.getAttribute('data-mutant-btn-id');
            span.textContent = data[btnId] || 0;
        });
    }
    updateOwnedCounts();

    const IPage = document.getElementById('IPage');
    if (IPage && window.shopBuySellClickHandler) {
        IPage.removeEventListener('click', window.shopBuySellClickHandler);
    }
    window.shopBuySellClickHandler = function (e) {
        const buyBtn = e.target.closest('.buy-btn');
        const sellBtn = e.target.closest('.sell-btn');
        if (!buyBtn && !sellBtn) return;
        e.preventDefault();
        const g = window.gameState;
        if (!g || typeof g.purchasedMutants !== 'object') return;
        if (g.purchasedMutants === null) g.purchasedMutants = {};

        if (buyBtn) {
            const btnId = buyBtn.id;
            const price = parseInt(buyBtn.getAttribute('data-price'), 10) || 0;
            if (!btnId || price <= 0) return;
            if (g.coins < price) {
                if (window.audioLessMoney) {
                    window.audioLessMoney.volume = 0.5;
                    window.audioLessMoney.play().catch(function () {});
                }
                return;
            }
            g.coins -= price;
            const countEl = document.getElementById('count');
            if (countEl) countEl.textContent = String(g.coins);
            if (window.audioBuy) {
                window.audioBuy.volume = 0.3;
                window.audioBuy.play().catch(function () {});
            }
            const mutantId = btnId.replace('buy', ''); // "buyBacteria" -> "Bacteria", "buyMutant1" -> "Mutant1"
            window.pendingPurchase = { mutantId: mutantId, btnId: btnId };
            setTimeout(function () {
                window.location.hash = 'Ferm';
            }, 1000);
            return;
        }
        if (sellBtn) {
            const btnId = sellBtn.getAttribute('data-mutant-btn-id');
            const sellPrice = parseInt(sellBtn.getAttribute('data-sell-price'), 10) || 0;
            const owned = g.purchasedMutants[btnId] || 0;
            if (!btnId || sellPrice <= 0 || owned < 1) return;
            g.coins += sellPrice;
            g.purchasedMutants[btnId] = owned - 1;
            if (g.purchasedMutants[btnId] === 0) delete g.purchasedMutants[btnId];
            const countEl = document.getElementById('count');
            if (countEl) countEl.textContent = String(g.coins);
            updateOwnedCounts();
            if (window.audioBuy) {
                window.audioBuy.volume = 0.3;
                window.audioBuy.play().catch(function () {});
            }
            if (typeof window.saveGameToServer === 'function') window.saveGameToServer();
        }
    };
    if (IPage) IPage.addEventListener('click', window.shopBuySellClickHandler);

    fetch('api/load.php', { credentials: 'include' })
        .then(function (r) { return r.json(); })
        .then(function (data) {
            if (!data.ok || data.error) return;
            window.gameState.coins = data.coins != null ? data.coins : 0;
            window.gameState.purchasedMutants = (data.purchasedMutants && typeof data.purchasedMutants === 'object') ? data.purchasedMutants : {};
            window.gameState.nextBonusAt = data.nextBonusAt != null ? data.nextBonusAt : null;
            const countEl = document.getElementById('count');
            if (countEl) countEl.textContent = String(window.gameState.coins);
            updateOwnedCounts();
        })
        .catch(function () {});

    const descriptions = document.querySelectorAll('.mutant-description');

    descriptions.forEach(description => {
        const readMoreBtn = description.nextElementSibling;

        if (readMoreBtn && readMoreBtn.classList.contains('read-more-btn')) {
            readMoreBtn.addEventListener('click', function () {
                const isExpanded = description.classList.contains('expanded');
                const mutantItem = description.closest('.mutant-item');

                if (isExpanded) {
                    description.classList.remove('expanded');
                    description.classList.add('truncated');
                    if (mutantItem) {
                        setTimeout(() => {
                            mutantItem.classList.remove('stretched');
                        }, 300);
                    }
                    readMoreBtn.setAttribute('data-translate', 'читать полностью');
                    readMoreBtn.textContent = 'читать полностью';
                } else {
                    description.classList.add('expanded');
                    description.classList.remove('truncated');
                    if (mutantItem) {
                        mutantItem.classList.add('stretched');
                    }
                    readMoreBtn.setAttribute('data-translate', 'свернуть');
                    readMoreBtn.textContent = 'свернуть';
                }
            });
        }
    });


    function setupHoverSound(elementId, audio, volume = 0.3) {
        const element = document.getElementById(elementId);
        if (element && audio) {
            audio.volume = volume;
            element.addEventListener('mouseenter', () => {
                audio.play().catch(() => {
                });
            });
            element.addEventListener('mouseleave', () => {
                audio.pause();
                audio.currentTime = 0;
            });
        }
    }

    setupHoverSound('bacteria', audioBacteria);
    setupHoverSound('mutant1', audioMutant1, 0.2);
    setupHoverSound('mutant2', audioMutant2, 1);
    setupHoverSound('mutant3', audioMutant3)
    setupHoverSound('mutant4', audioMutant4, 1);
    setupHoverSound('mutant5', audioMutant5, 1);

    if (window.shopEyesHandler) {
        document.removeEventListener('mousemove', window.shopEyesHandler);
    }

    window.shopEyesHandler = (e) => {
        const svg1 = document.getElementById('mutant1');
        if (svg1) {
            const pupil = svg1.querySelector('#mutant1-pupil');
            if (pupil) {
                const rect = svg1.getBoundingClientRect();
                if (rect.width && rect.height) {
                    const viewBox = svg1.viewBox.baseVal;
                    const sw = viewBox.width || svg1.clientWidth;
                    const sh = viewBox.height || svg1.clientHeight;
                    const mx = ((e.clientX - rect.left) / rect.width) * sw;
                    const my = ((e.clientY - rect.top) / rect.height) * sh;
                    const dx = mx - 258;
                    const dy = my - 270;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const max = 55.652 - 16.696;
                    let ox = dx, oy = dy;
                    if (dist > max && dist > 0) {
                        ox = (dx / dist) * max;
                        oy = (dy / dist) * max;
                    }
                    pupil.setAttribute('transform', `translate(${(ox - 14.696).toFixed(2)}, ${oy.toFixed(2)})`);
                }
            }
        }

        const svg2 = document.getElementById('mutant2');
        if (svg2) {
            const pupil = svg2.querySelector('#mutant2-pupil');
            if (pupil) {
                const rect = svg2.getBoundingClientRect();
                if (rect.width && rect.height) {
                    const viewBox = svg2.viewBox.baseVal;
                    const sw = viewBox.width || svg2.clientWidth;
                    const sh = viewBox.height || svg2.clientHeight;
                    const mx = ((e.clientX - rect.left) / rect.width) * sw;
                    const my = ((e.clientY - rect.top) / rect.height) * sh;
                    const dx = mx - 159.27;
                    const dy = my - 82.35;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const max = 18.816 - 6.899;
                    let ox = dx, oy = dy;
                    if (dist > max && dist > 0) {
                        ox = (dx / dist) * max;
                        oy = (dy / dist) * max;
                    }
                    pupil.setAttribute('transform', `translate(${ox.toFixed(2)}, ${oy.toFixed(2)})`);
                }
            }
        }

        const svg4 = document.getElementById('mutant4');
        if (svg4) {
            const rect = svg4.getBoundingClientRect();
            if (rect.width && rect.height) {
                const viewBox = svg4.viewBox.baseVal;
                const sw = viewBox.width || svg4.clientWidth;
                const sh = viewBox.height || svg4.clientHeight;
                const mx = ((e.clientX - rect.left) / rect.width) * sw;
                const my = ((e.clientY - rect.top) / rect.height) * sh;
                const eyes = [
                    { p: '#mutant4-pupil-left', cx: 83.13, cy: 131.81, m: 7 },
                    { p: '#mutant4-pupil-right', cx: 202.26, cy: 134.47, m: 6 },
                    { p: '#mutant4-pupil-center', cx: 137.28, cy: 89.24, m: 5 }
                ];
                eyes.forEach(eye => {
                    const p = svg4.querySelector(eye.p);
                    if (p) {
                        const dx = mx - eye.cx;
                        const dy = my - eye.cy;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        let ox = dx, oy = dy;
                        if (dist > eye.m && dist > 0) {
                            ox = (dx / dist) * eye.m;
                            oy = (dy / dist) * eye.m;
                        }
                        p.setAttribute('transform', `translate(${ox.toFixed(2)}, ${oy.toFixed(2)})`);
                    }
                });
            }
        }

        const svg5 = document.getElementById('mutant5');
        if (svg5) {
            const rect = svg5.getBoundingClientRect();
            if (rect.width && rect.height) {
                const viewBox = svg5.viewBox.baseVal;
                const sw = viewBox.width || svg5.clientWidth;
                const sh = viewBox.height || svg5.clientHeight;
                const mx = ((e.clientX - rect.left) / rect.width) * sw;
                const my = ((e.clientY - rect.top) / rect.height) * sh;
                const eyes5 = [
                    { p: '#mutant5-pupil-left', cx: 235.01, cy: 85, m: 60, maxDown: 28, baseTx: 72, baseTy: -328.97 },
                    { p: '#mutant5-pupil-right', cx: 415.25, cy: 85, m: 60, maxDown: 28, baseTx: 249.39, baseTy: -321.56 }
                ];
                eyes5.forEach(eye => {
                    const p = svg5.querySelector(eye.p);
                    if (p) {
                        const dx = mx - eye.cx;
                        const dy = my - eye.cy;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        let ox = dx, oy = dy;
                        if (dist > eye.m && dist > 0) {
                            ox = (dx / dist) * eye.m;
                            oy = (dy / dist) * eye.m;
                        }
                        if (eye.maxDown !== undefined && oy > eye.maxDown) {
                            const scale = eye.maxDown / oy;
                            ox *= scale;
                            oy = eye.maxDown;
                        }
                        const tx = (eye.baseTx !== undefined ? eye.baseTx : 0) + ox;
                        const ty = (eye.baseTy !== undefined ? eye.baseTy : 0) + oy;
                        p.setAttribute('transform', `translate(${tx.toFixed(2)}, ${ty.toFixed(2)})`);
                    }
                });
            }
        }
    };

    document.addEventListener('mousemove', window.shopEyesHandler);

    window.shopCleanup = shopCleanup;
}

export function shopCleanup() {
    if (window.shopEyesHandler) {
        document.removeEventListener('mousemove', window.shopEyesHandler);
        window.shopEyesHandler = null;
    }
    const IPage = document.getElementById('IPage');
    if (IPage && window.shopBuySellClickHandler) {
        IPage.removeEventListener('click', window.shopBuySellClickHandler);
        window.shopBuySellClickHandler = null;
    }
}