export const renderMain = () => {
    return `
    <section class="main-page container">
        <h1 class="main-title" data-translate="Mutant Ferm">Mutant Ferm</h1>
        <p class="main-subtitle" data-translate="main-subtitle">Собирай мутантов, играй в мини-игры и зарабатывай коины</p>
        <div class="main-edge-mutants">
            <div class="main-peek main-peek-left">
                <img src="img/mutant1.svg" alt="" class="main-peek-img">
                <img src="img/mutant2.svg" alt="" class="main-peek-img">
                <img src="img/mutant5.svg" alt="" class="main-peek-img">
            </div>
            <div class="main-peek main-peek-right">
                <img src="img/mutant3.svg" alt="" class="main-peek-img">
                <img src="img/mutant4.svg" alt="" class="main-peek-img">
                <img src="img/mutant.svg" alt="" class="main-peek-img">
            </div>
        </div>
        <div class="main-buttons flex">
            <button type="button" class="main-btn main-btn-about" onclick="switchToRulesPage()" data-translate="Об игре">Об игре</button>
            <button type="button" class="main-btn main-btn-shop" onclick="switchToShopPage()" data-translate="Купить мутанта">Купить мутанта</button>
            <button type="button" class="main-btn main-btn-contact" onclick="openContactModal()" data-translate="Связаться со мной">Связаться со мной</button>
        </div>
        
        <div class="modal-overlay" id="contactModal">
            <div class="modal-content contact-modal-content">
                <button class="modal-close" id="closeContactModal" title="Закрыть">&times;</button>
                <h3 data-translate="Связаться со мной">Связаться со мной</h3>
                <form class="contact-form" id="contactForm" method="POST">
                    <label>
                        <span class="label-text" data-translate="Ваше имя">Ваше имя</span>
                        <input type="text" name="name" required placeholder="Введите ваше имя" data-translate-placeholder="Введите ваше имя">
                    </label>
                    <label>
                        <span class="label-text" data-translate="Тип обращения">Тип обращения</span>
                        <div class="radio-group">
                            <label class="radio-label">
                                <input type="radio" name="requestType" value="bug" required>
                                <span data-translate="Баг">Баг</span>
                            </label>
                            <label class="radio-label">
                                <input type="radio" name="requestType" value="suggestion" required>
                                <span data-translate="Предложение">Предложение</span>
                            </label>
                            <label class="radio-label">
                                <input type="radio" name="requestType" value="cooperation" required>
                                <span data-translate="Сотрудничество">Сотрудничество</span>
                            </label>
                        </div>
                    </label>
                    <div class="contact-toggle">
                        <div class="contact-options">
                            <span class="contact-option active" data-type="email" data-translate="Ваш e-mail">Ваш e-mail</span>
                            <span class="contact-separator" data-translate="ИЛИ">ИЛИ</span>
                            <span class="contact-option" data-type="phone" data-translate="Ваш телефон">Ваш телефон</span>
                        </div>
                        <input type="email" name="email" id="contactInputModal" required placeholder="example@email.com">
                    </div>
                    <label>
                        <span class="label-text" data-translate="Сообщение">Сообщение</span>
                        <textarea name="message" required rows="4"></textarea>
                    </label>
                    <button type="submit" id="contactSubmitBtn" class="contact-submit" data-translate="Отправить">Отправить</button>
                </form>
                <div class="contact-success" id="contactSuccess" style="display:none;" data-translate="contact-success-message">Спасибо! Ваше сообщение отправлено. Я свяжусь с вами в ближайшее время!</div>
                <div class="contact-loading" id="contactLoading" style="display:none;">
                    <span class="spinner"></span> <span data-translate="Отправка...">Отправка...</span>
                </div>
            </div>
        </div>
    </section>
    `;
};
