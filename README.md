# ProFix Ofertas

Landing page em português com HTML, CSS e JavaScript estáticos. A fonte Manrope e os SVGs Lucide e Simple Icons são locais. A navegação usa fragmentos `#whatsapp` e `#telegram`, sem regras de redirecionamento. O compartilhamento envia a página inicial.

## Executar

Na pasta do projeto, execute `python3 -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/. Não há instalação de pacotes nem compilação. Use localhost ou HTTPS para testar a área de transferência e a Web Share API.

## Manutenção

- Em `assets/js/config.js`, edite os campos `whatsapp` e `telegram` da categoria desejada. Use URLs HTTPS completas e conteúdo de confiança, pois a configuração é incorporada ao HTML.
- Para adicionar uma categoria, duplique um objeto de `categories`, atualize os textos, a cor e os destinos disponíveis. Omita o campo da plataforma que ainda não tem convite. Coloque o ícone monocromático em `assets/icons` e informe o nome sem a extensão SVG em `icon`.
- Para incluir uma plataforma, adicione uma entrada em `platforms`, um destino com a mesma chave em cada categoria, o SVG correspondente e uma classe com a cor `--accent` no CSS.
- Altere as variáveis de `:root` e as cores das plataformas em `assets/css/styles.css`. Confira o contraste após mudar as cores.
- Substitua o símbolo em `assets/images/logo.svg` e o favicon em `assets/images/favicon.svg`. O texto da marca está no cabeçalho de `index.html`.
- Substitua `assets/images/og-image.png` por um PNG de 1200 × 630 px. Se alterar o nome, atualize também as duas tags em `index.html` e a substituição no workflow.

## Publicação gratuita

1. Crie um repositório público vazio no GitHub. Na raiz local, execute `git remote add origin URL_DO_REPOSITORIO` usando a URL real e depois `git push -u origin main`. Se partir do ZIP, inicialize primeiro com `git init -b main`, `git add .` e `git commit -m "ProFix Ofertas"`.
2. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**. Se o primeiro envio ocorreu antes da configuração, use **Actions → GitHub Pages → Run workflow**.
3. Cada push em `main` publica somente o HTML, os assets e `.nojekyll`. Confira o endereço no ambiente **github-pages** e teste os dois fluxos.
4. O workflow usa o endereço fornecido por `actions/configure-pages` para gerar o canonical, og:url e as URLs absolutas das imagens sociais. Após trocar a URL em Pages, execute o workflow novamente. Para hospedagem manual, ajuste as URLs das imagens no HTML e inclua og:url e canonical com o endereço público final.

## Domínio próprio

Verifique a propriedade do domínio no GitHub. Configure **Settings → Pages → Custom domain**. Para subdomínio, crie um registro CNAME apontando para o host Pages da conta sem o nome do repositório. Para a raiz, siga os [registros DNS oficiais](https://docs.github.com/pt/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Após a propagação, ative **Enforce HTTPS** e repita a publicação.

## Conferência

Teste a navegação por Tab e Enter, o retorno do navegador, a abertura de vários convites e o compartilhamento. Confira se cada convite continua ativo com o administrador da comunidade. O site não consulta os serviços externos antes do clique.
