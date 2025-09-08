class AbrigoAnimais {

  #animaisValidos = {
    rex :{ nome: "Rex", raca: "cão", brinquedos: ["RATO", "BOLA"] },
    mimi: { nome: "Mimi", raca: "gato", brinquedos: ["BOLA", "LASER"] },
    fofo: { nome: "Fofo", raca: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
    zero: { nome: "Zero", raca: "gato", brinquedos: ["RATO", "BOLA"] },
    bola: { nome: "Bola", raca: "cão", brinquedos: ["CAIXA", "NOVELO"] },
    bebe: { nome: "Bebe", raca: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
    loco: { nome: "Loco", raca: "jabuti", brinquedos: ["SKATE", "RATO"] },
  };

  #brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
  }

  #validarESepararValores(valores, colecaoValida) {
    const arrayDeValores = valores.split(',').map(v => v.trim());
    const arrayDeValoresUnicos = new Set(arrayDeValores);

    if (!valores || typeof valores !== 'string')
      return { erro: true, message: "Erro de string" };

    if (arrayDeValores.length !== arrayDeValoresUnicos.size)
      return { erro: true, message: "Erro de valores duplicados" };

    for (const valor of arrayDeValores) {
      const chave = colecaoValida instanceof Array ? valor : valor.toLowerCase();

      const ehValido = colecaoValida instanceof Array ? colecaoValida.includes(chave) : colecaoValida[chave];

      if (!ehValido)
        return { erro: true, message: "Erro de valor inválido" };
    }

    return { valores: arrayDeValores };
  }
  }
}

export { AbrigoAnimais as AbrigoAnimais };
