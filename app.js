'use strict';
{
const $=i=>document.getElementById(i),NOME={p:'Português',m:'Matemática',b:'Bancários',t:'TI: Caixa e BB'};
// A ordem dos grupos e dos itens é a chave do que já foi marcado: acrescente sempre no fim.
const C={
p:[['Interpretação de textos','Compreensão do texto','Inferência e conclusão'],['Tipos e gêneros textuais','Tipos textuais','Gêneros textuais'],['Ortografia','Ortografia oficial','Acentuação gráfica'],['Coesão textual','Referenciação, substituição e repetição','Conectivos e sequência do texto'],['Verbos','Tempos verbais','Modos verbais'],['Classes de palavras','Substantivo, adjetivo, artigo e numeral','Pronome','Verbo e advérbio','Preposição, conjunção e interjeição'],['Período composto','Coordenação','Subordinação'],['Pontuação','Vírgula','Demais sinais de pontuação'],['Concordância','Concordância verbal','Concordância nominal'],['Regência','Regência verbal','Regência nominal'],['Crase','Emprego da crase'],['Pronomes átonos','Próclise, ênclise e mesóclise'],['Significação','Sinônimos, antônimos e parônimos','Substituição de palavras e trechos'],['Reescrita','Reorganização de orações e períodos','Níveis de formalidade']],
m:[['Números reais','Operações básicas','Potenciação e radiciação','Expressões numéricas'],['Múltiplos e divisores','MMC','MDC'],['Proporcionalidade','Razão e proporção','Divisão em partes proporcionais'],['Regra de três','Regra de três simples','Regra de três composta'],['Porcentagem','Porcentagem','Aumentos e descontos sucessivos'],['Médias','Média aritmética','Média ponderada','Média geométrica'],['Funções de 1º e 2º grau','Função, equação e inequação do 1º grau','Função, equação e inequação do 2º grau'],['Exponenciais e logaritmos','Função e equação exponencial','Função e equação logarítmica'],['Sistemas lineares','Sistemas lineares'],['Análise combinatória','Princípios de contagem','Arranjos, permutações e combinações','Binômio de Newton'],['Probabilidade','Cálculo de probabilidades'],['Juros','Juros simples','Juros compostos'],['Taxas','Nominal, efetiva, equivalente e proporcional','Taxa real e aparente','Taxas de retorno'],['Descontos e financiamentos','Descontos','Sistemas de amortização','Custo real efetivo']],
b:[['Sistema Financeiro Nacional','Instituições: tipos, finalidades e atuação','Instituições financeiras oficiais federais'],['Banco Central e CMN','Conselho Monetário Nacional','Banco Central do Brasil'],['Serviços bancários','Conta corrente, cheques e CCF','Depósitos à vista e a prazo (CDB e RDB)','Fundos de investimento','Poupança e títulos de capitalização','Previdência privada e seguros','Convênios, cobrança e compensação','Sistema de Pagamentos Brasileiro (SPB)'],['Crédito: fundamentos e riscos','Cadastro de pessoa física e jurídica','Conceito, elementos e requisitos do crédito','Riscos da atividade bancária','Variáveis do risco de crédito'],['Operações de crédito geral','Empréstimos, descontos, financiamentos e adiantamentos','Crédito pessoal e CDC','Desconto de títulos','Conta garantida e capital de giro','Cartão de crédito','Microcrédito urbano'],['Crédito especializado','Crédito rural','Pronaf','Crédito industrial, agroindustrial, comércio e serviços'],['Recursos para financiamentos','FNE','BNDES e FINAME','FAT'],['Microfinanças','Base legal, finalidade e atuação'],['Garantias','Fiança e aval','Hipoteca e penhor','Alienação fiduciária'],['Aspectos jurídicos','Sujeito, objeto, fato e ato jurídico','Contratos','Cédulas e notas de crédito','Nota promissória, duplicata e cheque'],['Banco do Nordeste','Legislação básica','Programas e atuação no Nordeste'],['Ética e sustentabilidade','Ética empresarial e profissional','Código de Conduta Ética do BNB','Política de Responsabilidade Socioambiental','Estratégia ASG'],['Mercado financeiro digital','Internet, mobile e open banking','Fintechs, startups e big techs','Shadow banking','Funções da moeda, blockchain e criptomoedas','Marketplace e correspondentes bancários','Arranjos de pagamento e Pix','Transformação digital'],['Legislação','LGPD','Lei anticorrupção','Segurança cibernética']]};
// Só na Caixa (Técnico Bancário Novo - TI, 2024) e no BB (Agente de Tecnologia, 2022). 2: nos dois, C: Caixa, B: BB.
C.t=[['Bancos de dados','Modelagem entidade-relacionamento|2','Modelo relacional e normalização|2','SQL|2','Conceitos de SGBD|2','Data warehouse e modelagem multidimensional|2','NoSQL e MongoDB|B','PostgreSQL|B'],['Estruturas de dados e algoritmos','Busca sequencial e binária|2','Métodos de ordenação|2','Listas, pilhas e filas|2','Árvores binárias|2'],['Linguagens de programação','Java|2','Python e bibliotecas de dados|2','TypeScript|2','Kotlin e Swift|2','JavaScript e Angular|C','C# e .NET|C','Flutter|C','Scala, R, Objective-C e Cobol|C','React Native|B','Ansible|B'],['Dados e inteligência artificial','Big data|2','Aprendizado de máquina|B','Processamento de linguagem natural|B'],['Probabilidade e estatística','Variáveis, gráficos e amostra|2','Média, moda e mediana|2','Variância e desvio padrão|2','Probabilidade condicional|2','Distribuição binomial|2','Quartis e percentis|C','Teorema de Bayes|B','Distribuição normal e inferência|B','Correlação e covariância|B'],['Inglês','Vocabulário para leitura de textos|2','Gramática básica|2'],['Leis e conduta','Prevenção à lavagem de dinheiro|2','Sigilo bancário|2','Assédio moral e sexual|C','Princípios da Administração Pública|C','Governança corporativa|C','Autorregulação bancária|B'],['Matemática complementar','Progressões aritméticas e geométricas|2','Séries uniformes e equivalência de capitais|C','Lógica proposicional e conjuntos|B','Matrizes e determinantes|B'],['Engenharia de software','Requisitos, UML e orientação a objetos|C','Padrões de projeto|C','Testes de software|C','Gerência de configuração|C','CMMI e MPS-BR|C'],['Web e arquitetura de software','Microsserviços e SOA|C','HTTP, REST, SOAP e XML|C','Java EE|C','MVC, camadas, nuvem e serverless|C','Pontos de função|C','Portais corporativos e acessibilidade|C'],['Métodos ágeis','Scrum, Kanban e XP|C','Lean, SAFe e Nexus|C','Entrega contínua e DevSecOps|C'],['Infraestrutura','Arquitetura de computadores|C','Processos, memória e arquivos|C','Windows, Linux e z/OS|C'],['Governança de TI','ITIL v4|C','COBIT 2019|C'],['Comportamentos digitais','Design thinking e experiência do consumidor|C','Pensamento computacional e ciência de dados|C','OKR, liderança e produtividade|C'],['Economia e mercado','Política monetária e Selic|B','Mercados monetário, de crédito, de capitais e cambial|B','Dívida pública e títulos do Tesouro|B','Câmbio|B'],['Redação','Texto dissertativo-argumentativo|2']];
const ONDE={},G=Object.entries(C).flatMap(([m,l])=>l.map(([n,...x],i)=>({id:m+(i+1),m,n,it:x.map((s,j)=>{const[t,o]=s.split('|');if(o)ONDE[m+(i+1)+'-'+j]=o;return t})}))),KEY='estudos-bnb';
// Dados: cada marcação guarda o valor e a hora da mudança. Ao juntar dois aparelhos, vale a mais recente.
let D={},tab='p',only=false,fil='';
const ler=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{return{}}};
const gravar=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{msg('Este navegador não deixou salvar.')}};
const juntar=(a,b)=>{const r={...a};for(const k in b){const x=b[k];if(x&&typeof x.at==='number'&&(!r[k]||x.at>r[k].at))r[k]={v:x.v,at:x.at}}return r};
const marcar=(k,v)=>{D=juntar(ler(),D);D[k]={v,at:Math.max(Date.now(),(D[k]?.at||0)+1)};gravar();agendar()};
const pref=()=>{try{localStorage.setItem(KEY+'-ui',JSON.stringify({tab,only,fil}))}catch{}};
try{const u=JSON.parse(localStorage.getItem(KEY+'-ui')||'{}');if(C[u.tab])tab=u.tab;only=!!u.only;fil=u.fil??(u.top?'fgv':'')}catch{}
// Mais cobrados pela FGV: provas do BNB 2014 e do Banestes 2023 e levantamento do TEC Concursos (nível médio).
const TOP=new Set(('p1-0 p1-1 p4-0 p4-1 p6-0 p6-1 p6-2 p6-3 p13-0 p13-1 p14-0 '+
'm3-0 m4-0 m5-0 m5-1 m10-0 m10-1 m11-0 m12-1 m13-0 m13-1 m14-0 m14-1 '+
'b1-0 b2-0 b2-1 b3-6 b4-3 b9-0 b9-1 b9-2 b10-0 b10-1 b10-3 b13-0 b13-1 b13-5').split(' '));
const ESTRELA='<svg class="st" viewBox="0 0 24 24" role="img" aria-label="Mais cobrado"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"/></svg>';
// Caem nos três: BNB 2024, Caixa TI 2024 e BB Agente de Tecnologia 2022.
const TRES=new Set('p1-0 p1-1 p3-0 p7-0 p7-1 p8-0 p8-1 p9-0 p9-1 p10-0 p10-1 p11-0 p12-0 m6-0 m6-1 m11-0 b12-0 b12-2 b14-0 b14-1 b14-2'.split(' '));
const DOIS=new Set(Object.keys(ONDE).filter(k=>ONDE[k]==='2'));
const comum=()=>tab==='t'?DOIS:TRES,ativo=()=>fil==='com'?comum():fil==='fgv'&&tab!=='t'?TOP:null;
const selo=k=>TRES.has(k)?'<em class="tg on" title="Cai nos 3 concursos">3 em 3</em>':ONDE[k]?`<em class="tg ${ONDE[k]==='2'?'on':''}">${{2:'Caixa e BB',C:'Caixa',B:'BB'}[ONDE[k]]}</em>`:'';
const F=g=>Object.fromEntries(g.it.map((_,i)=>[i,D[g.id+'-'+i]?.v]).filter(x=>x[1]));
const cnt=l=>l.reduce((s,g)=>{const f=F(g);s[0]+=g.it.filter((_,i)=>f[i]).length;s[1]+=g.it.length;return s},[0,0]);
const pc=([a,b])=>a&&a<b?Math.min(99,Math.max(1,Math.round(a/b*100))):a?100:0;
let mt;const msg=t=>{const e=$('msg');e.textContent=t;e.hidden=false;clearTimeout(mt);mt=setTimeout(()=>e.hidden=true,6000)};

