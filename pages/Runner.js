const renderRunner = () => {
    return `
        <section class="runner">
            <div class="runner-container">
                <div class="runner-hud">
                    <span class="runner-score"><span data-translate="Очки">Очки</span>: <span id="runnerScore">0</span></span>
                    <span class="runner-coins-hud"><span data-translate="Монеты">Монеты</span>: <span id="runnerCoins">0</span></span>
                </div>
                <canvas id="runnerCanvas" tabindex="0"></canvas>
                <div class="runner-overlay runner-start" id="runnerStartOverlay">
                    <h2 data-translate="Раннер мутанта">Раннер мутанта</h2>
                    <p data-translate="runner-instructions">Пробел или клик — прыжок. Стрелка вниз — присесть. Собирай коины, уворачивайся от препятствий. С каждым метром быстрее!</p>
                    <button type="button" class="runner-btn" id="runnerStartBtn" data-translate="Старт">Старт</button>
                </div>
                <div class="runner-overlay runner-gameover" id="runnerGameOverOverlay" style="display: none;">
                    <h2 data-translate="Конец забега">Конец забега</h2>
                    <p><span data-translate="Очки">Очки</span>: <strong id="runnerFinalScore">0</strong></p>
                    <p><span data-translate="Собрано коинов">Собрано коинов</span>: <strong id="runnerFinalCoins">0</strong></p>
                    <button type="button" class="runner-btn" id="runnerRestartBtn" data-translate="Ещё раз">Ещё раз</button>
                </div>
            </div>
        </section>
    `;
};

export { renderRunner };
window.renderRunner = renderRunner;
