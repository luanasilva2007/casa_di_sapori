import './CardProduto.css';
import Pizza_default from "../assets/imgs/Pizza_default.webp"
import type { CardProdutoProps } from '../types/CardProdutoProps';
import { }


export default function CardProduto({ nome, descricao, imagem, preco, id }: CardProdutoProps) {
    return (
        <div key={id} className="card_produto">
            <img src={(imagem.length > 0) ? `http://localhost:3000/static/${imagem[0]}` : Pizza_default} alt={"imagem do produto:" + descricao} />
            <h2>{nome}</h2>
            <p>{(descricao.length > 0) ? descricao : "descricao nao informada"}</p>
            <span>{FormatosService.PrecoBR(preco)} / </span>
        </div>

    )
}

