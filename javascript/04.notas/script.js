const inputTitle = document.getElementById('inputTitle')
const textArea = document.getElementById ('textArea')
const btnGUardar = document.getElementById('btnGuardar')
const notes = document.getElementById('notes')
let notesArray = JSON.parse(localStorage.getItem('notes')) || []


btnGUardar.addEventListener('click', function(){

    const newNote = {titulo: inputTitle.value, contenido: textArea.value}
    notesArray.push(newNote)
    localStorage.setItem('notes', JSON.stringify(notesArray))
    const note = document.createElement('div')
    note.innerHTML = '<h3>' + newNote.titulo + '</h3><p>' + newNote.contenido + '</p>'
    notes.appendChild(note)
    inputTitle.value = ''
    textArea.value = ''
})

notesArray.forEach(function(nota) {
    const note = document.createElement('div')
    note.innerHTML = '<h3>' + nota.titulo + '</h3><p>' + nota.contenido + '</p>'
    notes.appendChild(note)
})