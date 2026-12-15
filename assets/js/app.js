const $ = selector => document.querySelector(selector);
const icon = name => `<i aria-hidden="true" style="--icon:url(../icons/${name}.svg)"></i>`;
const logo = key => `<span class="logo">${icon(key)}</span>`;

$('#year').textContent = new Date().getFullYear();
for (const [key, platform] of Object.entries(platforms)) {
  const button = document.createElement('button');
  button.className = 'card ' + key;
  button.innerHTML = `${logo(key)}
    <span><strong>${platform.name}</strong>${platform.description}</span>
    <span class="arrow">${icon('arrow-right')}</span>`;
  button.onclick = () => { location.hash = key; };
  $('#choices').append(button);
}

function render(initial = false) {
  const key = location.hash.slice(1);
  const active = Object.keys(platforms).includes(key);
  $('#home').hidden = active;
  $('#offers').hidden = !active;
  if (active) {
    const platform = platforms[key];
    $('#offers').className = key;
    $('#selected').innerHTML = logo(key) + platform.name;
    $('#list').innerHTML = categories.filter(item => item[key]).map((item, index) => `
      <a class="card" href="${item[key]}" target="_blank" rel="noopener noreferrer"
         style="--delay:${index * 50}ms;--category:${item.color}">
        ${icon(item.icon)}
        <span><strong>${item.title}</strong>${item.description}</span>
        <span class="action">${platform.action}${icon('arrow-right')}</span>
      </a>`).join('');
  }
  if (!initial) {
    window.scrollTo(0, 0);
    $('section:not([hidden]) h1').focus({preventScroll:true});
  }
}
window.addEventListener('hashchange', () => render());
$('#back').onclick = () => {
  history.replaceState(null, '', location.pathname + location.search);
  render();
};
render(true);

let timer;
$('#share').onclick = async () => {
  const url = location.href.split('#')[0];
  if (navigator.share) {
    try {
      await navigator.share({url, title: 'ProFix Ofertas',
        text: 'Quer economizar nas suas próximas compras? Conheça a ProFix Ofertas e receba promoções gratuitamente pelo WhatsApp ou Telegram!'});
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const input = document.createElement('textarea');
    input.value = url;
    document.body.append(input);
    input.select();
    try {
      if (!document.execCommand('copy')) throw new Error();
    } catch {
      window.prompt('Copie o endereço', url);
      return;
    } finally {
      input.remove();
      $('#share').focus();
    }
  }
  const toast = $('[role=status]');
  toast.textContent = 'Link copiado!';
  clearTimeout(timer);
  timer = setTimeout(() => { toast.textContent = ''; }, 2600);
};
