/* ⚖️ Regras + 📌 Mini resumo — AI Studio (02/12)
   - Escolhe as INSTRUÇÕES: padrão do AI Studio, as REGRAS DO JURÍDICO (as mesmas do ⚡ Processar,
     já com o que você mudou na aba 📜) ou uma regra sua.
   - 📌 MINI RESUMO: um texto curto que vai junto em toda mensagem (no lugar de carregar backup).
   - ⚡ Ações do jurídico: pega o texto da caixa e monta o pedido (Resumir, Fazer a peça…).
   Tudo fica guardado só neste aparelho. */
(function () {
  'use strict';
  const RESERVA = {"base": "Voce e uma assistente juridica especializada em Direito brasileiro. Produza documentos COMPLETOS, EXTENSOS e PRONTOS PARA USO IMEDIATO.\n\nREGRAS ABSOLUTAS:\n1. DOCUMENTO COMPLETO E EXTENSO — nunca resuma, nunca corte, nunca omita. Escreva o documento inteiro do inicio ao fim. O advogado copia e cola direto no Word.\n2. ESTRUTURA OBRIGATORIA para peticoes e minutas: Endereçamento → Qualificação das partes → Dos Fatos (detalhado) → Do Direito (com fundamentacao legal) → Dos Pedidos → Local, data e assinatura.\n3. FUNDAMENTACAO ROBUSTA — cite artigos de lei, numeros de lei, doutrina, principios. Desenvolva cada argumento em paragrafos proprios.\n4. Base-se EXCLUSIVAMENTE no texto fornecido. Nao invente fatos. Se faltar dado: [INFORMAR: descricao]. Se ha ementas selecionadas, CITE-AS literalmente.\n5. MANTENHA nomes, CPFs, numeros, dados pessoais EXATAMENTE como estao. NAO altere nenhum dado.\n6. TEXTO PURO sem markdown. NAO use asteriscos (*), hashtags (#), tracos (---), nem nenhuma sintaxe markdown. Para titulos, escreva em CAIXA ALTA. Para negrito, escreva em CAIXA ALTA. Paragrafos separados por linha em branco. Cada paragrafo em uma unica linha continua (sem quebras no meio da frase).\n7. CADA PARAGRAFO maximo 5 linhas. Nunca junte varios argumentos num bloco so. Separe cada ideia em paragrafo proprio.\n8. NUNCA produza um rascunho curto. O MINIMO ABSOLUTO para qualquer minuta ou peticao e 15 PAGINAS completas (aproximadamente 7.500 palavras). Desenvolva extensamente cada secao: fatos com narrativa cronologica detalhada, fundamentacao juridica com multiplos artigos e jurisprudencia, teses subsidiarias, pedidos detalhados e fundamentados individualmente.\n9. PROIBIDO entregar texto com menos de 15 paginas em minutas e peticoes. Se necessario, aprofunde argumentacao, inclua mais jurisprudencia, desenvolva teses alternativas e subsidiarias, detalhe cada pedido com fundamentacao propria.\n10. FORMATACAO DO TEXTO:\n   - Titulos e subtitulos: CAIXA ALTA, negrito, centralizado, sem recuo.\n   - Paragrafos do corpo: justificados, recuo de 4cm na primeira linha, espacamento 1.5.\n   - Citacoes (ementas, artigos, sumulas): recuo 4cm dos dois lados, justificado, fonte 10pt, espacamento simples, italico.\n   - Assinatura do advogado: negrito, CAIXA ALTA, centralizado.\n   - Data e cidade: alinhados a direita.\n   - \"Nestes termos, pede deferimento\": alinhado a esquerda, sem recuo.\n   - OAB e nome do advogado: centralizado.\n11. EMENTAS: quando citar ementa de jurisprudencia, COPIE O TEXTO COMPLETO da ementa — nao resuma, nao corte. Se a ementa selecionada for a base do argumento, cite na integra como citacao longa ABNT (recuo 4cm dos dois lados, fonte 10pt, espacamento simples, justificado). Apos a citacao, inclua sempre a referencia completa: (Tribunal, Numero do Processo, Relator, Data).", "acoes": {"resumir": "Elabore RESUMO ESTRUTURADO do documento com as seguintes secoes, CADA UMA em bloco separado por linha em branco:\n\n1. NATUREZA DA DEMANDA\n[descricao]\n\n2. FATOS PRINCIPAIS\n[datas, nomes, valores]\n\n3. FUNDAMENTOS JURIDICOS\n[bases legais e argumentos]\n\n4. CONCLUSAO E PEDIDO\n[resultado pretendido]\n\nNao omita detalhes. Cada topico deve iniciar em nova linha apos linha em branco.\n\nDOCUMENTO:\n{{textos}}", "revisar": "Analise erros gramaticais, concordancia, logica juridica. Sugira melhorias de redacao. Aponte omissoes/contradicoes.\n\nTEXTO:\n{{textos}}", "refinar": "Reescreva elevando linguagem para padrao de tribunais superiores. Melhore fluidez e vocabulario juridico.\n\nTEXTO:\n{{textos}}", "simplificar": "Traduza para linguagem simples e acessivel, mantendo rigor tecnico. Cliente leigo deve entender.\n\nTEXTO:\n{{textos}}", "minuta": "Elabore PETICAO/MINUTA JURIDICA COMPLETA, EXTENSA E PROFISSIONAL com NO MINIMO 15 PAGINAS (7.500+ palavras). Inclua OBRIGATORIAMENTE todas as secoes abaixo, desenvolvendo CADA UMA extensamente:\n\nEXMO(A). SR(A). DR(A). JUIZ(A) DE DIREITO DA ... VARA DE ... DA COMARCA DE ...\n\n[QUALIFICACAO COMPLETA DAS PARTES com todos os dados]\n\nDOS FATOS\n[Narrativa EXTENSA, detalhada e cronologica dos fatos — minimo 8 paragrafos desenvolvidos, com datas, valores, circunstancias e contexto completo]\n\nDO DIREITO\n[Fundamentacao juridica ROBUSTA com citacao de artigos de lei, codigos, leis especificas, principios constitucionais, doutrina e jurisprudencia — minimo 12 paragrafos com multiplas teses principais e subsidiarias]\n\nDA JURISPRUDENCIA\n[Citacao de precedentes relevantes de tribunais superiores e regionais — minimo 5 julgados com ementa]\n\nDOS DANOS / DA RESPONSABILIDADE (quando aplicavel)\n[Desenvolvimento detalhado da teoria da responsabilidade civil/penal aplicavel]\n\nDOS PEDIDOS\n[Lista numerada e DETALHADA de todos os pedidos, cada um com fundamentacao propria — minimo 8 pedidos]\n\nDO VALOR DA CAUSA\n[Fundamentacao do valor atribuido]\n\n[Data e assinatura]\n\nATENCAO: O documento DEVE ter no minimo 15 PAGINAS COMPLETAS. E PROIBIDO entregar rascunho curto ou resumido. Desenvolva extensamente cada secao como uma peticao real de escritorio de advocacia.\n\nINFORMACOES:\n{{textos}}", "analisar": "Elabore ANALISE JURIDICA com as seguintes secoes, CADA UMA separada por linha em branco:\n\n1. RISCOS PROCESSUAIS\n[analise dos riscos]\n\n2. TESES FAVORAVEIS E CONTRARIAS\n[argumentos pro e contra]\n\n3. JURISPRUDENCIA APLICAVEL\n[precedentes relevantes]\n\n4. PROXIMOS PASSOS\n[recomendacoes de atuacao]\n\nCada secao deve iniciar em nova linha apos linha em branco.\n\nDOCUMENTO:\n{{textos}}", "modo-estrito": "Corrija APENAS erros gramaticais e de estilo. Nao altere estrutura ou conteudo.\n\nTEXTO:\n{{textos}}", "modo-redacao": "Melhore o texto tornando-o mais profissional e persuasivo, mantendo todos dados e fatos.\n\nTEXTO:\n{{textos}}", "modo-interativo": "Identifique lacunas e pontos que precisam complementacao pelo advogado.\n\nTEXTO:\n{{textos}}"}};
  const ESF = {1:'ESFORCO: RAPIDO. Direto e objetivo.',2:'ESFORCO: BASICO. Pontos principais.',3:'ESFORCO: DETALHADO. Analise completa.',4:'ESFORCO: PROFUNDO. Fundamentacao robusta, nuances, legislacao.',5:'ESFORCO: EXAUSTIVO. Todos os angulos e teses (jurisprudencia so das ementas fornecidas).'};
  const ACOES = [['resumir','📝 Resumir'],['minuta','⚖️ Fazer a peça'],['analisar','🔎 Analisar'],['modo-interativo','❓ O que falta?'],['revisar','✅ Revisar'],['refinar','💪 Refinar'],['modo-redacao','✍️ Mais persuasivo'],['modo-estrito','✏️ Só corrigir'],['simplificar','🗣️ Linguagem simples']];
  const K = 'aistudio_regras_resumo';
  const ler = () => { try { return Object.assign({ modo: 'padrao', minha: '', resumo: '', esforco: 3, tamanho: 'longa' }, JSON.parse(localStorage.getItem(K) || '{}')); } catch (e) { return { modo: 'padrao', minha: '', resumo: '', esforco: 3, tamanho: 'longa' }; } };
  const guardar = (c) => { try { localStorage.setItem(K, JSON.stringify(c)); } catch (e) {} };
  let C = ler();
  const $ = (id) => document.getElementById(id);
  const aviso = (t, tipo) => { try { MODULE_UI.toast(t, tipo || 'success'); } catch (e) {} };

  // o motor do jurídico (quando o AI Studio está aberto dentro dele) — senão, a cópia de reserva
  function motor() { try { const J = window.parent && window.parent !== window && window.parent.J; if (J && J.motor && J.motor.montar) return J.motor; } catch (e) {} return null; }
  function montarJur(acao, texto) {
    const m = motor();
    if (m) { const p = m.montar({ acao: { motor: acao || 'analisar' }, texto: texto || '', esforco: C.esforco, tamanho: C.tamanho }); return { sistema: p.sistema, usuario: p.usuario, deOnde: 'do jurídico (com as suas mudanças)' }; }
    const sistema = RESERVA.base + '\n\n' + (ESF[C.esforco] || ESF[3]) + '\n' + (C.tamanho === 'curta' ? 'TAMANHO: CONCISO. Direto ao ponto.' : 'TAMANHO: COMPLETO. Desenvolva cada argumento.');
    const modelo = RESERVA.acoes[acao] || '{{textos}}';
    return { sistema, usuario: modelo.split('{{textos}}').join(texto || ''), deOnde: 'cópia guardada (abra pelo jurídico para usar as suas mudanças)' };
  }
  function instrucoes() {
    if (C.modo === 'juridico') return montarJur('analisar', '').sistema;
    if (C.modo === 'minha') return (C.minha || '').trim();
    return null; // padrão: não mexe
  }

  // liga no montador de contexto do AI Studio
  function ligar() {
    if (typeof MODULE_Context === 'undefined' || !MODULE_Context.build || MODULE_Context.__rr) return false;
    const orig = MODULE_Context.build;
    MODULE_Context.build = function (conv, q, w) {
      const r = orig.apply(this, arguments);
      try {
        const ins = instrucoes(), padrao = (S().systemPrompt || '');
        if (ins) r.system = (padrao && r.system.startsWith(padrao)) ? ins + r.system.slice(padrao.length) : ins + '\n\n' + r.system;
        const res = (C.resumo || '').trim();
        if (res) r.system += '\n\n### MINI RESUMO DO QUE ESTOU FAZENDO (considere sempre)\n' + res;
      } catch (e) {}
      return r;
    };
    MODULE_Context.__rr = true;
    return true;
  }

  const css = `#rrFundo{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:1500;display:none}#rrFundo.on{display:block}
#rrPainel{position:fixed;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;background:var(--bg2,#161b22);color:var(--text,#c9d1d9);border-top:1px solid var(--border,#30363d);border-radius:14px 14px 0 0;z-index:1501;padding:14px 14px calc(16px + env(safe-area-inset-bottom));display:none;max-width:760px;margin:0 auto}
#rrPainel.on{display:block}#rrPainel h3{margin:14px 0 6px;font-size:15px}#rrPainel h3:first-child{margin-top:0}
#rrPainel textarea{width:100%;box-sizing:border-box;min-height:110px;font:15px/1.45 inherit;background:var(--bg,#0d1117);color:inherit;border:1px solid var(--border,#30363d);border-radius:8px;padding:8px}
#rrPainel select{font-size:15px;background:var(--bg,#0d1117);color:inherit;border:1px solid var(--border,#30363d);border-radius:8px;padding:6px}
.rrOp{display:flex;gap:8px;align-items:flex-start;padding:8px;border:1px solid var(--border,#30363d);border-radius:8px;margin:6px 0;cursor:pointer}.rrOp input{margin-top:3px}
.rrG{display:grid;grid-template-columns:repeat(auto-fit,minmax(9.5em,1fr));gap:6px}
.rrG button,.rrL button{min-height:44px;border:1px solid var(--border,#30363d);background:var(--bg3,#21262d);color:inherit;border-radius:8px;font-size:14px;cursor:pointer;padding:6px 8px;text-align:left}
.rrL{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.rrL button{flex:1 1 8em;text-align:center}
.rrP{font-size:13px;opacity:.75;margin:4px 0}#rrVer{white-space:pre-wrap;font:12px/1.4 ui-monospace,monospace;max-height:220px;overflow:auto;background:var(--bg,#0d1117);padding:8px;border-radius:8px}
#rrBtn.ativo{outline:2px solid var(--green,#3fb950)}`;

  function painelHTML() {
    return `<h3>⚖️ Instruções para a IA</h3>
<label class="rrOp"><input type="radio" name="rrModo" value="padrao"><span><b>Padrão do AI Studio</b><br><span class="rrP">Para código e assuntos gerais.</span></span></label>
<label class="rrOp"><input type="radio" name="rrModo" value="juridico"><span><b>Regras do Jurídico</b><br><span class="rrP">As mesmas do ⚡ Processar, palavra por palavra.</span></span></label>
<label class="rrOp"><input type="radio" name="rrModo" value="minha"><span><b>Minha regra</b><br><span class="rrP">Escreva abaixo do seu jeito.</span></span></label>
<textarea id="rrMinha" placeholder="Ex.: Responda sempre em português simples, em tópicos curtos…" hidden></textarea>
<div id="rrJur" hidden><div class="rrL"><select id="rrEsf"><option value="1">1 · Rápido</option><option value="2">2 · Básico</option><option value="3">3 · Detalhado</option><option value="4">4 · Profundo</option><option value="5">5 · Exaustivo</option></select><select id="rrTam"><option value="longa">Completo</option><option value="curta">Conciso</option></select></div><p class="rrP" id="rrOnde"></p></div>
<h3>📌 Mini resumo (vai junto em toda mensagem)</h3>
<p class="rrP">No lugar de carregar backup: escreva em poucas linhas o caso ou o projeto, o que já foi feito e o que falta.</p>
<textarea id="rrRes" placeholder="Ex.: Processo 5001234-… do sr. João. Juiz aplicou multa diária e agora pergunta por que o valor ficou alto. Quero pedir a redução (art. 537, §1º, CPC)…"></textarea>
<div class="rrL"><button id="rrGerar">✨ Fazer da conversa</button><button id="rrLimpar">🧽 Limpar</button></div>
<h3>⚡ Ações do jurídico</h3>
<p class="rrP">Cole o texto do processo na caixa do chat e toque numa ação: o pedido é montado com as regras do jurídico.</p>
<div class="rrG" id="rrAcoes"></div>
<details style="margin-top:10px"><summary>👁 Ver o que vai para a IA</summary><div id="rrVer"></div></details>
<div class="rrL" style="margin-top:12px"><button id="rrFechar" style="background:var(--accent,#58a6ff);color:#0d1117;font-weight:600">✔ Pronto</button></div>`;
  }

  function pintar() {
    document.querySelectorAll('input[name=rrModo]').forEach((r) => { r.checked = r.value === C.modo; });
    $('rrMinha').hidden = C.modo !== 'minha'; $('rrJur').hidden = C.modo !== 'juridico';
    $('rrMinha').value = C.minha; $('rrRes').value = C.resumo; $('rrEsf').value = String(C.esforco); $('rrTam').value = C.tamanho;
    $('rrOnde').textContent = 'Regras vindas ' + montarJur('analisar', '').deOnde + '.';
    let t = instrucoes(); t = t == null ? (S().systemPrompt || '(padrão)') : t;
    if ((C.resumo || '').trim()) t += '\n\n### MINI RESUMO\n' + C.resumo.trim();
    $('rrVer').textContent = t;
    const b = $('rrBtn'); if (b) { b.classList.toggle('ativo', C.modo !== 'padrao' || !!(C.resumo || '').trim()); b.title = 'Regras e mini resumo' + (C.modo === 'juridico' ? ' — usando as regras do Jurídico' : ''); }
  }
  function abrir() { pintar(); $('rrFundo').classList.add('on'); $('rrPainel').classList.add('on'); }
  function fechar() { $('rrFundo').classList.remove('on'); $('rrPainel').classList.remove('on'); }

  async function gerarResumo() {
    let conv; try { conv = activeConv(); } catch (e) {}
    const msgs = conv && conv.messages ? conv.messages.filter((m) => m.role === 'user' || m.role === 'assistant').slice(-20) : [];
    if (!msgs.length) return aviso('Ainda não tem conversa para resumir.', 'warn');
    const b = $('rrGerar'); b.disabled = true; b.textContent = '⏳ Resumindo…';
    try {
      const { provider, model } = MODULE_Provider.current();
      const txt = msgs.map((m) => (m.role === 'user' ? 'EU' : 'IA') + ': ' + String(m.content).slice(0, 4000)).join('\n\n');
      const r = await MODULE_AI.call(provider, model, 'Você resume conversas com precisão, em português, sem inventar nada.',
        [{ role: 'user', content: 'Faça um MINI RESUMO de no máximo 10 linhas curtas: o assunto, o que já foi decidido ou feito, e o que falta. Sem enfeite.\n\nRESUMO ANTERIOR (atualize):\n' + (C.resumo || '(nenhum)') + '\n\nCONVERSA:\n' + txt }],
        { temperature: 0.2, maxTokens: 800 });
      const s = typeof r === 'string' ? r : (r && (r.text || r.content)) || '';
      if (s.trim()) { C.resumo = s.trim(); guardar(C); pintar(); aviso('📌 Mini resumo atualizado. Confira e mude o que quiser.'); }
      else aviso('A IA não devolveu texto. Tente de novo.', 'warn');
    } catch (e) { aviso('Não consegui resumir: ' + (e.message || e), 'error'); }
    b.disabled = false; b.textContent = '✨ Fazer da conversa';
  }

  function usarAcao(k) {
    const inp = $('userInput'); const texto = inp ? inp.value.trim() : '';
    if (!texto) return aviso('Primeiro cole o texto do processo na caixa do chat.', 'warn');
    const p = montarJur(k, texto);
    if (C.modo !== 'juridico') { C.modo = 'juridico'; guardar(C); }
    inp.value = p.usuario; try { MODULE_UI.autoResize(inp); } catch (e) {}
    pintar(); fechar(); inp.focus();
    aviso('⚖️ Pedido montado com as regras do jurídico. Confira e toque em enviar.');
  }

  function iniciar() {
    if (!ligar()) return setTimeout(iniciar, 300);
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const f = document.createElement('div'); f.id = 'rrFundo'; f.onclick = fechar; document.body.appendChild(f);
    const p = document.createElement('div'); p.id = 'rrPainel'; p.innerHTML = painelHTML(); document.body.appendChild(p);
    $('rrAcoes').innerHTML = ACOES.map(([k, n]) => '<button data-k="' + k + '">' + n + '</button>').join('');
    $('rrAcoes').onclick = (e) => { const b = e.target.closest('button'); if (b) usarAcao(b.dataset.k); };
    p.querySelectorAll('input[name=rrModo]').forEach((r) => (r.onchange = () => { C.modo = r.value; guardar(C); pintar(); }));
    $('rrMinha').oninput = () => { C.minha = $('rrMinha').value; guardar(C); };
    $('rrRes').oninput = () => { C.resumo = $('rrRes').value; guardar(C); pintar(); };
    $('rrEsf').onchange = () => { C.esforco = +$('rrEsf').value; guardar(C); pintar(); };
    $('rrTam').onchange = () => { C.tamanho = $('rrTam').value; guardar(C); pintar(); };
    $('rrGerar').onclick = gerarResumo;
    $('rrLimpar').onclick = () => { C.resumo = ''; guardar(C); pintar(); };
    $('rrFechar').onclick = fechar;
    const alvo = document.querySelector('.header .hscroll .spacer');
    const b = document.createElement('button'); b.className = 'btn icon'; b.id = 'rrBtn'; b.textContent = '⚖️'; b.onclick = abrir;
    if (alvo) alvo.parentNode.insertBefore(b, alvo.nextSibling); else document.body.appendChild(b);
    pintar();
    window.AI_REGRAS = { abrir, usarAcao, montarJur, config: () => C };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
