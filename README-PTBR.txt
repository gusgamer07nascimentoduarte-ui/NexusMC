NEXUSMC LAUNCHER — PROJETO INICIAL
==================================

O QUE ESTA ENTREGA CONTÉM
- Aplicativo desktop Electron para Windows.
- Interface roxo/preto inspirada em launchers PvP.
- Navegação entre Início, Instalações, Mods e Configurações.
- Seletor demonstrativo de versões e controle visual de RAM.
- Configuração de empacotamento para gerar instalador Windows (.exe).

IMPORTANTE — O QUE AINDA NÃO FUNCIONA
Esta é a primeira base desktop, não um launcher Minecraft completo.
Ainda NÃO foram integrados:
- Login Microsoft / Xbox / Minecraft Java.
- Login Ely.by.
- Download e instalação dos arquivos do Minecraft.
- Bibliotecas Java e inicialização do jogo.
- Instalação/gestão real de mods.
Os botões deixam isso explícito e não pedem nem armazenam senhas.

COMO GERAR O INSTALADOR .EXE NO WINDOWS
1. Instale Node.js LTS no Windows: https://nodejs.org/
2. Extraia esta pasta para Downloads\Nexus Project (ou outro local).
3. Abra a pasta no Explorador de Arquivos.
4. Clique na barra de endereço, digite cmd e pressione Enter.
5. Execute:
     npm install
     npm run dist:win
6. Aguarde o empacotamento. O instalador será criado em:
     dist\NexusMC Setup 0.1.0.exe

PARA TESTAR SEM GERAR O INSTALADOR
     npm install
     npm start

REQUISITOS
- Windows 10/11 de 64 bits recomendado para gerar o instalador.
- Conexão com a internet na primeira instalação das dependências.

SEGURANÇA
A janela usa contextIsolation, sandbox e nodeIntegration desativado.
Não coloque client secrets, refresh tokens ou senhas no HTML/renderer.
A autenticação deverá ser implementada no processo principal, usando OAuth
oficial e armazenamento seguro de tokens.
