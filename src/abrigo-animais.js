class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // --- Dados Internos (movidos para dentro do método) ---
    const animaisDisponiveis = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };
    const brinquedosValidos = new Set(['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE']);

    // --- Funções Auxiliares (movidas para dentro do método) ---
    const checaOrdemBrinquedos = (brinquedosPessoa, brinquedosAnimal) => {
      let indiceAnimal = 0;
      for (const brinquedoPessoa of brinquedosPessoa) {
        if (brinquedoPessoa === brinquedosAnimal[indiceAnimal]) {
          indiceAnimal++;
        }
        if (indiceAnimal === brinquedosAnimal.length) {
          return true;
        }
      }
      return false;
    };

    const validarEntradas = (animais, p1Brinquedos, p2Brinquedos) => {
      // Valida se todos os brinquedos existem
      const todosBrinquedos = [...p1Brinquedos, ...p2Brinquedos];
      for (const brinquedo of todosBrinquedos) {
          if (brinquedo && !brinquedosValidos.has(brinquedo)) { // Ignora strings vazias de arrays como ['']
              return 'Brinquedo inválido';
          }
      }
      // Valida brinquedos duplicados por pessoa
      if (new Set(p1Brinquedos).size !== p1Brinquedos.length || new Set(p2Brinquedos).size !== p2Brinquedos.length) {
          return 'Brinquedo inválido';
      }
      // Valida se os animais existem
      for (const nomeAnimal of animais) {
        if (!animaisDisponiveis[nomeAnimal]) {
          return 'Animal inválido';
        }
      }
      // Valida animais duplicados
      if (new Set(animais).size !== animais.length) {
        return 'Animal inválido';
      }
      return null;
    };

    // --- Lógica Principal ---
    const p1BrinquedosArr = brinquedosPessoa1 ? brinquedosPessoa1.split(',') : [];
    const p2BrinquedosArr = brinquedosPessoa2 ? brinquedosPessoa2.split(',') : [];
    const animaisConsiderados = ordemAnimais ? ordemAnimais.split(',') : [];

    const erroValidacao = validarEntradas(animaisConsiderados, p1BrinquedosArr, p2BrinquedosArr);
    if (erroValidacao) {
      return { erro: erroValidacao };
    }

    let adocoesPessoa1 = 0;
    let adocoesPessoa2 = 0;
    const adocoes = {};

    // Processa animais normais primeiro
    animaisConsiderados.forEach(nomeAnimal => {
      if (nomeAnimal === 'Loco') return;

      const animal = animaisDisponiveis[nomeAnimal];
      let aptoPessoa1 = (adocoesPessoa1 < 3) && checaOrdemBrinquedos(p1BrinquedosArr, animal.brinquedos);
      let aptoPessoa2 = (adocoesPessoa2 < 3) && checaOrdemBrinquedos(p2BrinquedosArr, animal.brinquedos);

      // Regra 3: Gatos não dividem brinquedos
      if (animal.tipo === 'gato') {
        const brinquedosAnimalSet = new Set(animal.brinquedos);
        const p1TemBrinquedo = p1BrinquedosArr.some(b => brinquedosAnimalSet.has(b));
        const p2TemBrinquedo = p2BrinquedosArr.some(b => brinquedosAnimalSet.has(b));
        if (p1TemBrinquedo && p2TemBrinquedo) {
          aptoPessoa1 = false;
          aptoPessoa2 = false;
        }
      }
      
      // Regra 4: Se ambos podem, ninguém leva
      if (aptoPessoa1 && aptoPessoa2) {
        adocoes[nomeAnimal] = 'abrigo';
      } else if (aptoPessoa1) {
        adocoes[nomeAnimal] = 'pessoa 1';
        adocoesPessoa1++;
      } else if (aptoPessoa2) {
        adocoes[nomeAnimal] = 'pessoa 2';
        adocoesPessoa2++;
      } else {
        adocoes[nomeAnimal] = 'abrigo';
      }
    });

    // Regra 6: Processa o Loco por último
    if (animaisConsiderados.includes('Loco')) {
      const brinquedosLocoSet = new Set(animaisDisponiveis['Loco'].brinquedos);
      const p1TemBrinquedosLoco = [...brinquedosLocoSet].every(b => p1BrinquedosArr.includes(b));
      const p2TemBrinquedosLoco = [...brinquedosLocoSet].every(b => p2BrinquedosArr.includes(b));

      // Verifica se a pessoa tem companhia e pode adotar Loco
      const aptoPessoa1 = (adocoesPessoa1 < 3) && p1TemBrinquedosLoco && adocoesPessoa1 > 0;
      const aptoPessoa2 = (adocoesPessoa2 < 3) && p2TemBrinquedosLoco && adocoesPessoa2 > 0;
      
      if (aptoPessoa1 && !aptoPessoa2) {
        adocoes['Loco'] = 'pessoa 1';
        adocoesPessoa1++;
      } else if (aptoPessoa2 && !aptoPessoa1) {
        adocoes['Loco'] = 'pessoa 2';
        adocoesPessoa2++;
      } else {
        // Se ambos podem ou nenhum pode, fica no abrigo
        adocoes['Loco'] = 'abrigo';
      }
    }

    // Formata e ordena a saída final
    const resultadoFinal = animaisConsiderados.map(nome => `${nome} - ${adocoes[nome]}`).sort();

    return { lista: resultadoFinal };
  }
}

export { AbrigoAnimais as AbrigoAnimais };

