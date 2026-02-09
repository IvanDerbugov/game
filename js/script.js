import { renderMain } from '../pages/Main.js';
import { renderFerm } from '../pages/Ferm.js';
import { renderShop } from '../pages/Shop.js';
import { renderCouples } from '../pages/Couples.js';
import { renderRunner } from '../pages/Runner.js';

import { initShopPage, shopCleanup } from './shop.js';
import { initFermPage, cleanupFermPage } from './initFerm-addMutant.js';
import { initCouplesPage } from './couples.js';
import { initRunnerPage, cleanupRunnerPage } from './runner.js';
import { initParticlesCanvas } from './particlesCanvas.js';
import { initCustomCursor } from './cursor.js';
import { translateAll } from './translate.js';
import { initBonusTimerFromStorage } from './getBonus.js';
import { initAuth } from './auth.js';

window.onhashchange = switchToStateFromURLHash;

const SPAState = {};


async function switchToStateFromURLHash() {
    const URLHash = window.location.hash;
    const stateStr = URLHash.slice(1);
    SPAState.pagename = stateStr !== "" ? stateStr : 'Main';

    let pageHTML = "";
    switch (SPAState.pagename) {
        case 'Main':
            pageHTML += renderMain();
            break;
        case 'Ferm':
            pageHTML += renderFerm();
            break;
        case 'About':
            pageHTML += `<section class="container" style="padding: 40px 50px; text-align: center;">
                <h2 data-translate="Об игре">Об игре</h2>
                <p style="max-width: 560px; margin: 20px auto 0; line-height: 1.6;" data-translate="about-game-text">Mutant Ferm — игра, в которой ты собираешь мутантов на ферме, покупаешь новых в магазине, играешь в мини-игры и зарабатываешь мутант-коины. Забирай бонус по таймеру, играй в «Парочки» и расширяй свою коллекцию!</p>
            </section>`;
            break;
        case 'Shop':
            pageHTML += renderShop();
            break;
        case 'Couples':
            pageHTML += renderCouples();
            break;
        case 'Runner':
            pageHTML += renderRunner();
            break;
    }
    
    if (window.particlesCleanup) {
        window.particlesCleanup();
        window.particlesCleanup = null;
    }
    if (window.particlesTimeout) {
        clearTimeout(window.particlesTimeout);
        window.particlesTimeout = null;
    }
    if (window.shopCleanup) {
        window.shopCleanup();
        window.shopCleanup = null;
    }
    if (typeof cleanupFermPage === 'function') {
        cleanupFermPage();
    }
    if (typeof cleanupRunnerPage === 'function') {
        cleanupRunnerPage();
    }
    
    document.getElementById('IPage').innerHTML = pageHTML;
    
    translateAll();

    if (SPAState.pagename === 'Shop') {
        initShopPage();
    }
    
    if (SPAState.pagename === 'Ferm') {

        initFermPage();
        window.particlesTimeout = setTimeout(() => {
            window.particlesCleanup = initParticlesCanvas();
            window.particlesTimeout = null;
        }, 100);
    }
    
    if (SPAState.pagename === 'Couples') {
        initCouplesPage();
    }
    if (SPAState.pagename === 'Runner') {
        initRunnerPage();
    }
    
    if (SPAState.pagename === 'Main' && window.initContactModal) {
        setTimeout(() => {
            window.initContactModal();
        }, 100);
    }
}

function switchToState(newState) {
    location.hash = newState.pagename;
}

window.switchToMainPage = () => switchToState({ pagename: 'Main' });
window.switchToFerm = () => switchToState({ pagename: 'Ferm' });
window.switchToRulesPage = () => switchToState({ pagename: 'About' });
window.switchToShopPage = () => switchToState({ pagename: 'Shop' });
window.switchToCouplesGame = () => switchToState({ pagename: 'Couples' });
window.switchToRunner = () => switchToState({ pagename: 'Runner' });

async function initApp() {
    initCustomCursor();
    initAuth();
    initBonusTimerFromStorage();
    await switchToStateFromURLHash();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

export { switchToStateFromURLHash };
