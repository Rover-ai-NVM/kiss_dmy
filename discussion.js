const chatForm = document.getElementById('chat-form');
const msgInput = document.getElementById('msg-input');
const messagesArea = document.getElementById('messages');
const fileInput = document.getElementById('file-input');
const attachmentPreview = document.getElementById('attachment-preview');
const attachmentName = document.getElementById('attachment-name');
const removeAttachment = document.getElementById('remove-attachment');
const clearChatBtn = document.getElementById('clear-chat');

let selectedFile = null;

function getCurrentTime(){
    const now = new Date();
    return now.toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit' });
}

//ajustement automatique de la hauteur du champ de texte
msgInput.addEventListener('input', () => {
    msgInput.style.height = 'auto';
    msgInput.style.height = Math.min(msgInput.scrollHeight, 120) + 'px'; 
});

//Envoie avec entrée (Shift+entrée pour le saut de ligne )
msgInput.addEventListener('keydown', (e) => {
    if(e.key === 'Enter' && !e.shiftKey){
        e.preventDefault();
        chatForm.requestSubmit();
    }
});

//gestion des suggestion rapides

document.querySelectorAll('.chip').forEach(chip =>{
    chip.addEventListener('click', () => {
        msgInput.value = chip.dataset.prompt;
        msgInput.focus();
    });
});

// gestion de pièce jointe

fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0){
        selectedFile = fileInput.files[0];
        attachmentName.textContent = selectedFile.name;
        attachmentPreview.hidden = false;
    }
});

removeAttachment.addEventListener('click', () => {
    selectedFile = null;
    fileInput = '';
    attachmentPreview.hidden = true;
});

//envoi du message

chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = msgInput.value.trim();
    if (!text && !selectedFile) return;

    const msgDiv = document.createElement('div');
    msgDiv.className = 'message outgoing';

    const fileBadge = selectedFile
    ? `<div class = "file-tag> ${selectedFile.name}</div>`
    : '';

    msgDiv.innerHTML = `
    <div class = "bubble">
    ${fileBadge}
    ${text ? `<p>${text.replace(/\n/g, '<br>')}</p>` : ''}
    <span class = "time">${getCurrentTime()}</span> 
    </div>
    `;

    messagesArea.appendChild(msgDiv);
    messagesArea.scrollTop = messagesArea.scrollHeight;

//réinitialisation du champ

    msgInput.value = '';
    msgInput.style.height = 'auto';
    selectedFile = null;
    fileInput.value = '';
    attachmentPreview.hidden = true;
});

//réinitisation de la conversation 

clearChatBtn.addEventListener('click', () => {
    messagesArea.innerHTML = `
    <div class ="message incoming">
        <div class = "bubble">
        <p>Bonjour, décrivez-moi votre projet et la pièce concernée. Vous pouvez égalemet joindre une photo ou un croquis.</p>
        <span class = "time">${getCurrentTime()}</span>
        </div>
    </div>
    `;
});