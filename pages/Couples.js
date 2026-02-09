const renderCouples = () => {
    return `
        <section class="couples">
            <div class="container">
                <h2 date-translate="Найди пары - получи мутант коины">Найди пары - получи мутант коины</h2>
                <div class="couples-grid">
                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/bacteria.svg" alt="bacteria">
                            </div>
                        </div>
                    </div>
                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/bacteria.svg" alt="bacteria">
                            </div>
                        </div>
                    </div>

                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/mutant1.svg" alt="mutant1">
                            </div>
                        </div>
                    </div>
                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/mutant1.svg" alt="mutant1">
                            </div>
                        </div>
                    </div>

                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/mutant2.svg" alt="mutant2">
                            </div>
                        </div>
                    </div>
                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/mutant2.svg" alt="mutant2">
                            </div>
                        </div>
                    </div>

                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/mutant.svg" alt="mutant">
                            </div>
                        </div>
                    </div>
                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/mutant.svg" alt="mutant">
                            </div>
                        </div>
                    </div>

                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/mutant3.svg" alt="mutant3">
                            </div>
                        </div>
                    </div>
                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/mutant3.svg" alt="mutant3">
                            </div>
                        </div>
                    </div>

                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/mutant4.svg" alt="mutant4">
                            </div>
                        </div>
                    </div>
                    <div class="couple-card">
                        <div class="card-inner">
                            <div class="card-front">
                                <div class="card-pattern"></div>
                            </div>
                            <div class="card-back">
                                <img src="img/mutant4.svg" alt="mutant4">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <div class="wrapModalWin" id="wrapModalWin">
            <div class="modalWin">
                <div class="win-content">
                    <div class="win-title" data-translate="Вы выиграли!">🎉 Вы выиграли! 🎉</div>
                    <div class="win-message" data-translate="Вам начислено">Вам начислено <span class="win-coins">50</span> <i data-translate="мутант коинов">мутант коинов</i></div>
                    <div class="win-coins-animation">
                        <img src="img/coin.svg" alt="коины" class="coin-icon">
                    </div>
                    <button class="win-close-btn" id="closeModalWin" data-translate="Продолжить">Продолжить</button>
                </div>
            </div>
        </div>     
    `
}

export { renderCouples };

window.renderCouples = renderCouples;