function cobrados(){const mc=[...TOP].filter(k=>k[0]===tab),top=fil==='fgv',cm=[...comum()].filter(k=>k[0]===tab),t=tab==='t';$('mc').hidden=t;$('cm').innerHTML=`<em class="tg on">${t?'2':'3 em 3'}</em><span>${fil==='com'?'Mostrando só os comuns':t?'Caem na Caixa e no BB':'Caem nos 3 concursos'}</span><b>${cm.filter(k=>D[k]?.v).length} de ${cm.length}</b>`;$('cm').setAttribute('aria-pressed',fil==='com');$('mc').innerHTML=ESTRELA.replace('role="img" aria-label="Mais cobrado"','aria-hidden="true"')+`<span>${top?'Mostrando só os mais cobrados':'Mais cobrados pela FGV'}</span><b>${mc.filter(k=>D[k]?.v).length} de ${mc.length}</b>`;$('mc').setAttribute('aria-pressed',top)}
function stats(){cobrados();const t=cnt(G.filter(g=>g.m!=='t'));$('pct').textContent=pc(t)+'%';$('arc').style.strokeDashoffset=t[0]?100-pc(t):101;$('arc').style.opacity=t[0]?1:0;$('sum').textContent=t[0]?`${t[0]} de ${t[1]} conteúdos do BNB estudados`:`${t[1]} conteúdos do BNB. Marque o primeiro que estudar.`;
 for(const m in C){const c=cnt(G.filter(g=>g.m===m)),b=$('t-'+m);b.lastElementChild.style.setProperty('--w',pc(c)+'%');b.children[0].textContent=`${c[0]} de ${c[1]}`}
 const n=new Date(),h=(n.getDay()+6)%7,D=[...Array(7)].map((_,i)=>new Date(n.getFullYear(),n.getMonth(),n.getDate()-h+i)),T=G.flatMap(g=>Object.values(F(g)));
 $('wk').innerHTML=D.map((d,i)=>{const e=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1),q=T.filter(x=>x>=+d&&x<+e).length;return`<div class="${q?'y ':''}${i===h?'now':''}"><b>${q||''}</b>${['dom','seg','ter','qua','qui','sex','sáb'][d.getDay()]}</div>`}).join('');
 document.querySelectorAll('[data-c]').forEach(e=>{const c=cnt([G.find(g=>g.id===e.dataset.c)]);e.textContent=`${c[0]} de ${c[1]}`})}
