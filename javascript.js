const navHeader = document.querySelector('nav');
const asideButtom = document.querySelector("svg");
const xButtom = document.querySelector('#svgX');
const aside = document.querySelector('aside');
const body = document.querySelector("body");
const main = document.querySelector("main");
const navsA = document.querySelectorAll(`a`);
const navegacao = document.querySelectorAll('nav');


const toast = document.querySelector(`.toast`);
const bottomButtons = document.querySelectorAll(`#bottomButtons img`);
const blockBox = document.querySelector(`#block`);
const buttom = document.querySelector(`#toastButtom`);

/* variáveis alteráveis origem !important*/
let imgs = document.querySelectorAll("main img, footer img");
let titulos = document.querySelectorAll("h3");
let paragrafos = document.querySelectorAll("p");
let titulosDeParagrafos = document.querySelectorAll("h4");
let sections = document.querySelectorAll(`section`);
/* Correção Footer */
const imgsF = document.querySelectorAll("footer img");
const titulosF = document.querySelectorAll("h3");
const paragrafosF = document.querySelectorAll("p");

/* declaração dos alteráveis*/
function declareAlteraveis() {
    imgs = document.querySelectorAll("main img, footer img");
    titulos = document.querySelectorAll("h3");
    paragrafos = document.querySelectorAll("p");
    titulosDeParagrafos = document.querySelectorAll("h4");
    sections = document.querySelectorAll(`section`);
}
declareAlteraveis();

asideButtom.addEventListener('click', asideMenu);
xButtom.addEventListener('click', asideMenu);

main.addEventListener('click', () => {
    if (!aside.classList.contains("mostrar")) {
        asideMenu()
    }
});

function asideMenu() {
    aside.classList.toggle('mostrar');
    asideButtom.classList.toggle('mostrar');
    xButtom.classList.toggle('mostrar');
    body.classList.toggle("bodyShadow");
    shadowMain();
}

function shadowMain() {
    imgs.forEach(img => {
        img.classList.toggle("imgsShadow");
    });
    titulos.forEach(titulo => {
        titulo.classList.toggle("textReverseH4");
    });
    titulosDeParagrafos.forEach(titulosP => {
        titulosP.classList.toggle("textReverseH4");
    });
    paragrafos.forEach(paragrafo => {
        paragrafo.classList.toggle("textReverse");
    });
    sections.forEach(section =>{
        section.classList.toggle(`sectionShadowLow`)
    });
};

function shadowFooterCorrecao() {
    imgsF.forEach(img => {
        img.classList.toggle("imgsShadow");
    });
    paragrafosF.forEach(paragrafo => {
        paragrafo.classList.toggle("textReverse");
    });
};

navegacao.forEach(a => {
    a.addEventListener(`click`, function (click) {

        const buttom = click.target.closest(`a`);

        if (buttom && a.contains(buttom)) {
            setup(buttom);
        }

        function setup(buttom) {
            switch (buttom.id) {
                case `entradas`: setupEntrada();
                    break;
                case `pratosPrincipais`: setupPratosPrincipais();
                    break;
                case `sobremesas`: setupSobremesas();
                    break;
            }
        }
        /* há dois destes */
        declareAlteraveis();
        if (buttom.classList.contains(`aside`)) {/* por algum motivo está invertido */ /* E SÓ DA PROBLEMA NO FOOTER QUE NÃO INVERTEU LÁ */
            asideMenu();
            shadowMain();
            shadowFooterCorrecao();
        }
    });
});

function setupEntrada() {
    main.innerHTML = `
        <div>

            <h3>Entradas</h3>
            <br>

            <section>
                <div>
                    <div>
                        <h4>Croquetes de Cogumelos</h4>
                        <p>Croquetes feitos de cogumelos dissecados</p>
                        <!-- <p>200g</p> -->
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/sla.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Nachos com Reescar</h4>
                        <p>Nachos refogados com feijão preto, chouriço vermelho e molho barbecue</p>
                        <!-- <p>200g</p> -->
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/nachos_com_reescar.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Cobertura de Pudim Preto</h4>
                        <p>Pão caseiro de campo, muzzarela e queijo brie</p>
                        <!-- <p>200g</p> -->
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/cobertura_de_pudim_preto.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Tiras de Mussarela</h4>
                        <p>Tiras mozzarella assados</p>
                        <!-- <p>200g</p> -->
                    </div>
                    <div class="boxValor">
                        <p class="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/tiras_de_mussarela.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Porção de Batatas Fritas com Cheddar e Bacon</h4>
                        <p>200g</p>
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/batata_frita_com_cheedar.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Ração Rabas</h4>
                        <p>Torresmos de lsectiona</p>
                        <!-- <p>200g</p> -->
                    </div>
                    <div class="boxValor3">
                        <p class="valor3">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/racao_rabas.png" alt="">
                </div>
            </section>
        </div>
    `;
    declareAlteraveis();
};

