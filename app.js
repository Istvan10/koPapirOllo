let felhasznalok = [
    { nev: "superadmin", email: "superadmin@admin.hu", nyeresSzam: 0 }
]

let jatekosPont = 0
let gepPont = 0
let jatekosNev = ""   
let jatekosIndex = -1    
let jatekVege = false


function ellenorzes(nev, email){
    
    let nevMinta = /^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]{8,20}$/
    let emailMinta = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/

    if(nevMinta.test(nev) == false){
        document.getElementById("uzenet").innerHTML = "A név csak betű lehet, 8-20 karakter!"
        return false
    }
    if(emailMinta.test(email) == false){
        document.getElementById("uzenet").innerHTML = "Hibás e-mail formátum!"
        return false
    }
    return true
}


function regisztracio(){
    let nev = document.getElementById("jatekosNev").value
    let email = document.getElementById("email").value

    if(ellenorzes(nev, email) == false){
        return
    }

    for(let i = 0; i < felhasznalok.length; i++){
        if(felhasznalok[i].nev == nev){
            document.getElementById("uzenet").innerHTML = "Ez a név már foglalt!"
            return
        }
        if(felhasznalok[i].email == email){
            document.getElementById("uzenet").innerHTML = "Ez az e-mail már foglalt!"
            return
        }
    }

    felhasznalok.push({ nev: nev, email: email, nyeresSzam: 0 })
    document.getElementById("uzenet").innerHTML = "Sikeres regisztráció, most lépj be!"
    console.log(felhasznalok)
}


function belepes(){
    let nev = document.getElementById("jatekosNev").value
    let email = document.getElementById("email").value

    if(ellenorzes(nev, email) == false){
        return
    }

    jatekosIndex = -1
    for(let i = 0; i < felhasznalok.length; i++){
        if(felhasznalok[i].nev == nev && felhasznalok[i].email == email){
            jatekosIndex = i
        }
    }

    if(jatekosIndex == -1){
        document.getElementById("uzenet").innerHTML = "Nincs ilyen felhasználó!"
        return
    }

    jatekosNev = nev
    document.getElementById("urlapContainer").style.display = "none"
    document.getElementById("container").style.display = "block"
    document.getElementById("jatekosPontCim").innerHTML = jatekosNev + " pontja"
    document.getElementById("udvozles").innerHTML = "Szia " + jatekosNev + "! Győzelmeid: " + felhasznalok[jatekosIndex].nyeresSzam
    ujrakezdes()
}


function jatek(elem){
    if(jatekVege){
        return
    }

    document.getElementById('ko').style.border = "0px solid white"
    document.getElementById('papir').style.border = "0px solid white"
    document.getElementById('ollo').style.border = "0px solid white"
    document.getElementById(elem).style.border = "3px solid red"

    let rnd = Math.floor(Math.random() * 3)
    let valasztasok = ["ko", "papir", "ollo"]
    let gepValasztas = valasztasok[rnd]
    document.getElementById("gepValasztasKep").src = "image/" + gepValasztas + ".png"

    let eredmeny
    if(elem == gepValasztas){
        eredmeny = "Döntetlen"
    }
    else if(
        (elem == "ko" && gepValasztas == "ollo") ||
        (elem == "papir" && gepValasztas == "ko") ||
        (elem == "ollo" && gepValasztas == "papir")
    ){
        eredmeny = jatekosNev + " nyert"
        jatekosPont++
    }
    else{
        eredmeny = "A gép nyert"
        gepPont++
    }

    document.getElementById("jatekosPont").innerHTML = jatekosPont
    document.getElementById("gepPont").innerHTML = gepPont
    document.getElementById("eredmenyH1").innerHTML = "Eredmény: " + eredmeny

    if(jatekosPont == 10){
        jatekVege = true
        felhasznalok[jatekosIndex].nyeresSzam++
        document.getElementById("eredmenyH1").innerHTML = jatekosNev + " megnyerte a játékot!"
        document.getElementById("udvozles").innerHTML = "Szia " + jatekosNev + "! Győzelmeid: " + felhasznalok[jatekosIndex].nyeresSzam
    }
    if(gepPont == 10){
        jatekVege = true
        document.getElementById("eredmenyH1").innerHTML = "A gép megnyerte a játékot!"
    }

    console.log(felhasznalok)
}


function ujrakezdes(){
    jatekosPont = 0
    gepPont = 0
    jatekVege = false
    document.getElementById("jatekosPont").innerHTML = 0
    document.getElementById("gepPont").innerHTML = 0
    document.getElementById("eredmenyH1").innerHTML = "Eredmény: "
}

function kijelentkezes(){
    document.getElementById("container").style.display = "none"
    document.getElementById("urlapContainer").style.display = "block"
    document.getElementById("jatekosNev").value = ""
    document.getElementById("email").value = ""
    document.getElementById("uzenet").innerHTML = ""
}
