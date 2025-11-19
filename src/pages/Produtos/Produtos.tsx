import './Produtos.css';
import banner_1 from "../../assets/imgs/banner 1.png";
import banner_2 from "../../assets/imgs/banner 2.jpg";
import banner_3 from "../../assets/imgs/banner 3.png";
import Pizza_1 from "../../assets/imgs/pizza 1.webp";
import Pizza_2 from "../../assets/imgs/pizza 2.png";
import Pizza_3 from "../../assets/imgs/pizza 3.png";
import Pizza_4 from "../../assets/imgs/pizza 4.png";
import Pizza_5 from "../../assets/imgs/pizza 5.png";
import Pizza_6 from "../../assets/imgs/pizza 6.png";
import watsahpp from '../../assets/imgs/WhatsApp.svg-removebg-preview 2.svg'
import { useEffect, useState } from 'react';
import type { Pizza } from '../../types/Pizza';
import { getPizzas } from '../../Services/PizzasServices';

export default function Produtos() {

    const [Pizzas, setPizzas] = useState<Pizza[]>([]);

    const fetchPizzas = async () => {
        try {
            const dados = await getPizzas();
            console.log("dados retornados da api: ", dados)
            setPizzas(dados);
        } catch (error) {
            console.error("erro ao executar getPizzas: ", error)
        }
    }

    useEffect(() => {
        fetchPizzas();
    }, [])

    return (

        <main>

            <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={banner_1} className="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={banner_2} className="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={banner_3} className="d-block w-100" alt="..." />
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying"
                    data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying"
                    data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>


            <section className="container_produtos">
                <h1 className="acessivel">produtos de chocolate</h1>
                <div className="titulo">
                    <span>Chocolate</span>
                    <hr />
                </div>

                <section className="cards">
                    {
                        Pizzas.map((P: Pizza) => (
                            <div className="card_produto">
                                <img src={(P.imagens[0].length > 0) ? `http://localhost:3000/static/${P.imagens[0]}`: pizza_default} alt="Uma fatia de bolo de chocolate belga" />
                                <h2>{P.nome}</h2>
                                <p>{P.descricao }</p>
                                <span>{P.preco}</span>
                            </div>
                        ))
                    }

                </section>
            </section>

            <a className="whatsapp" href="https://wa.me/5511999999999?text=Olá%20,%20gostaria%20de%20mais%20informações."
                target="_blank">
                <img src={watsahpp} alt="icone do whatsapp" />
            </a>
        </main >
    )
}



