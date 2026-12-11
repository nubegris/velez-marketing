// Ejecutar una vez desde el editor de Apps Script de una hoja privada.
function configurar() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  if (libro.getSheetByName('Voces')) throw new Error('Ya existe la pestaña Voces.');
  const hoja = libro.insertSheet('Voces');
  hoja.appendRow(['Fecha','Nombre','Comentario','Publicar']);
  hoja.setFrozenRows(1);
  hoja.setColumnWidth(3,400);
  PropertiesService.getScriptProperties().setProperty('libro',libro.getId());
}

function hojaVoces() {
  const id = PropertiesService.getScriptProperties().getProperty('libro');
  return SpreadsheetApp.openById(id).getSheetByName('Voces');
}

function respuesta(valor) {
  return ContentService.createTextOutput(JSON.stringify(valor))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const filas = hojaVoces().getDataRange().getValues().slice(1);
  return respuesta(filas.filter(f => f[3] === true && f[1] && f[2])
    .slice(-100).reverse().map(f => ({autor:String(f[1]),texto:String(f[2])})));
}

function doPost(e) {
  const p = e.parameter;
  const autor = (p.autor || '').trim();
  const texto = (p.texto || '').trim();
  if (p.web || p.permiso !== 'si' || !autor || !texto ||
      autor.length > 45 || texto.length > 500) return respuesta({ok:false});
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return respuesta({ok:false});
  try {
    const hoja = hojaVoces();
    // El apóstrofo obliga a Sheets a tratar las entradas como texto literal.
    hoja.appendRow([new Date(),"'"+autor,"'"+texto,false]);
    hoja.getRange(hoja.getLastRow(),4).insertCheckboxes();
    SpreadsheetApp.flush();
    return respuesta({ok:true});
  } finally {
    lock.releaseLock();
  }
}
