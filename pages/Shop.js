import { renderMutant1 } from '../moduls/mutant1.js';
import { renderMutant2 } from '../moduls/mutant2.js';
import { renderMutant4 } from '../moduls/mutant4.js';
import { renderMutant5 } from '../moduls/mutant5.js';

const renderShop = () => {
return `
<section class="shop container">
    <h3 data-translate="Каталог мутантов">Каталог мутантов</h3>
    <div class="mutants-list">
        <div class="mutant-item flex">
            <div class="mutant-item-pic">
                <img src="img/bacteria.svg" alt="" id="bacteria">
            </div>
            <div class="mutant-item-info">
                <div class="mutant-item-top flex">
                    <div class="mutant-buttons flex">
                        <button class="buy-btn" id="buyBacteria" data-price="10" data-translate="купить">купить</button>
                        <button class="sell-btn" data-mutant-btn-id="buyBacteria" data-sell-price="5" data-translate="продать">продать</button>
                    </div>
                    <div class="mutant-price flex">
                        <span>10</span>
                        <img src="img/coin.svg" alt="коины">
                    </div>
                </div>
                <h4 data-translate="Бактерия">Бактерия</h4>
                <p class="mutant-description" data-translate="bacteria-description">Бактерии - это элементарный вид
                    жизни, микроскопические организмы, которые были одними из первых обитателей Криптоне. Их появление
                    на планете миллионы световых лет назад стало ключевым моментом в зарождении жизни, положив начало
                    многообразию форм разума. Они представляют собой крошечных, но очень вредных мутантов, способных
                    увеличивать шанс мутации у других существ. Их главная цель - выжить любой ценой. Не смотря на злой
                    вид и не особо дружелюбное поведение из-за своего размера особой опасности не представляют.</p>
                <button class="read-more-btn" data-translate="читать полностью">читать полностью</button>
                <p class="mutant-owned"><span data-translate="У тебя">У тебя</span>: <span class="mutant-owned-count" data-mutant-btn-id="buyBacteria">0</span></p>
            </div>
        </div>
        <div class="mutant-item flex">
            <div class="mutant-item-pic">
                <svg height="800px" width="800px" version="1.1" id="mutant1" xmlns="http://www.w3.org/2000/svg"
                    xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve"> 
                    ${renderMutant1()}
                </svg>
            </div>
            <div class="mutant-item-info">
                <div class="mutant-item-top flex">
                    <div class="mutant-buttons flex">
                        <button class="buy-btn" id="buyMutant1" data-price="25" data-translate="купить">купить</button>
                        <button class="sell-btn" data-mutant-btn-id="buyMutant1" data-sell-price="12" data-translate="продать">продать</button>
                    </div>
                    <div class="mutant-price flex">
                        <span>25</span>
                        <img src="img/coin.svg" alt="коины">
                    </div>
                </div>
                <h4 data-translate="Зелёный Радист">Зелёный Радист</h4>
                <p class="mutant-description" data-translate="mutant1-description">Зелёный Радист - уникальный мутант с
                    двумя мощными антеннами на голове, которые излучают особые сигналы дружелюбия. Его яркий зелёный
                    окрас появился в результате мутации после поглощения редких кристаллов зелёной энергии, найденных в
                    глубинах криптонских пещер. Главная особенность этого мутанта - способность посылать успокаивающие
                    радиосигналы всем окружающим мутантам, значительно повышая их настроение и дружелюбие. Благодаря
                    этому он может создавать гармонию в группе мутантов, снижая агрессию и конфликты. Однако, кроме этой
                    способности, он практически бесполезен - не обладает силой, скоростью или интеллектом. Его часто
                    используют как "живой генератор хорошего настроения" в колониях мутантов, где важна стабильность и
                    мирное сосуществование.</p>
                <button class="read-more-btn" data-translate="читать полностью">читать полностью</button>
                <p class="mutant-owned"><span data-translate="У тебя">У тебя</span>: <span class="mutant-owned-count" data-mutant-btn-id="buyMutant1">0</span></p>
            </div>
        </div>
        <div class="mutant-item flex">
            <div class="mutant-item-pic">
                <svg version="1.1" id="mutant2" xmlns="http://www.w3.org/2000/svg"
                    xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="300px" height="282px"
                    viewBox="0 0 300 282" xml:space="preserve">
                    ${renderMutant2()}
                </svg>
            </div>
            <div class="mutant-item-info">
                <div class="mutant-item-top flex">
                    <div class="mutant-buttons flex">
                        <button class="buy-btn" id="buyMutant2" data-price="40" data-translate="купить">купить</button>
                        <button class="sell-btn" data-mutant-btn-id="buyMutant2" data-sell-price="20" data-translate="продать">продать</button>
                    </div>
                    <div class="mutant-price flex">
                        <span>40</span>
                        <img src="img/coin.svg" alt="коины">
                    </div>
                </div>
                <h4 data-translate="Спринтер">Спринтер</h4>
                <p class="mutant-description" data-translate="mutant2-description">Фиолетовый Спринтер - один из самых
                    необычных обитателей Криптона. Его яркий окрас появился в результате редкой мутации после контакта с
                    кристаллами фиолетовой энергии, которые он по своей глупости сожрал. Несмотря на то, что он не
                    отличается особым интеллектом и часто ведёт себя трусливо, его главное преимущество - невероятная
                    скорость. Он может развивать скорость до 200 земных км в час, что делает его идеальным разведчиком.
                    Его трусость на самом деле - это инстинкт самосохранения, который помог ему выжить в суровых
                    условиях Криптона. Когда он чувствует опасность, его фиолетовая кожа начинает светиться,
                    предупреждая других об угрозе.</p>
                <button class="read-more-btn" data-translate="читать полностью">читать полностью</button>
                <p class="mutant-owned"><span data-translate="У тебя">У тебя</span>: <span class="mutant-owned-count" data-mutant-btn-id="buyMutant2">0</span></p>
            </div>
        </div>
        <div class="mutant-item flex">
            <div class="mutant-item-pic">
                <img src="img/mutant3.svg" alt="" id="mutant3">
            </div>
            <div class="mutant-item-info">
                <div class="mutant-item-top flex">
                    <div class="mutant-buttons flex">
                        <button class="buy-btn" id="buyMutant3" data-price="50" data-translate="купить">купить</button>
                        <button class="sell-btn" data-mutant-btn-id="buyMutant3" data-sell-price="25" data-translate="продать">продать</button>
                    </div>
                    <div class="mutant-price flex">
                        <span>50</span>
                        <img src="img/coin.svg" alt="коины">
                    </div>
                </div>
                <h4 data-translate="Пришелец">Пришелец</h4>
                <p class="mutant-description" data-translate="mutant3-description">Зелёный Пришелец — настоящий инопланетянин, и вам представилась редкая возможность приобрести его. Он не один: вместе с ним к вам переходит его летающая тарелка, которая время от времени прилетает и подкидывает на ферму случайных мутантов с разных планет — то бактерию, то спринтера, то кого-то ещё. Сам он прибыл на Криптон с далёкой планеты Ксенон-7 после крушения исследовательского корабля. Ярко-зелёная кожа и огромные выразительные глаза — типичный облик обитателей Ксенона, мира тройных закатов и кристаллических океанов. Пришелец невероятно любопытен и дружелюбен: не говорит на криптонском, зато отлично объясняется жестами и мимикой, а его большие глаза видят в темноте и замечают малейшую опасность. На родине таких существ считают посланцами удачи. Покупая его, вы получаете не только питомца, но и целый «космический лифт» случайных мутантов.</p>
                <button class="read-more-btn" data-translate="читать полностью">читать полностью</button>
                <p class="mutant-owned"><span data-translate="У тебя">У тебя</span>: <span class="mutant-owned-count" data-mutant-btn-id="buyMutant3">0</span></p>
            </div>
        </div>
        <div class="mutant-item flex">
            <div class="mutant-item-pic">
                <svg version="1.1" id="mutant4" xmlns="http://www.w3.org/2000/svg"
                    xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="300px" height="282px"
                    viewBox="0 0 300 282" xml:space="preserve">
                    ${renderMutant4()}
                </svg>
            </div>
            <div class="mutant-item-info">
                <div class="mutant-item-top flex">
                    <div class="mutant-buttons flex">
                        <button class="buy-btn" id="buyMutant4" data-price="100" data-translate="купить">купить</button>
                        <button class="sell-btn" data-mutant-btn-id="buyMutant4" data-sell-price="50" data-translate="продать">продать</button>
                    </div>
                    <div class="mutant-price flex">
                        <span>100</span>
                        <img src="img/coin.svg" alt="коины">
                    </div>
                </div>
                <h4 data-translate="Коиноносец">Коиноносец</h4>
                <p class="mutant-description" data-translate="mutant4-description">Коиноносец — родной брат Спринтера. Умом он, честно говоря, тоже не блещет: та же привычка налетать на кристаллы и та же нежная душа. Зато дружелюбие у него зашкаливает — он первый бежит знакомиться с новыми мутантами и вечно тащит кому-нибудь «подарок»: камешек, веточку или найденную монетку. Окрас у него цвета мутант-коинов: золотисто-янтарный, будто он сам слеплен из счастья и монет. Главная особенность: он приносит мутант-коины своему обладателю. Откуда именно — никто не знает: то ли находит в траве, то ли выменивает у проходящих космоторговцев, то ли они у него просто вырастают от радости. Так или иначе, с ним на ферме появляется стабильный пассивный доход. Остальные мутанты его обожают, а он вечно улыбается и подбрасывает коины в воздух. Идеальный питомец для тех, кто любит, когда в кармане звенит.</p>
                <button class="read-more-btn" data-translate="читать полностью">читать полностью</button>
                <p class="mutant-owned"><span data-translate="У тебя">У тебя</span>: <span class="mutant-owned-count" data-mutant-btn-id="buyMutant4">0</span></p>
            </div>
        </div>
        <div class="mutant-item flex">
            <div class="mutant-item-pic">
                <svg version="1.1" id="mutant5" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 600 900" xml:space="preserve" style="width:120px;height:180px">
                    ${renderMutant5()}
                </svg>
            </div>
            <div class="mutant-item-info">
                <div class="mutant-item-top flex">
                    <div class="mutant-buttons flex">
                        <button class="buy-btn" id="buyMutant5" data-price="60" data-translate="купить">купить</button>
                        <button class="sell-btn" data-mutant-btn-id="buyMutant5" data-sell-price="30" data-translate="продать">продать</button>
                    </div>
                    <div class="mutant-price flex">
                        <span>60</span>
                        <img src="img/coin.svg" alt="коины">
                    </div>
                </div>
                <h4 data-translate="Глазастик">Глазастик</h4>
                <p class="mutant-description" data-translate="mutant5-description">Глазастик — мутант с невероятно большими выразительными глазами. Его взгляд словно проникает в душу, а зрачки следят за каждым движением. Дружелюбный и любопытный, он обожает наблюдать за другими обитателями фермы. Говорят, что с ним никогда не бывает скучно.</p>
                <button class="read-more-btn" data-translate="читать полностью">читать полностью</button>
                <p class="mutant-owned"><span data-translate="У тебя">У тебя</span>: <span class="mutant-owned-count" data-mutant-btn-id="buyMutant5">0</span></p>
            </div>
        </div>
    </div>
</section>
`;
}

export { renderShop };
window.renderShop = renderShop;