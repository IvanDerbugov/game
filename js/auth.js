
export function initAuth() {
    const API = 'api';
    const wrapModal = document.getElementById('wrapModalAuth');
    const closeBtn = document.getElementById('closeModalAuth');
    const authBlock = document.getElementById('authBlock');
    const formLogin = document.getElementById('authFormLogin');
    const formRegister = document.getElementById('authFormRegister');
    const tabs = document.querySelectorAll('.modalAuthTab');
    const errorLogin = document.getElementById('authErrorLogin');
    const errorRegister = document.getElementById('authErrorRegister');

    if (!wrapModal || !authBlock) return;

    window.gameState = window.gameState || { coins: 0, purchasedMutants: {}, nextBonusAt: null };

    function getGameState() {
        const g = window.gameState;

        let mutants = {};
        if (g.purchasedMutants && typeof g.purchasedMutants === 'object') {
            mutants = { ...g.purchasedMutants };
        }

        let bonus = null;
        if (g.nextBonusAt != null) {
            bonus = g.nextBonusAt;
        }

        return {
            coins: g.coins || 0,
            purchasedMutants: mutants,
            nextBonusAt: bonus
        };
    }

    function saveGame(showFeedback) {
        const state = getGameState();
        fetch(API + '/save.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
                coins: state.coins,
                purchasedMutants: state.purchasedMutants,
                nextBonusAt: state.nextBonusAt
            })
        })
            .then(function (r) { return r.json(); })
            .then(function (data) {
                if (showFeedback && data.ok) {
                    const btn = document.getElementById('btnSave');
                    if (btn) {
                        const wasText = btn.textContent;
                        btn.textContent = typeof window.translate === 'function' ? window.translate('Сохранено') : 'Сохранено';
                        btn.disabled = true;
                        setTimeout(function () {
                            btn.textContent = wasText;
                            btn.disabled = false;
                        }, 1500);
                    }
                }
            })
            .catch(function () {});
    }

    function loadGame() {
        fetch(API + '/load.php', { credentials: 'include' })
            .then(function (r) { return r.json(); })
            .then(function (data) {
                if (!data.ok || data.error) return;
                window.gameState.coins = data.coins != null ? data.coins : 0;
                window.gameState.purchasedMutants = (data.purchasedMutants && typeof data.purchasedMutants === 'object') ? data.purchasedMutants : {};
                window.gameState.nextBonusAt = data.nextBonusAt != null ? data.nextBonusAt : null;
                const countEl = document.getElementById('count');
                if (countEl) countEl.textContent = String(window.gameState.coins);
                if (typeof window.applyBonusTimerFromStorage === 'function') window.applyBonusTimerFromStorage();
            })
            .catch(function () {});
    }

    function openModal(tab) {
        wrapModal.classList.add('show');
        if (tab === 'register') {
            document.querySelector('.modalAuthTab[data-tab="register"]').classList.add('active');
            document.querySelector('.modalAuthTab[data-tab="login"]').classList.remove('active');
            formRegister.style.display = 'block';
            formLogin.style.display = 'none';
            errorRegister.textContent = '';
        } else {
            document.querySelector('.modalAuthTab[data-tab="login"]').classList.add('active');
            document.querySelector('.modalAuthTab[data-tab="register"]').classList.remove('active');
            formLogin.style.display = 'block';
            formRegister.style.display = 'none';
            errorLogin.textContent = '';
        }
    }

    function closeModal() {
        wrapModal.classList.remove('show');
    }

    function setLoggedIn(login) {
        authBlock.innerHTML = '<span class="authHello">' + (typeof window.translate === 'function' ? window.translate('Привет') : 'Привет') + ', <strong>' + escapeHtml(login) + '</strong></span> <button type="button" id="btnSave" class="btnSave" data-translate="Сохранить">Сохранить</button> <button type="button" id="btnLogout" data-translate="Выйти">Выйти</button>';
        const btnSave = document.getElementById('btnSave');
        const btnLogout = document.getElementById('btnLogout');
        if (btnSave) btnSave.addEventListener('click', function () { saveGame(true); });
        if (btnLogout) btnLogout.addEventListener('click', logout);
        if (typeof window.translateAll === 'function') window.translateAll();
        loadGame();
    }

    function setLoggedOut() {
        window.gameState = { coins: 0, purchasedMutants: {}, nextBonusAt: null };
        const countEl = document.getElementById('count');
        if (countEl) countEl.textContent = '0';
        authBlock.innerHTML = '<button type="button" id="btnLogin" data-translate="Войти">Войти</button><button type="button" id="btnRegister" data-translate="Зарегистрироваться">Зарегистрироваться</button>';
        document.getElementById('btnLogin').addEventListener('click', function () { openModal('login'); });
        document.getElementById('btnRegister').addEventListener('click', function () { openModal('register'); });
        if (typeof window.translateAll === 'function') window.translateAll();
    }

    function escapeHtml(s) {
        const div = document.createElement('div');
        div.textContent = s;
        return div.innerHTML;
    }

    function checkAuth() {
        fetch(API + '/check.php', { credentials: 'include' })
            .then(function (r) { return r.json(); })
            .then(function (data) {
                if (data.ok && data.login) {
                    setLoggedIn(data.login);
                } else {
                    setLoggedOut();
                }
            })
            .catch(function () { setLoggedOut(); });
    }

    function logout() {
        fetch(API + '/logout.php', { credentials: 'include' })
            .then(function () { setLoggedOut(); });
    }

    function validateRegister(login, password) {
        const l = typeof login === 'string' ? login.trim() : '';
        const p = typeof password === 'string' ? password : '';
        if (!l || !/\S/.test(l)) {
            return 'Введите логин (хотя бы один символ)';
        }
        if (l.length > 17) {
            return 'Логин не длиннее 17 символов';
        }
        if (!p || !/\S/.test(p)) {
            return 'Введите пароль (хотя бы один символ)';
        }
        return '';
    }

    function submitForm(form, url, errEl) {
        const login = (form.querySelector('[name="login"]') || {}).value.trim();
        const password = (form.querySelector('[name="password"]') || {}).value;
        errEl.textContent = '';

        if (form.id === 'authFormRegister') {
            const msg = validateRegister(login, password);
            if (msg) {
                errEl.textContent = msg;
                return;
            }
        }

        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ login: login, password: password })
        })
            .then(function (r) { return r.json(); })
            .then(function (data) {
                if (data.ok) {
                    closeModal();
                    setLoggedIn(data.login || login);
                } else {
                    errEl.textContent = data.error || 'Ошибка';
                }
            })
            .catch(function () {
                errEl.textContent = 'Ошибка сети';
            });
    }

    closeBtn.addEventListener('click', closeModal);
    wrapModal.addEventListener('click', function (e) {
        if (e.target === wrapModal) closeModal();
    });

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            openModal(this.getAttribute('data-tab'));
        });
    });

    formLogin.addEventListener('submit', function (e) {
        e.preventDefault();
        submitForm(formLogin, API + '/login.php', errorLogin);
    });
    formRegister.addEventListener('submit', function (e) {
        e.preventDefault();
        submitForm(formRegister, API + '/register.php', errorRegister);
    });

    document.getElementById('btnLogin').addEventListener('click', function () { openModal('login'); });
    document.getElementById('btnRegister').addEventListener('click', function () { openModal('register'); });

    window.saveGameToServer = function () { saveGame(false); };
    checkAuth();
}