function setupPratosPrincipais() {
    main.innerHTML = `
        <div>
            <h3>Pratos Principais</h3>
            <br>

            <section>
                <div>
                    <div>
                        <h4>Bebês de Lsectiona</h4>
                        <p>Com manga e melancia grelhada</p>
                        <!-- <p>200g</p> -->
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/bebes_de_lsectiona.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Asas de Frango</h4>
                        <p>Torta de Asas de frango e frito com molho de churrasco</p>
                        <!-- <p>200g</p> -->
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/frango.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Cobertura de Campo</h4>
                        <p>Chouriço de sangue, batata, chutney de maçã e creme de endro</p>
                        <!-- <p>200g</p> -->
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/macarrao.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Tampa de Moela</h4>
                        <p>Pão doce com manga, abacaxi, gengibre, pimenta e pipoca</p>
                        <!-- <p>200g</p> -->
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/salmao_grelhado.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Jalapeños Recheados</h4>
                        <p>Jalapeños recheados com camarão e queijo cheddar com bacon</p>
                        <p>200g</p>
                    </div>
                    <div>
                        <p class="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/camarao.png" alt="">
                </div>

            </section>

            <section>
                <div>
                    <div>
                        <h4>Lê Nuestro</h4>
                        <p>Prato do chefe, picanha picada com batata fina e purê da casa</p>
                        <!-- <p>200g</p> -->
                    </div>
                    <div class="boxValor3">
                        <p class="valor3">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/foto-entradas.jpg" alt="">
                </div>
            </section>
        </div>`
};

function setupSobremesas() {
    main.innerHTML = `
        <div>
        <h3>Sobremesas</h3>
            <br>

            <section>
                <div>
                    <div>
                        <h4>Crocante de Banana e Nutella</h4>
                        <p>200g</p>
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/ice_cream.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Salada de frutas</h4>
                        <!--<p>Torta de Asas de frango e frito com molho de churrasco</p>-->
                        <p>200g</p>
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/salada_de_frutas.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Creme caseiro</h4>
                        <!--<p>Croquetes feitos de cogumelos dissecados</p>-->
                        <p>200g</p>
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/creme_brule.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Cobertura de Pudim Preto</h4>
                        <p>Pão caseiro de campo, muzzarela e queijo brie</p>
                        <p>200g</p>
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/cobertura_de_pudim_preto.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Cobertura de Campo</h4>
                        <p>Chouriço de sangue, batata, chutney de maçã e creme de endro</p>
                        <p>200g</p>
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/croquetes_de_cogumelo.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Tampa de Moela</h4>
                        <p>Pão doce com manga, abacaxi, gengibre, pimenta e pipoca</p>
                        <p>200g</p>
                    </div>
                    <div>
                        <p id="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/costelka_achoeu.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Fondue de chocolate</h4>
                        <!--<p>Tiras mozzarella assados</p> -->
                        <p>200g</p>
                    </div>
                    <div class="boxValor">
                        <p class="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/petit.png" alt="">
                </div>
            </section>

            <section>
                <div>
                    <div>
                        <h4>Degustação de Mousses</h4>
                        <!--<p>Jalapeños recheados com camarão e queijo cheddar com bacon</p> -->
                        <p>200g</p>
                    </div>
                    <div>
                        <p class="valor">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/mouses.png" alt="">
                </div>

            </section>

            <section>
                <div>
                    <div>
                        <h4>Cheesecake</h4>
                        <!--<p>Torresmos de lsectiona</p>-->
                        <!-- <p>200g</p> -->
                    </div>
                    <div class="boxValor3">
                        <p class="valor3">R$49,90</p>
                    </div>
                </div>
                <div>
                    <img src="./imgs/cheesecake.png" alt="">
                </div>
            </section>
        </div>
    `;
};


setupEntrada();

bottomButtons.forEach(bottomButton =>{
    bottomButton.addEventListener('click', () => {
        setupToast();
    });
});

buttom.addEventListener(`click`, ()=> {
    toast.classList.add(`mostrar`);
    blockBox.classList.add(`mostrar`);
})

function setupToast(){
    toast.classList.remove(`mostrar`);
    blockBox.classList.remove(`mostrar`);
}