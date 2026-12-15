//1. Dove vive lo stato?
//In Vanilla è la variabile tasks in main.js. In React è in App.jsx, nella riga con useState che richiama leggiDaStorage. NuovoTask ha uno stato suo solo per il testo del campo.

//2. Quante volte compare render()? Chi ridisegna in React?
//In Vanilla render() viene chiamata 4 volte, una per ogni azione più l'avvio. In React non compare mai: ridisegna React da solo quando chiami setTasks dentro applica.

//3. Come si sa su quale task hai cliccato?
//In Vanilla il click sulla lista risale al li, legge l'id da data-id e lo converte in numero. In React l'id è già nella prop di RigaTask e viene passato direttamente a onInverti e onRimuovi.

//4. Quali righe sono rimaste identiche?
//Le tre formule: spread per aggiungere, map con spread per modificare, filter per togliere. Identici anche Date.now(), JSON.parse/JSON.stringify e evento.preventDefault(). Cambiano solo i nomi. La chiave del salvataggio qui è todo-elenco
