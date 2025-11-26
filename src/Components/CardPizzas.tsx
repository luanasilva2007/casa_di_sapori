import './CardPizzas.css';
import Pizza_default from "../assets/imgs/Pizza_default.webp"
import type { CardPizzasProps } from '../types/CardPizzasProps';
import { FormatosService } from '../Services/FormatosService';


export default function CardPizzas({ nome, descricao, imagem, preco, id, categorias }: CardPizzasProps) {
    return (
        <div key={id} className="card_Pizzas">
            <img src={(imagem.length > 0) ? `http://localhost:3000/static/${imagem}` : Pizza_default} alt="Uma fatia de bolo de chocolate belga" />
            <h2>{nome}</h2>
            <p>{(descricao.length > 0) ? descricao : "descrição nao informada"}</p>
            <div>
                <span>{FormatosService.precoBR(preco)}</span>
                <br />
                <span>{preco}</span>
                <span>{categorias}</span>
            </div>
        </div>


    )
}