const DS=['segunda','terça','quarta','quinta','sexta','sábado','domingo'];
const AB={p:'Port',m:'Mat',b:'Banc',t:'TI'},SEQ=['','p','m','b','t'],vg=()=>{const v={};for(let i=0;i<7;i++)for(const l of[0,1]){const x=D['g'+i+'-'+l]?.v;if(x)v[i+'-'+l]=x}return v};
$('gr').innerHTML=[0,1].flatMap(l=>DS.map((_,i)=>`<button id="g-${i}-${l}" data-k="${i}-${l}"></button>`)).join('');
const plan=()=>document.querySelectorAll('[data-k]').forEach(b=>{const[i,l]=b.dataset.k.split('-'),m=vg()[b.dataset.k];b.textContent=AB[m]||'';b.className=AB[m]?'on':'';b.setAttribute('aria-label',`${DS[i]}, ${+l+1}ª disciplina: ${NOME[m]||'vazio'}`)});
// Cada toque passa para a próxima disciplina, pulando a que já está no outro espaço do dia, e volta ao vazio.
$('gr').onclick=e=>{const k=e.target.dataset.k;if(!k)return;const[i,l]=k.split('-'),v=vg(),o=v[i+'-'+(1-l)];let n=v[k]||'';do n=SEQ[(SEQ.indexOf(n)+1)%SEQ.length];while(n&&n===o);marcar('g'+k,n);plan()};
const R=document.documentElement,mq=matchMedia('(prefers-color-scheme:dark)'),dark=()=>(R.dataset.t||R.dataset.theme||(mq.matches?'dark':'light'))==='dark';
const tema=()=>{document.querySelector('[name=theme-color]').content=dark()?'#1d1e1f':'#f2f1ee';$('tema').innerHTML=dark()?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg>Modo dia':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>Modo noite'};
try{const t=localStorage.getItem(KEY+'-tema');if(t)R.dataset.t=t}catch{}
$('tema').onclick=()=>{R.dataset.t=dark()?'light':'dark';try{localStorage.setItem(KEY+'-tema',R.dataset.t)}catch{}tema()};
const mo=new MutationObserver(tema);mo.observe(R,{attributeFilter:['data-theme']});mq.addEventListener('change',tema);tema();
function list(){document.querySelectorAll('[role=tab]').forEach(b=>b.setAttribute('aria-selected',b.id==='t-'+tab));
 const at=ativo(),K=(g,i)=>g.id+'-'+i;$('fonte').textContent=tab==='t'?'Conteúdos dos editais da Caixa (2024) e do BB (2022), fora do edital do BNB. Não entram na porcentagem do BNB.':'Conteúdos do edital do BNB de 2024. Atualize quando o novo edital sair.';
 $('list').innerHTML=G.filter(g=>g.m===tab).map(g=>{const f=F(g),r=g.it.map((t,i)=>only&&f[i]||at&&!at.has(K(g,i))?'':`<label class="it"><input type="checkbox" id="${g.id}-${i}" data-g="${g.id}" data-i="${i}" ${f[i]?'checked':''}><span>${t}</span>${selo(K(g,i))}${TOP.has(K(g,i))?ESTRELA:''}</label>`).join('');return r&&`<section><div class="gh"><h2>${g.n}</h2><span class="mut" data-c="${g.id}"></span></div><div class="card">${r}</div></section>`}).join('')||`<div class="done"><h2>${at?'Tudo estudado neste filtro':NOME[tab]+': concluído'}</h2><p class="mut">${at?'Toque no filtro de novo para ver a lista completa.':'Você estudou todos os conteúdos.'}</p></div>`;stats();plan()}
