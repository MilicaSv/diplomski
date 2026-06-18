document.getElementById("forma").addEventListener("submit", function(e){

    e.preventDefault();

    let ime = document.getElementById("ime").value;
    let email = document.getElementById("email").value;
    let poruka = document.getElementById("poruka").value;

    if(ime === "" || email === "" || poruka === ""){
        alert("Popunite sva obavezna polja!");
    }
    else{
        alert("Uspešno ste poslali poruku!");
        document.getElementById("forma").reset();
    }

});