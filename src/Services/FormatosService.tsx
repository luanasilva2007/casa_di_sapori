export const FormatosService = {
    precoBR: (preco: number): string => {
        return `${preco.toLocaleString(`pt-BR`, {
            style: 'currency',
            currency: 'BRL',
        })}`
    },
 pesoEmkg: (valorPeso: number): string => {
    return `${valorPeso.toLocaleString('pt-BR', {minimumFractionDigits: 3})} kg`
 }
}