const form = document.getElementById('signup-form');
const feedback = document.getElementById('feedback');

document.querySelector('.toggle-pwd').addEventListener('click', function(){
    const input = this.previousElementSibling;
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    this.textContent = isHidden ? 'Masquer' : 'Afficher';
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(!form.checkValidity()){
        feedback.style.color = '#b54747';
        feedback.textContent = 'Veuillez renseigner tous les champs (8 caractères minimum pour le mot de passe).';
        return;
    }
    feedback.style.color = '#355c7d';
    feedback.textContent = 'Compte créé. Redirection...';
});