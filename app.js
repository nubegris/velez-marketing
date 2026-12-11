const $ = selector => document.querySelector(selector);
const menu = $('#menu');
function toggleMenu(open) {
  $('nav').classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
menu.onclick = () => toggleMenu(!$('nav').classList.contains('open'));
$('nav').onclick = () => toggleMenu(false);
document.addEventListener('keydown', e => {
  if(e.key === 'Escape') toggleMenu(false);
});

function setImage(img,item) {
  img.src = item.imagen;
  img.alt = item.alt;
}

function carousel(selector,items,render) {
  let index = 0;
  $(selector).querySelectorAll('button').forEach((btn,i) => {
    btn.onclick = () => {
      index = (index + (i ? 1 : -1) + items.length) % items.length;
      render(items[index],index);
    };
  });
  render(items[0],0);
}

function show({portada,temas,voces}) {
  $('h1').textContent = portada.titulo;
  const slides = [portada,...temas];
  carousel('#hero .controls',slides,(item,i) => {
    setImage($('#vista'),item);
    $('output').textContent = String(i+1).padStart(2,'0')+'  /  '+String(slides.length).padStart(2,'0');
  });
  carousel('#voces .controls',voces,item => {
    $('blockquote').textContent = '“'+item.texto+'”';
    $('#voces small').textContent = item.autor;
  });
  temas.slice(0,3).forEach((item,index) => {
    const card = document.createElement('button');
    card.dataset.index = index;
    const img = new Image();
    setImage(img,item);
    card.append(img,item.nombre);
    $('.cards').append(card);
  });
  $('#bocadillo h2').textContent = temas[3].titulo;
  $('#bocadillo p').textContent = temas[3].resumen;
  setImage($('#bocadillo img'),temas[3]);

  const dialog = $('dialog');
  const article = $('article');
  dialog.onclose = () => article.replaceChildren();
  dialog.onclick = e => { if(e.target === dialog) dialog.close(); };
  document.querySelectorAll('[data-index]').forEach(button => {
    button.onclick = () => {
      const item = temas[button.dataset.index];
      const img = new Image();
      setImage(img,item);
      article.replaceChildren(img);
      function add(tag,text) {
        const node = document.createElement(tag);
        node.textContent = text;
        article.append(node);
      }
      add('h2',item.titulo);
      item.texto.forEach(line => add('p',line));
      if(item.audio) {
        add('small',item.credito);
        const player = new Audio(item.audio);
        player.controls = true;
        article.append(player);
        dialog.addEventListener('close',()=>player.pause(),{once:true});
      }
      dialog.setAttribute('aria-label',item.titulo);
      dialog.showModal();
      dialog.scrollTop = 0;
    };
  });
}
fetch('contenido.json').then(response => response.json()).then(show).catch(error => {
  console.error(error);
  $('main').textContent = 'No se pudo cargar el contenido. Vuelve a cargar la página.';
});
