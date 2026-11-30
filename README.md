# Estudos UFMS — R7 RC5
Candidata a versão definitiva · 2026.11.30-r7-rc5

## Atualizar um PWA já publicado no GitHub Pages
1. Em cada aparelho, abra a versão antiga, Configurações, exporte o backup de atualização (JSON). Confira se o arquivo existe. Exporte também os pacotes de conteúdo personalizados, se houver, e conserve PDFs originais separadamente. Não envie backups pessoais ao GitHub.
2. No repositório existente, mantenha o mesmo endereço, branch e pasta usados pelo GitHub Pages. Faça uma cópia do repositório anterior, ou registre o commit atual. Extraia o ZIP de publicação; envie os arquivos extraídos (não o ZIP, nem uma pasta extra), substituindo os de mesmo nome na pasta que já contém index.html. Não altere o fluxo de publicação existente. Não é necessário excluir documentos históricos. Commit e aguarde a implantação em Actions/Pages.
3. Abra o app com internet, use Configurações > verificar atualização, feche todas as janelas e reabra. Confira a identificação da versão nas configurações: 2026.11.30-r7-rc5. Não limpe os dados do navegador nem desinstale antes de conferir seu progresso.
4. Verifique histórico, anotações, simulados e exercícios. Se necessário, importe o backup antigo. Em caso de conflito de janelas, exporte o backup da sessão antiga, feche-a e restaure o backup na sessão atual.
5. Teste offline depois de abrir e permitir a instalação completa do cache. Caso algo falhe, mantenha o backup e restaure o commit anterior no mesmo endereço. Se o service worker não atualizar, abra com internet e feche as demais janelas.

## HTML independente
Abra o novo HTML no navegador. Alguns navegadores separam armazenamento por caminho de arquivo: se o progresso não aparecer, importe o backup. Não apague o HTML anterior antes de conferir.

## Sincronização e Flip7
QR local: os dois aparelhos precisam estar na mesma rede acessível e com o app aberto; troque convite e resposta de confiança a cada nova conexão. A sincronização automática só ocorre enquanto conectados. Use Quick Share/USB e backup JSON se o WebRTC não funcionar. QR online é opcional e usa serviço externo. ZIP recebido não é instalado automaticamente. No menu lateral, selecione Layout da tela > Automático/Compacto/Padrão. O sistema Samsung controla se o navegador ou PWA pode ser aberto na tela externa.

## Antes de considerar definitiva
Teste em cada aparelho: instalação, retorno offline, backup/restauração, atualização mantendo progresso, conexão local, atividade em andamento, tela interna/externa do Flip7. Os testes do service worker na RC2 foram simulados; o Chromium bloqueou o servidor local. A RC5 mantém sw.js no ZIP de publicação e valida a integridade dos 26 arquivos da release antes de ativar o cache. Não há pareamento permanente offline após fechamento ou instalação automática de código offline. Use uma janela por perfil; a detecção de conflitos não constitui trava atômica entre abas.

## Atenção à atualização da RC1
O ZIP GitHub da RC1 omitia sw.js. Use o ZIP GitHub da RC5 completo, incluindo sw.js. Não altere individualmente os arquivos de runtime após extração: a instalação verifica os hashes SHA-256. Se o deploy ainda estiver incompleto, o cache anterior permanece; tente novamente após a implantação terminar. A verificação de hash garante consistência do conjunto, não assinatura independente do editor.

## Recuperação local na RC3
Com ambos os apps ainda abertos, uma interrupção temporária pausa novas transferências. Se a mesma sessão WebRTC recuperar a conexão, a troca volta automaticamente. Se a sessão encerrar ou falhar definitivamente, troque novos códigos QR. Não há descoberta automática de aparelhos offline após fechamento, instalação de ZIP pelo próprio PWA nem sincronização em segundo plano garantida. Nenhum serviço externo foi acrescentado ao modo local.

## Segurança de conteúdo na RC4
Importações são bloqueadas se o conjunto de pacotes salvo estiver ilegível, incompatível ou alterado por outra janela. Feche as demais janelas e reabra. Em Configurações > Atualizar conteúdo, exporte os dados brutos para recuperação técnica, além do backup normal. O arquivo bruto pode conter dados pessoais e não é um backup diretamente importável. Não o publique no GitHub.

## Diagnóstico RC5
Em Configurações, abra Diagnóstico de instalação. Verifique o estado do worker e as 27 entradas esperadas, exporte o JSON se necessário. Presença de recursos não garante abertura offline. Siga o roteiro de aceitação separado. A arquitetura de sincronização permanece a mesma da RC4.

## Aceitação automatizada
Pacote conferido: 29 arquivos, 21 JavaScript e 26 hashes. Layout: 45 verificações em Chromium, sem falhas detectadas. Testes em aparelho físico e instalação real do PWA continuam pendentes. Use o pacote de publicação RC5, sem modificar os recursos verificados.
