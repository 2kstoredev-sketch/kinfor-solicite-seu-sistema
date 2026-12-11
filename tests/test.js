const a=require('../app.js'),assert=require('assert');
assert.equal(a.SOLUCOES.length,12);assert(a.validarCNPJ('53.065.669/0001-28'));assert(!a.validarCNPJ('11111111111111'));assert(a.validarCNPJ(''));
let d={nome:'Ana',whatsapp:'(85) 99999-9999',empresa:'Loja Exemplo',tipo:'Varejo / loja',cidade:'Fortaleza',uf:'CE',cnpj:'',cep:'',faturamento:'Prefiro não informar',solucoes:['PDV / frente de caixa'],obs:'',consent:true};
assert.equal(a.validar(d),'');let m=a.montarMensagem(d);assert(m.includes('Loja Exemplo'));assert(!m.includes('Faturamento'));assert(a.validar({...d,solucoes:[]}));assert(a.validar({...d,consent:false}));console.log('8/8 testes verdes');
