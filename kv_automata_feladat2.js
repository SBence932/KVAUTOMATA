
function vasarlas() {

    let italKod = document.getElementById("ital").value;
    let meret = document.getElementById("meret").value;
    let egyenleg = Number(document.getElementById("penz").value);

    let ar = 0;

    switch (italKod) {
        case "K1":
            ar = 450;
            break;

        case "K2":
            ar = 650;
            break;

        case "T1":
            ar = 400;
            break;

        default:
            document.getElementById("eredmeny").innerHTML = "Érvénytelen italkód!";
            return;
    }

    switch (meret) {
        case "S":
            break;

        case "M":
            ar += 150;
            break;

        case "L":
            ar += 300;
            break;
    }

    if (penz >= ar) {
        penz -= ar;

        document.getElementById("eredmeny").innerHTML =
            "Sikeres vásárlás! Visszajáró: " + penz + " Ft";
    }
    else {
        document.getElementById("eredmeny").innerHTML =
            "Nincs elég pénzed! Hiányzik: " + (ar - penz) + " Ft";
    }
}
