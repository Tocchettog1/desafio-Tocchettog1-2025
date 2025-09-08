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
    const pessoa1 = this.#validarESepararValores(brinquedosPessoa1, this.#brinquedosValidos);
    const pessoa2 = this.#validarESepararValores(brinquedosPessoa2, this.#brinquedosValidos);
    const animais = this.#validarESepararValores(ordemAnimais, this.#animaisValidos);

    if (pessoa1.erro) return { erro: "Brinquedo inválido" };
    if (pessoa2.erro) return { erro: "Brinquedo inválido" };
    if (animais.erro) return { erro: "Animal inválido" };

    const pessoa1Brinquedos = pessoa1.valores;
    const pessoa2Brinquedos = pessoa2.valores;
    const animaisDisponiveis = animais.valores;

    let adocoesPessoa1 = 0;
    let adocoesPessoa2 = 0;
    const listaDeAdocoes = [];

    for (const nomeAnimal of animaisDisponiveis) {
      const animal = this.#animaisValidos[nomeAnimal.toLocaleLowerCase()];

      const aceitaPessoa1 = this.#checarAdocao(animal, pessoa1Brinquedos, adocoesPessoa1);
      const aceitaPessoa2 = this.#checarAdocao(animal, pessoa2Brinquedos, adocoesPessoa2);

      const resultado = this.#determinarAdotante(animal.nome, aceitaPessoa1, aceitaPessoa2);

      listaDeAdocoes.push(resultado.saida);

      if (resultado.adotante === 1) adocoesPessoa1 ++;
      if (resultado.adotante === 2) adocoesPessoa2 ++;
    };

    return {
      lista: listaDeAdocoes.sort()
    };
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

  #checarAdocao(animal, brinquedosPessoa, adocoesPessoa) {
    if (adocoesPessoa >= 3) {
      return false;
    }

    if (animal.nome === "Loco") {
      return animal.brinquedos.every((brinquedo) => brinquedosPessoa.includes(brinquedo)) && adocoesPessoa > 0
    }

    let indiceBrinquedo = 0;
    for (const brinquedo of brinquedosPessoa) {
      if (indiceBrinquedo < animal.brinquedos.length && brinquedo === animal.brinquedos[indiceBrinquedo])
        indiceBrinquedo ++;
    }

    return indiceBrinquedo === animal.brinquedos.length;
  }

  #determinarAdotante(nomeAnimal, aceitaPessoa1, aceitaPessoa2) {
    if (aceitaPessoa1 && aceitaPessoa2) return { saida: `${nomeAnimal} - abrigo`, adotante: null };

    else if (aceitaPessoa1) return { saida: `${nomeAnimal} - pessoa 1`, adotante: 1 };

    else if (aceitaPessoa2) return { saida: `${nomeAnimal} - pessoa 2`, adotante: 2 };

    else return { saida: `${nomeAnimal} - abrigo`, adotante: null };
  }
}

export { AbrigoAnimais as AbrigoAnimais };