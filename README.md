<div align="center">

<a href="https://github.com/livia-garciaa"><img src="https://raw.githubusercontent.com/livia-garciaa/livia-garciaa/main/limen-banner.png" width="560" alt="LIMEN · Lab Criativo"></a>

# ✦ STILL MISSING YOU ✦

Uma experiência de legendas traduzidas de Zom Marie, com atmosfera cósmica e animações suaves.

**LIMEN · Lab Criativo** &nbsp;·&nbsp; Tradução visual &nbsp;·&nbsp; 2026

[**✧ Acessar o projeto**](https://livia-garciaa.github.io/STILL-MISSING-YOU/) &nbsp;·&nbsp; [**Ver código-fonte**](https://github.com/livia-garciaa/STILL-MISSING-YOU/tree/main) &nbsp;·&nbsp; [**Baixar ZIP**](https://github.com/livia-garciaa/STILL-MISSING-YOU/archive/refs/heads/main.zip)

<a href="https://livia-garciaa.github.io/STILL-MISSING-YOU/docs/apresentacao/demonstracao.mp4"><img src="docs/apresentacao/preview.jpg" width="850" alt="Cenário cósmico e planeta"></a>

[▶ Assistir à demonstração (até 10 s · Full HD)](https://livia-garciaa.github.io/STILL-MISSING-YOU/docs/apresentacao/demonstracao.mp4) · [Arquivo MP4](docs/apresentacao/demonstracao.mp4)

<sub>Captura do projeto em execução · Full HD (1920 × 1080) · Demonstração sem áudio</sub>

</div>

---

## Sobre o projeto

Este projeto faz parte do **LIMEN Archive**, um espaço independente para experiências
visuais com músicas, traduções de fã e pequenas interações feitas com HTML, CSS e
JavaScript.

A proposta é apresentar a tradução em uma experiência visual própria: cenário,
tipografia, movimento e legendas trabalhando juntos. O áudio não é reproduzido nem
armazenado neste repositório.

## Como visualizar

A demonstração online abre a página diretamente. Para iniciar a sequência de legendas,
pressione **Espaço** no teclado ou toque/clique em uma área livre da página. A própria tela
mostra essa orientação ao visitante. O link do Spotify continua funcionando normalmente.
Não é necessário instalar nada nem copiar código para assistir à experiência.

## Como consultar ou copiar o código

Use **Ver código-fonte** para abrir os arquivos no GitHub. Você pode entrar em `index.html`,
`assets/css/style.css` ou `assets/js/script.js` para ler e copiar cada arquivo pelo próprio GitHub. O botão
**Baixar ZIP** baixa uma cópia completa do projeto para consulta local.

A licença permite visualização e cópia local para estudo individual. Ela não autoriza
republicar, redistribuir ou reutilizar os materiais originais em outro projeto sem
permissão por escrito. Consulte `LICENSE`.

## ✧ Organização dos arquivos

```text
STILL-MISSING-YOU/
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── uranus-rings.png
│   ├── js/
│   │   └── script.js
│   └── favicon.svg
├── docs/apresentacao/      # Imagem e vídeo
├── .gitignore
├── .nojekyll
├── index.html
├── LICENSE
├── NOTICE.md
└── README.md
```

## Tecnologias

- HTML5
- CSS3 (animações e layout responsivo)
- JavaScript puro

## GitHub Pages

O projeto está publicado em [https://livia-garciaa.github.io/STILL-MISSING-YOU/](https://livia-garciaa.github.io/STILL-MISSING-YOU/), pela branch `main` e pasta raiz. Para executar localmente, abra `index.html` no navegador.

## Recursos externos

A página usa fontes do Google Fonts e carrega a capa oficial da música a partir da Apple
Music. O atalho do Spotify abre uma busca pela faixa. Esses recursos dependem de conexão
com a internet; o cenário e as demais imagens originais ficam armazenados no repositório.

## Aviso e créditos

Este é um projeto independente, não oficial, sem monetização e sem afiliação com a artista
ou os titulares da música. A tradução é de fã e pode estar sujeita a direitos autorais.
A música, a gravação, a letra original e a capa oficial pertencem aos respectivos titulares.
Nenhum áudio é hospedado ou distribuído aqui. A nota de créditos não equivale a uma licença
ou autorização dos titulares. Consulte [`NOTICE.md`](NOTICE.md).

Os materiais originais do LIMEN Archive são regidos por [`LICENSE`](LICENSE).

---

<div align="center">

**LIMEN Archive**  
*Feito com cuidado, linha por linha.*

</div>

## Testes

Na raiz do projeto, execute `node --test testes/arquivos.cjs` com Node.js instalado. O teste confere os arquivos locais referenciados pelo HTML, IDs duplicados e a sintaxe dos scripts. A experiência visual e as interações ainda devem ser conferidas no navegador.

Essas verificações são executadas automaticamente pelo [GitHub Actions](https://github.com/livia-garciaa/STILL-MISSING-YOU/actions/workflows/testes.yml).