const sync=()=>{document.querySelectorAll('[data-g]').forEach(c=>c.checked=!!F(G.find(g=>g.id===c.dataset.g))[c.dataset.i]);stats();plan()};

$('tabs').innerHTML=Object.entries(NOME).map(([m,n])=>`<button role="tab" id="t-${m}">${n}<span></span><i></i></button>`).join('');
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){tab=b.id.slice(2);pref();list()}};
for(const[b,v]of[['mc','fgv'],['cm','com']])$(b).onclick=()=>{fil=fil===v?'':v;pref();list()};
$('only').checked=only;$('only').onchange=e=>{only=e.target.checked;pref();list()};
$('list').onchange=e=>{const{g,i}=e.target.dataset;marcar(g+'-'+i,e.target.checked?Date.now():0);stats()};
addEventListener('storage',e=>{if(e.key===KEY){D=juntar(D,ler());sync()}});

// Sincronização: um Gist secreto na conta da própria pessoa.
const API='https://api.github.com/gists',ARQ='estudos-bnb.json',KC=KEY+'-chave',KG=KEY+'-gist',KP=KEY+'-pendente';
const get=k=>{try{return localStorage.getItem(k)||''}catch{return''}},set=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
let rodando=null,denovo=false,ti,erro='';
const agendar=()=>{set(KP,'1');estado();clearTimeout(ti);if(get(KC))ti=setTimeout(sincronizar,1200)};
const estado=t=>{const b=$('sinc'),c=get(KC);b.className='lk '+(erro?'er':c&&!get(KP)?'ok':'');b.textContent=!c?'Sincronizar aparelhos':t||erro||(get(KP)?navigator.onLine?'Salvando...':'Sem internet, salvo aqui':'Sincronizado')};
async function gh(url,o={}){const r=await fetch(url,{...o,cache:'no-store',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+get(KC)}});if(!r.ok)throw Object.assign(new Error('GitHub '+r.status),{status:r.status});return r.json()}
async function achar(){for(let p=1;p<=10;p++){const l=await gh(`${API}?per_page=100&page=${p}`),g=l.find(g=>g.files[ARQ]);if(g)return g.id;if(l.length<100)break}return''}
const corpo=()=>JSON.stringify({description:'Estudos BNB: progresso',public:false,files:{[ARQ]:{content:JSON.stringify(D)}}});
const igual=(a,b)=>Object.keys(a).every(k=>b[k]&&b[k].at===a[k].at);
async function passo(){let id=get(KG)||await achar(),g;
 if(id){try{g=await gh(API+'/'+id)}catch(e){if(e.status!==404)throw e;set(KG,'');id=await achar();if(id)g=await gh(API+'/'+id)}}
 D=juntar(ler(),D);
 if(!g){g=await gh(API,{method:'POST',body:corpo()});set(KG,g.id);return}
 set(KG,g.id);const txt=g.files[ARQ]?.content;let n={};if(txt)try{n=JSON.parse(txt)}catch{throw new Error('arquivo')}
 D=juntar(D,n);gravar();sync();if(!igual(D,n))await gh(API+'/'+g.id,{method:'PATCH',body:corpo()})}
