import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

    expect(resultado.lista[0]).toBe('Bola - abrigo');
    expect(resultado.lista[1]).toBe('Fofo - abrigo');
    expect(resultado.lista[2]).toBe('Mimi - abrigo');
    expect(resultado.lista[3]).toBe('Rex - abrigo');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  // 🔹 Novo teste – brinquedo inválido
  test('Deve rejeitar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'LASER,SKATE,SKATE', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  // 🔹 Novo teste – regra dos gatos: ambos atendem, fica no abrigo
  test('Gato não pode ser adotado por ambos (fica no abrigo)', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER', 'BOLA,LASER', 'Mimi');
    expect(resultado.lista[0]).toBe('Mimi - abrigo');
  });

  // 🔹 Novo teste – limite de 3 adoções por pessoa
  test('Pessoa não pode adotar mais de 3 animais', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,CAIXA,NOVELO,LASER,SKATE',
      'RATO,BOLA,CAIXA,NOVELO,LASER,SKATE',
      'Rex,Bola,Bebe,Mimi,Fofo,Zero');
    // deve adotar apenas 3 no máximo
    const adotadosPessoa1 = resultado.lista.filter(l => l.includes('pessoa 1')).length;
    expect(adotadosPessoa1).toBeLessThanOrEqual(3);
  });

  // 🔹 Novo teste – Loco ignora ordem mas precisa de companhia
  test('Loco só pode ser adotado se houver outro animal já adotado pela pessoa', () => {
    // Nenhuma companhia antes de Loco → abrigo
    let resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO', 'SKATE,RATO', 'Loco');
    expect(resultado.lista[0]).toBe('Loco - abrigo');

    // Com companhia antes de Loco → pode adotar
    resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,SKATE', 'SKATE,RATO', 'Rex,Loco');
    // Rex vem primeiro → pessoa 1 adota Rex, então Loco pode ir
    expect(resultado.lista).toContain('Loco - pessoa 1');
  });

});
