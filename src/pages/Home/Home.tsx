import './Home.css'

export default function Home() {

    return (
        <>

            <section className="cards_categoria" >

                <link to={pizza_de_pepperoni} className="pizza_de_pepperoni">
                    <img src="./assets/pizza-de-pepperoni-caseira-portal-minha-receita.webp" alt="pizza com brigadeiro" />
                    <h2>Pepperoni</h2>
                    <p>Pepperoni artesanal, queijo premium e massa crocante. Sabor marcante em cada fatia.</p>
                    <span>R$ 84,99</span>
                </link>


                <link to={pizza_de_brigadeiro} className="pizza_de_brigadeito">
                    <img src="./assets/brigadeiro.png" alt="pizza com brigadeiro" />
                    <h2>Brigadeiro</h2>
                    <p>Brigadeiro cremoso, base crocante e toque especial de granulado. Doçura e charme que encantam a cada mordida.</p>
                    <span>R$ 87,99</span>
                </>


                <div className="card 3">
                    <img src="./assets/Sensação.png" alt="pizza com brigadeiro" />
                    <h2>Sensação</h2>
                    <p>Chocolate meio amargo rico, base crocante e M&M's selecionados. Delicadeza e sabor em cada fatia.</p>
                    <span>R$ 87,99</span>
                </div>


                <div className="card 4">
                    <img src="./assets/quatro-queijo 1.png" alt="pizza com brigadeiro" />
                    <h2>Quatro queijo</h2>
                    <p>Queijos selecionados, cremosos e equilibrados sobre massa crocante. Sofisticação a cada fatia.</p>
                    <span>R$ 84,99</span>
                </div>

                <link to={ } className="card 5">
                    <img src="./assets/Frango.png" alt="pizza com brigadeiro" />
                    <h2>Frango</h2>
                    <p>Queijos selecionados, cremosos e equilibrados sobre massa crocante. Sofisticação a cada fatia.</p>
                    <span>R$ 84,99</span>
                    <link/>

                        <div className="card 6">
                        <img src="./assets/Chocolate com M&M's.png" alt="pizza com brigadeiro" />
                        <h2> Chocolate com M&M's</h2>
                        <p>Chocolate meio amargo intenso, base crocante e M&M’s especiais. Elegância e sabor em cada pedaço.</p>
                        <span>R$ 87,99</span>
                    </div>


            </section>
        </>
    )
}