function sincronizar(){if(!get(KC))return Promise.resolve();if(rodando){denovo=true;return rodando}
 return rodando=(async()=>{do{denovo=false;const antes=JSON.stringify(D);try{await passo();erro='';if(igual(D,JSON.parse(antes))||!denovo)set(KP,denovo?'1':'')}catch(e){erro=e.status===401?'Chave vencida ou inválida':e.status===403||e.status===404?'Sem permissão no GitHub':e.message==='arquivo'?'Arquivo do Gist danificado':navigator.onLine?'Não consegui sincronizar':'';if(erro==='')set(KP,'1');break}}while(denovo);rodando=null;estado(!erro&&!navigator.onLine?'Sem internet, salvo aqui':'')})()}
addEventListener('online',sincronizar);addEventListener('offline',()=>estado());document.addEventListener('visibilitychange',()=>{if(!document.hidden){sync();sincronizar()}});setInterval(()=>{if(!document.hidden)sincronizar()},60000);

const abre=()=>{const c=!!get(KC);$('off').hidden=c;$('on').hidden=!c;$('sair').hidden=!c;$('go').textContent=c?'Sincronizar agora':'Conectar';$('ont').textContent=erro||'Este aparelho está conectado. As marcações vão para o seu GitHub sozinhas.';$('fe').textContent=''};
$('sinc').onclick=()=>{abre();$('dl').showModal()};$('fecha').onclick=()=>$('dl').close();
$('sair').onclick=()=>{for(const k of[KC,KG])set(k,'');erro='';estado();abre()};
$('fs').onsubmit=async e=>{e.preventDefault();const nova=!get(KC);if(nova){const c=$('chave').value.trim();if(!c){$('fe').textContent='Cole a chave do GitHub.';return}set(KC,c)}$('go').disabled=true;await sincronizar();$('go').disabled=false;
 if(erro){const t=erro;if(nova){for(const k of[KC,KG])set(k,'');erro='';estado()}$('fe').textContent=t+'. '+(nova?'Confira a chave e a permissão gist.':'');return}
 if(nova&&get(KP)){set(KC,'');estado();$('fe').textContent='Sem internet. Tente de novo quando voltar.';return}
 $('chave').value='';$('dl').close();msg('Sincronizado.')};

$('ved').onclick=()=>{$('de').showModal();$('de').scrollTop=0};$('fed').onclick=()=>$('de').close();

let inst;addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;$('inst').hidden=false});addEventListener('appinstalled',()=>$('inst').hidden=true);
$('inst').onclick=async()=>{if(!inst)return;inst.prompt();await inst.userChoice;inst=null;$('inst').hidden=true};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
D=juntar({},ler());list();estado();sincronizar();
}
