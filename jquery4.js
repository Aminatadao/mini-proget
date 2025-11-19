$(function(){




// Affichage progressif du message de bienvenue
// $("#bienvenue").hide().fadeIn(5000);

// Gestion des boutons Oui et Non
// $("#oui").click(function() {
//     $("#formul").slideDown();
//     $("#msg").hide();
// });

// $("#non").click(function() {
//     $("#formul").hide();
//     $("#msg").text("Au revoir !").fadeIn();
// });

// Soumission du formulaire
// $("#envoyer").click(function(event) {
    // event.preventDefault(); // Empêcher l'envoi du formulaire
//     $("#formul").slideUp();
//     $("#mesg").text("Merci d'avoir participé !").fadeIn();
// });







$("#oui").click(function(){
    $("#msg").text();

    $("#formul").slideDown(500);
});

$("#non").click(function(){

    $("#msg").text("Au revoir !");
    $("#formul").slideUp(500);
});

$("#formul").submit(function(e){
    e.preventDefault();

    $("#formul").slideUp(500, function(){

        $("#msg").text("Merci d'avoir participé !");
    });
});




})