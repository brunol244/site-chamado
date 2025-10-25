document.addEventListener('DOMContentLoaded', function() {
            
const ticketForm = document.getElementById('ticket-form');
    const confirmationMessage = document.getElementById('confirmation-message');
    const summaryInput = document.getElementById('ticket-summary');

   ticketForm.addEventListener('submit', function(event) {
        
        event.preventDefault();

       const summary = summaryInput.value;
        
       const fakeTicketId = Math.floor(Math.random() * 90000) + 10000;

        confirmationMessage.textContent = `Chamado (ID: ${fakeTicketId}) referente a "${summary}" foi aberto com sucesso!`;
        confirmationMessage.classList.remove('hidden'); 

        ticketForm.reset();

        setTimeout(function() {
            confirmationMessage.classList.add('hidden');
        }, 5000);

    });
});
