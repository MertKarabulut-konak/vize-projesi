// main.js
function kayitOl() {
    const isim = document.getElementById("isim").value;
    const eposta = document.getElementById("eposta").value;
    const parola = document.getElementById("parola").value;

    if(!isim || !eposta || !parola) { alert("Boş alan bırakmayınız!"); return; }

    localStorage.setItem("isim1", isim);
    localStorage.setItem("eposta1", eposta);
    localStorage.setItem("parola1", parola);
    
    alert("Kayıt Başarılı!");
    window.location.href = "girisYapEkrani.html";
}

function girisYap() {
    const eposta = document.getElementById("eposta").value;
    const parola = document.getElementById("parola").value;
    
    if(eposta === localStorage.getItem("eposta1") && parola === localStorage.getItem("parola1")) {
        localStorage.setItem("kayitDurumu", "kayitli");
        window.location.href = "anasayfaEkrani.html";
    } else {
        alert("Hatalı E-posta veya Şifre!");
    }
}