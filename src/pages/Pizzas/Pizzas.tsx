import './Pizzas.css';

import watsahpp from '../../assets/imgs/WhatsApp.svg-removebg-preview 2.svg'
import { useEffect, useState } from 'react';
import type { Pizza } from '../../types/Pizza';
import { getPizzas } from '../../Services/PizzasServices';
import Pizza_default from '../../assets/imgs/Pizza_default.webp'
import CardPizzas from '../../Components/CardPizzas';
import Header from '../../Components/Header/Header';
import Carrossel from '../../Components/Carrossel/Carrossel';

import { useLocation } from 'react-router-dom';
import CardPizzas from '../../Components/CardPizzas';

export default function Pizzas() {

    const [Pizzas, setPizzas] = useState<Pizza[]>([]);
    const location = useLocation();

    const parametrosPesquisados = new URLSearchParams(location.search);
    const termo_pesquisado = parametrosPesquisados.get('query');

    const fetchPizzas = async () => {
        try {
            const dados = await getPizzas();

            if (termo_pesquisado) {
                const dados_filtrados = dados.filter(P => P.categorias.some(cat =>
                    cat.toLowerCase() === termo_pesquisado.toLowerCase()));
                setPizzas(dados_filtrados)
            }
            else if (termo_pesquisado) {
                const dados_filtrados = dados.filter(P =>
                    P.nome.toLowerCase().includes(termo_pesquisado.toLowerCase()) ||
                    P.descricao.toLowerCase().includes(termo_pesquisado.toLowerCase()) ||
                    P.categorias.some(cat => cat.toLowerCase().includes(termo_pesquisado.toLowerCase()))
                )
                setPizzas(dados_filtrados)
            } else {
                console.log("dados retornados da api: ", dados)
                setPizzas(dados);
            }

            console.log("dados retornados da api: ", dados)
            setPizzas(dados);

        } catch (error) {
            console.error("erro ao executar getPizzas: ", error)
        }
    }

    useEffect(() => {
        fetchPizzas();
        console.log("termo pesquisado:", termo_pesquisado);
    }, [termo_pesquisado])

    return (
        <>
            <Header />
            <main>
                <Carrossel />
                <section className="container_Pizzas">
                    <h1 className="acessivel">Pizzas de chocolate</h1>
                    <div className="titulo">
                        <span>
                            {
                                termo_pesquisado ? `resultados para: ${termo_pesquisado}` : "nome da categoria"
                            }
                        </span>
                        <hr />
                    </div>

                    <section className="cards">
                        {
                            Pizzas.map((P: Pizza) => (
                                <CardPizzas
                                    key={P.id}
                                    nome={P.nome}
                                    categorias={P.categorias}
                                    descricao={P.descricao}
                                    imagem={P.imagem[0] ?? ""}
                                    preco={0}


                                />
                            ))
                        }

                    </section>
                </section>

                <a className="whatsapp" href="https://wa.me/5511999999999?text=Olá%20,%20gostaria%20de%20mais%20informações."
                    target="_blank">
                    <img src={watsahpp} alt="icone do whatsapp" />
                </a>
            </main >
        </>
    )
}


