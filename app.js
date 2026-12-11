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

function renderTravel(lugares,rutas) {
  function append(parent,tag,text) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    parent.append(element);
    return element;
  }

  for (const lugar of lugares) {
    const card = append($('.destinos'),'div');
    const img = append(card,'img');
    img.loading = 'lazy';
    setImage(img,lugar);
    append(card,'small',lugar.municipio + ', Santander');
    append(card,'h3',lugar.nombre);
    append(card,'p',lugar.descripcion);
  }

  for (const {origen,pasos} of rutas) {
    const card = append($('.rutas'),'div');
    append(card,'h3','Desde ' + origen);
    const towns = pasos.map(stop => stop.split(',')[0]);
    append(card,'p',[...towns,'Vélez'].join(' → '));
    const link = append(card,'a','Ver en Google Maps ↗');
    link.setAttribute('aria-label','Ver ruta desde ' + origen + ' en Google Maps');
    const params = new URLSearchParams({
      api: '1', origin: origen + ', Colombia', destination: 'Vélez, Santander, Colombia',
      waypoints: pasos.map(stop => stop + ', Colombia').join('|'), travelmode: 'driving'
    });
    link.href = 'https://www.google.com/maps/dir/?' + params;
    link.target = '_blank';
    link.rel = 'noopener';
  }
}

function show({portada,temas,voces,vocesURL,lugares,rutas}) {
  renderTravel(lugares,rutas);
  $('h1').textContent = portada.titulo;
  const slides = [portada,...temas];
  carousel('#hero .controls',slides,(item,i) => {
    setImage($('#vista'),item);
    $('output').textContent = String(i+1).padStart(2,'0')+'  /  '+String(slides.length).padStart(2,'0');
  });
  initVoices(voces,vocesURL);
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

async function initVoices(fallback,url) {
  function display(items) {
    carousel('#voces .controls',items,item => {
      $('blockquote').textContent = '“'+item.texto+'”';
      $('#voces small').textContent = item.autor;
    });
  }
  display(fallback);
  if (!url) return;
  const form = $('#comentario');
  const status = form.querySelector('[role=status]');
  const button = form.querySelector('button');
  form.onsubmit = async event => {
    event.preventDefault();
    if (button.disabled) return;
    const body = new URLSearchParams(new FormData(form));
    if (!body.get('autor').trim() || !body.get('texto').trim()) {
      status.textContent = 'Escribe tu nombre o seudónimo y un comentario.';
      return;
    }
    button.disabled = true;
    status.textContent = 'Enviando…';
    try {
      const response = await fetch(url,{method:'POST',body,signal:AbortSignal.timeout(30000)});
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error();
      form.reset();
      status.textContent = '¡Gracias! Tu comentario está pendiente de revisión.';
    } catch {
      status.textContent = 'No pudimos confirmar el envío. Conserva tu texto e inténtalo más tarde.';
    } finally {
      button.disabled = false;
    }
  };
  const notice = $('#estado-voces');
  notice.hidden = false;
  notice.textContent = 'Cargando comentarios…';
  try {
    const response = await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(20000)});
    const items = await response.json();
    if (!response.ok || !Array.isArray(items)) throw new Error();
    notice.hidden = true;
    $('#participa').hidden = false;
    if (items.length) {
      display(items.concat(fallback.filter(item => item.autor !== 'Comentario de ejemplo')));
    }
  } catch {
    notice.textContent = 'No se pudo conectar con el formulario de comentarios. Recarga la página para volver a intentarlo.';
  }
}
