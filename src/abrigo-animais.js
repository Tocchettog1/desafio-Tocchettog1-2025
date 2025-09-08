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

  #validarESepararValores(string) {
    const arrayDeValores = string.split(',');
  }
}

export { AbrigoAnimais as AbrigoAnimais };
