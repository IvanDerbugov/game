"use strict";

import { renderMutant1 } from '../moduls/mutant1.js';
import { renderMutant2 } from '../moduls/mutant2.js';
import { renderMutant3 } from '../moduls/mutant3.js';
import { renderMutant4 } from '../moduls/mutant4.js';
import { renderMutant5 } from '../moduls/mutant5.js';
import { renderBacteria } from '../moduls/bacteria.js';
import { Mutant } from '../moduls/Mutant.js';

function createMutantOnFerm(mutantId, withAnimation = false) {
    const mutantsArea = document.getElementById('mutantsArea');
    if (!mutantsArea) return;
    
    const mutantElement = document.createElement('div');
    mutantElement.className = 'mutant-on-ferm';
    mutantElement.dataset.mutantId = mutantId;


    const uniqueId = `mutant-${mutantId}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    mutantElement.id = uniqueId;


    mutantElement.style.width = '0';
    mutantElement.style.height = '0';
    mutantElement.style.position = 'relative';

    const finalX = Math.random() * 80;
    const finalY = Math.random() * 27;

    let contentElement = null;
    let mutantInstance = null;

    switch (mutantId) {
        case 'Bacteria':
            mutantInstance = new Mutant({
                type: 'Bacteria',
                canWalk: false,
                attributes: {
                    'viewBox': '0 0 512.001 512.001',
                    'width': '100px',
                    'height': '100px',
                    'data-mutant-type': 'Bacteria'
                },
                innerHTML: renderBacteria()
            });
            break;
            
        case 'Mutant1':
            mutantInstance = new Mutant({
                type: 'Mutant1',
                canWalk: false,
                attributes: {
                    'viewBox': '0 0 512 512',
                    'width': '100px',
                    'height': '100px',
                    'data-mutant-type': 'Mutant1'
                },
                innerHTML: renderMutant1()
            });
            break;
            
        case 'Mutant2':
            mutantInstance = new Mutant({
                type: 'Mutant2',
                attributes: {
                    'viewBox': '0 0 300 282',
                    'width': '200px',
                    'height': '188px',
                    'x': '0px',
                    'y': '0px',
                    'data-mutant-type': 'Mutant2'
                },
                innerHTML: renderMutant2()
            });
            break;
            
        case 'Mutant3':
            mutantInstance = new Mutant({
                type: 'Mutant3',
                canWalk: false,
                attributes: {
                    'viewBox': '0 0 64 64',
                    'width': '100px',
                    'height': '100px',
                    'data-mutant-type': 'Mutant3'
                },
                innerHTML: renderMutant3()
            });
            break;

        case 'Mutant4':
            mutantInstance = new Mutant({
                type: 'Mutant4',
                attributes: {
                    'viewBox': '0 0 300 282',
                    'width': '100px',
                    'height': '200px',
                    'x': '0px',
                    'y': '0px',
                    'data-mutant-type': 'Mutant4'
                },
                innerHTML: renderMutant4()
            });
            break;

        case 'Mutant5':
            mutantInstance = new Mutant({
                type: 'Mutant5',
                attributes: {
                    'viewBox': '0 0 600 900',
                    'width': '80px',
                    'height': '120px',
                    'data-mutant-type': 'Mutant5'
                },
                innerHTML: renderMutant5()
            });
            break;
            
        default:
            console.warn(`Unknown mutant type: ${mutantId}`);
            return;
    }

    if (mutantInstance) {
        contentElement = mutantInstance.render();
        mutantElement.appendChild(contentElement);
    }

    if (contentElement) {
        contentElement.style.willChange = 'transform';


        contentElement.dataset.currentX = String(finalX);
        contentElement.dataset.currentY = String(finalY);

        if (withAnimation) {
            const startY = finalY - 60;
            contentElement.style.transform = `translate(${finalX}vw, ${startY}vh) translateZ(0)`;
            contentElement.style.transition = 'transform 1s ease-out';
            
            mutantsArea.appendChild(mutantElement);
            
            const startMovementAfterFall = () => {
                contentElement.removeEventListener('transitionend', startMovementAfterFall);
                contentElement.dataset.currentX = String(finalX);
                contentElement.dataset.currentY = String(finalY);
                startRandomMovement(contentElement);
            };
            contentElement.addEventListener('transitionend', startMovementAfterFall);
            
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    contentElement.style.transform = `translate(${finalX}vw, ${finalY}vh) translateZ(0)`;
                });
            });
        } else {
            contentElement.style.transform = `translate(${finalX}vw, ${finalY}vh) translateZ(0)`;
            mutantsArea.appendChild(mutantElement);
        }
    }


    if (mutantId === 'Mutant1' || mutantId === 'Mutant2' || mutantId === 'Mutant3' || mutantId === 'Mutant4' || mutantId === 'Mutant5') {
        setTimeout(() => {
            initMutantEyeOnFerm(uniqueId, mutantId);
        }, 100);
    }

    setTimeout(() => {
        initDragAndDrop();
    }, 150);
}

const MOVEMENT_BOUNDS = { minX: 0, maxX: 80, minY: 0, maxY: 27 };

function getRandomTarget() {
    return {
        x: MOVEMENT_BOUNDS.minX + Math.random() * (MOVEMENT_BOUNDS.maxX - MOVEMENT_BOUNDS.minX),
        y: MOVEMENT_BOUNDS.minY + Math.random() * (MOVEMENT_BOUNDS.maxY - MOVEMENT_BOUNDS.minY)
    };
}

function startRandomMovement(contentElement) {
    if (!contentElement) return;


    if (contentElement.dataset.canWalk === 'false') return;

    const currentX = parseFloat(contentElement.dataset.currentX) || 50;
    const currentY = parseFloat(contentElement.dataset.currentY) || 50;

    const target = getRandomTarget();

    contentElement.dataset.currentX = target.x;
    contentElement.dataset.currentY = target.y;


    const duration = 2 + Math.random() * 4;
    contentElement.style.transition = `transform ${duration}s linear`;
    contentElement.style.transform = `translate(${target.x}vw, ${target.y}vh) translateZ(0)`;

    const onTransitionEnd = (e) => {
        if (e.propertyName !== 'transform') return;
        contentElement.removeEventListener('transitionend', onTransitionEnd);
        startRandomMovement(contentElement);
    };

    contentElement.addEventListener('transitionend', onTransitionEnd);
}

function startAllMutantsMovement() {
    const mutantsArea = document.getElementById('mutantsArea');
    if (!mutantsArea) return;

    const mutants = mutantsArea.querySelectorAll('.mutant-on-ferm');
    mutants.forEach(mutant => {
        const contentElement = mutant.querySelector('img, svg[data-mutant-type]');
        if (!contentElement) return;


        if (contentElement.dataset.canWalk === 'false') return;

        const transform = contentElement.style.transform;
        const match = transform && transform.match(/translate\(([\d.]+)vw,\s*([\d.]+)vh\)/);
        if (match) {
            contentElement.dataset.currentX = match[1];
            contentElement.dataset.currentY = match[2];
        }

        startRandomMovement(contentElement);
    });
}

let mutantsWithEyes = [];

let coinBearerClickCount = 0;
let lastCoinBearerTapTime = 0;
const COIN_BEARER_DEBOUNCE_MS = 400;

let globalMouseHandler = null;

function initGlobalMouseHandler() {
    if (globalMouseHandler) return;
    
    globalMouseHandler = (e) => {
        mutantsWithEyes.forEach(mutantData => {
            const { svgElement, pupil, eyeCenterX, eyeCenterY, maxOffset, maxOffsetDown, initialOffsetX, initialOffsetY, baseTransformX, baseTransformY } = mutantData;
            
            if (!svgElement || !pupil) return;
            
            const svgRect = svgElement.getBoundingClientRect();
            if (!svgRect.width || !svgRect.height) return;
            
            const viewBox = svgElement.viewBox.baseVal;
            const svgWidth = viewBox.width || svgElement.clientWidth;
            const svgHeight = viewBox.height || svgElement.clientHeight;
            
            if (!svgWidth || !svgHeight) return;


            const mouseX = ((e.clientX - svgRect.left) / svgRect.width) * svgWidth;
            const mouseY = ((e.clientY - svgRect.top) / svgRect.height) * svgHeight;


            const deltaX = mouseX - eyeCenterX;
            const deltaY = mouseY - eyeCenterY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            
            if (isNaN(distance) || !isFinite(distance)) return;


            let offsetX = deltaX;
            let offsetY = deltaY;
            
            if (distance > maxOffset && distance > 0) {
                offsetX = (deltaX / distance) * maxOffset;
                offsetY = (deltaY / distance) * maxOffset;
            }
            if (maxOffsetDown !== undefined && offsetY > maxOffsetDown) {
                const scale = maxOffsetDown / offsetY;
                offsetX *= scale;
                offsetY = maxOffsetDown;
            }
            
            if (isNaN(offsetX) || isNaN(offsetY) || !isFinite(offsetX) || !isFinite(offsetY)) return;


            let transformX, transformY;
            if (initialOffsetX !== undefined && initialOffsetY !== undefined) {
                transformX = offsetX - initialOffsetX;
                transformY = offsetY - initialOffsetY;
            } else {
                transformX = offsetX;
                transformY = offsetY;
            }
            if (baseTransformX !== undefined && baseTransformY !== undefined) {
                transformX = baseTransformX + offsetX;
                transformY = baseTransformY + offsetY;
            }
            
            if (isNaN(transformX) || isNaN(transformY) || !isFinite(transformX) || !isFinite(transformY)) return;


            pupil.setAttribute('transform', `translate(${transformX.toFixed(2)}, ${transformY.toFixed(2)})`);
        });
    };
    
    document.addEventListener('mousemove', globalMouseHandler);
}

function cleanupFermPage() {
    if (globalMouseHandler) {
        document.removeEventListener('mousemove', globalMouseHandler);
        globalMouseHandler = null;
    }
}

function initMutantEyeOnFerm(elementId, mutantType) {
    const mutantElement = document.getElementById(elementId);
    if (!mutantElement) return;
    
    const svgElement = mutantElement.querySelector('svg[data-mutant-type="' + mutantType + '"]');
    if (!svgElement) return;
    
    let pupil, eyeCenterX, eyeCenterY, eyeRadius, pupilRadius, maxOffset, initialOffsetX, initialOffsetY;
    
    switch (mutantType) {
        case 'Mutant1':
            pupil = svgElement.querySelector('#mutant1-pupil');
            if (!pupil) return;
            
            eyeCenterX = 258;
            eyeCenterY = 270;
            eyeRadius = 55.652;
            pupilRadius = 16.696;
            maxOffset = eyeRadius - pupilRadius;
            
            const initialPupilX = 272.696;
            const initialPupilY = 256;
            initialOffsetX = initialPupilX - eyeCenterX;
            initialOffsetY = initialPupilY - eyeCenterY;
            break;
            
        case 'Mutant2':
            pupil = svgElement.querySelector('#mutant2-pupil');
            if (!pupil) return;
            
            eyeCenterX = 159.27023;
            eyeCenterY = 82.35041;
            eyeRadius = 18.8161825;
            pupilRadius = 6.89928;
            maxOffset = eyeRadius - pupilRadius;
            initialOffsetX = undefined;
            initialOffsetY = undefined;
            break;
            
        case 'Mutant3':
            return;

        case 'Mutant5': {
            const eyes5 = [
                { id: 'mutant5-pupil-left', centerX: 235.01, centerY: 85, maxOffset: 60, maxOffsetDown: 28, baseTx: 72, baseTy: -328.97 },
                { id: 'mutant5-pupil-right', centerX: 415.25, centerY: 85, maxOffset: 60, maxOffsetDown: 28, baseTx: 249.39, baseTy: -321.56 }
            ];
            eyes5.forEach(({ id, centerX, centerY, maxOffset, maxOffsetDown, baseTx, baseTy }) => {
                const p = svgElement.querySelector('#' + id);
                if (p) {
                    mutantsWithEyes.push({
                        svgElement,
                        pupil: p,
                        eyeCenterX: centerX,
                        eyeCenterY: centerY,
                        maxOffset,
                        maxOffsetDown,
                        initialOffsetX: undefined,
                        initialOffsetY: undefined,
                        baseTransformX: baseTx,
                        baseTransformY: baseTy
                    });
                }
            });
            initGlobalMouseHandler();
            mutantElement.dataset.eyeHandler = 'active';
            return;
        }

        case 'Mutant4': {
            const eyes4 = [
                { id: 'mutant4-pupil-left', centerX: 83.13057, centerY: 131.81137, maxOffset: 7 },
                { id: 'mutant4-pupil-right', centerX: 202.26059, centerY: 134.47176, maxOffset: 6 },
                { id: 'mutant4-pupil-center', centerX: 137.28056, centerY: 89.24522, maxOffset: 5 }
            ];
            eyes4.forEach(({ id, centerX, centerY, maxOffset }) => {
                const p = svgElement.querySelector('#' + id);
                if (p) {
                    mutantsWithEyes.push({
                        svgElement,
                        pupil: p,
                        eyeCenterX: centerX,
                        eyeCenterY: centerY,
                        maxOffset,
                        initialOffsetX: undefined,
                        initialOffsetY: undefined
                    });
                }
            });
            initGlobalMouseHandler();
            mutantElement.dataset.eyeHandler = 'active';
            return;
        }
            
        default:
            return;
    }


    mutantsWithEyes.push({
        svgElement,
        pupil,
        eyeCenterX,
        eyeCenterY,
        maxOffset,
        initialOffsetX,
        initialOffsetY
    });


    initGlobalMouseHandler();


    mutantElement.dataset.eyeHandler = 'active';
}

function startDragging(contentElement, mutant, startClientX, startClientY) {
    if (typeof window.tachMutant !== 'undefined') {
        window.tachMutant.currentTime = 0;
        window.tachMutant.play().catch(() => {});
    }
    const style = window.getComputedStyle(contentElement);
    const matrix = style.transform;
    let currentXpx = 0;
    let currentYpx = 0;
    if (matrix !== 'none') {
        const values = matrix.split('(')[1].split(')')[0].split(',');
        if (matrix.includes('matrix3d')) {
            currentXpx = parseFloat(values[12]);
            currentYpx = parseFloat(values[13]);
        } else {
            currentXpx = parseFloat(values[4]);
            currentYpx = parseFloat(values[5]);
        }
    }
    contentElement.style.transition = 'none';
    contentElement.style.transform = `translate(${currentXpx}px, ${currentYpx}px) translateZ(0)`;

    const rect = contentElement.getBoundingClientRect();
    const shiftX = startClientX - rect.left;
    const shiftY = startClientY - rect.top;
    const parentRect = mutant.getBoundingClientRect();
    let lastXpx = currentXpx;
    let lastYpx = currentYpx;

    function moveAt(clientX, clientY) {
        lastXpx = clientX - parentRect.left - shiftX;
        lastYpx = clientY - parentRect.top - shiftY;
        contentElement.style.transform = `translate(${lastXpx}px, ${lastYpx}px) translateZ(0)`;
        const xVw = (lastXpx / window.innerWidth) * 100;
        const yVh = (lastYpx / window.innerHeight) * 100;
        contentElement.dataset.currentX = xVw.toFixed(2);
        contentElement.dataset.currentY = yVh.toFixed(2);
    }

    function finish() {
        contentElement.style.zIndex = '';
        const finalXvw = (lastXpx / window.innerWidth) * 100;
        const finalYvh = (lastYpx / window.innerHeight) * 100;
        const targetXvw = Math.max(MOVEMENT_BOUNDS.minX, Math.min(MOVEMENT_BOUNDS.maxX, finalXvw));
        const targetYvh = Math.max(MOVEMENT_BOUNDS.minY, Math.min(MOVEMENT_BOUNDS.maxY, finalYvh));
        contentElement.style.transition = 'transform 0.5s ease-out';
        contentElement.style.transform = `translate(${targetXvw.toFixed(2)}vw, ${targetYvh.toFixed(2)}vh) translateZ(0)`;
        contentElement.dataset.currentX = targetXvw.toFixed(2);
        contentElement.dataset.currentY = targetYvh.toFixed(2);
        setTimeout(() => {
            contentElement.style.transition = 'none';
            startRandomMovement(contentElement);
        }, 500);
    }

    return { moveAt, finish };
}

function initDragAndDrop() {
    const mutants = document.querySelectorAll('.mutant-on-ferm');

    mutants.forEach(mutant => {
        const contentElement = mutant.querySelector('img, svg[data-mutant-type]');
        if (!contentElement) return;

        contentElement.onmousedown = function (event) {
            event.preventDefault();
            const drag = startDragging(contentElement, mutant, event.clientX, event.clientY);
            const onMouseMove = (e) => drag.moveAt(e.clientX, e.clientY);
            const onMouseUp = () => {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
                document.onmouseup = null;
                drag.finish();
            };
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
            document.onmouseup = onMouseUp;
        };

        contentElement.addEventListener('touchstart', function (event) {
            if (event.touches.length !== 1) return;
            event.preventDefault();
            const touch = event.touches[0];
            const drag = startDragging(contentElement, mutant, touch.clientX, touch.clientY);
            const onTouchMove = (e) => {
                if (e.touches.length !== 1) return;
                e.preventDefault();
                drag.moveAt(e.touches[0].clientX, e.touches[0].clientY);
            };
            const onTouchEnd = () => {
                document.removeEventListener('touchmove', onTouchMove, { capture: true });
                document.removeEventListener('touchend', onTouchEnd);
                document.removeEventListener('touchcancel', onTouchEnd);
                drag.finish();
            };
            document.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });
            document.addEventListener('touchend', onTouchEnd);
            document.addEventListener('touchcancel', onTouchEnd);
        }, { passive: false });
    });
}

function drawMutantsOnFerm(mutantsArea) {
    const purchasedMutants = window.gameState && window.gameState.purchasedMutants && typeof window.gameState.purchasedMutants === 'object' ? window.gameState.purchasedMutants : {};
    mutantsArea.innerHTML = '';
    mutantsWithEyes = [];
    Object.keys(purchasedMutants).forEach(btnId => {
        const count = purchasedMutants[btnId];
        const mutantId = btnId.replace('buy', '');
        for (let i = 0; i < count; i++) {
            createMutantOnFerm(mutantId);
        }
    });
    setTimeout(() => {
        const allMutants = mutantsArea.querySelectorAll('.mutant-on-ferm');
        allMutants.forEach(mutant => {
            const mutantId = mutant.dataset.mutantId;
            if (mutantId === 'Mutant1' || mutantId === 'Mutant2' || mutantId === 'Mutant3' || mutantId === 'Mutant4' || mutantId === 'Mutant5') {
                initMutantEyeOnFerm(mutant.id, mutantId);
            }
        });
        startAllMutantsMovement();
        initDragAndDrop();
    }, 100);
}

function mergePurchasedMutants(serverMutants, clientMutants) {
    const server = serverMutants && typeof serverMutants === 'object' ? serverMutants : {};
    const client = clientMutants && typeof clientMutants === 'object' ? clientMutants : {};
    const merged = { ...server };
    Object.keys(client).forEach(function (key) {
        const s = server[key] || 0;
        const c = client[key] || 0;
        merged[key] = Math.max(s, c);
    });
    return merged;
}

function initFermPage() {
    window.gameState = window.gameState || { coins: 0, purchasedMutants: {}, nextBonusAt: null };
    const mutantsArea = document.getElementById('mutantsArea');
    if (!mutantsArea) return;


    if (!mutantsArea.dataset.coinClickListener) {
        mutantsArea.dataset.coinClickListener = '1';

        function tryCountCoinBearerTap(targetElement) {
            const mutantEl = targetElement.closest('.mutant-on-ferm');
            const svg = targetElement.closest('svg[data-mutant-type="Mutant4"]');
            if (!mutantEl || !svg || mutantEl.dataset.mutantId !== 'Mutant4') return;
            const now = Date.now();
            if (now - lastCoinBearerTapTime < COIN_BEARER_DEBOUNCE_MS) return;
            lastCoinBearerTapTime = now;
            coinBearerClickCount += 1;
            if (coinBearerClickCount >= 10) {
                coinBearerClickCount = 0;
                if (typeof window.audioBuy !== 'undefined') {
                    window.audioBuy.currentTime = 0;
                    window.audioBuy.play().catch(() => {});
                }
                window.gameState.coins = (window.gameState.coins || 0) + 10;
                const countEl = document.getElementById('count');
                if (countEl) countEl.textContent = String(window.gameState.coins);
                if (typeof window.saveGameToServer === 'function') window.saveGameToServer();
            }
        }

        mutantsArea.addEventListener('click', function (e) {
            tryCountCoinBearerTap(e.target);
        });
        mutantsArea.addEventListener('touchend', function (e) {
            if (e.changedTouches && e.changedTouches[0]) {
                const touch = e.changedTouches[0];
                const target = document.elementFromPoint(touch.clientX, touch.clientY);
                if (target) tryCountCoinBearerTap(target);
            }
        }, { passive: true });
    }


    drawMutantsOnFerm(mutantsArea);


    let pendingJustHandled = false;
    const pending = window.pendingPurchase;
    if (pending && pending.mutantId && pending.btnId) {
        window.pendingPurchase = null;
        createMutantOnFerm(pending.mutantId, true);
        window.gameState.purchasedMutants[pending.btnId] = (window.gameState.purchasedMutants[pending.btnId] || 0) + 1;
        pendingJustHandled = true;
        if (typeof window.saveGameToServer === 'function') window.saveGameToServer();
    }


    fetch('api/load.php', { credentials: 'include' })
        .then(function (r) { return r.json(); })
        .then(function (data) {
            if (data.ok) {
                const serverMutants = (data.purchasedMutants && typeof data.purchasedMutants === 'object') ? data.purchasedMutants : {};
                const clientMutants = window.gameState.purchasedMutants || {};
                window.gameState.purchasedMutants = mergePurchasedMutants(serverMutants, clientMutants);
                let totalClient = Object.keys(clientMutants).reduce(function (sum, k) { return sum + (clientMutants[k] || 0); }, 0);
                let totalServer = Object.keys(serverMutants).reduce(function (sum, k) { return sum + (serverMutants[k] || 0); }, 0);
                if (totalClient <= totalServer && data.coins != null) {
                    window.gameState.coins = data.coins;
                }
                window.gameState.nextBonusAt = data.nextBonusAt != null ? data.nextBonusAt : window.gameState.nextBonusAt;
                const countEl = document.getElementById('count');
                if (countEl) countEl.textContent = String(window.gameState.coins);
                if (typeof window.applyBonusTimerFromStorage === 'function') window.applyBonusTimerFromStorage();
            }
            if (!pendingJustHandled) {
                drawMutantsOnFerm(mutantsArea);
            }
        })
        .catch(function () {});
}

export { createMutantOnFerm, initFermPage, cleanupFermPage };


window.createMutantOnFerm = createMutantOnFerm;
window.initFermPage = initFermPage;
window.initDragAndDrop = initDragAndDrop;
