/*hozz létre egy megjelenít metódust ami a paraméterben megkapja a lista egyetlen elemét és megjeleníti az articleelem-ben*/


 export function megjelenit(articleElem,adat={fajnev,tipus,atlagEletartam,erdekesseg, kep}){
       
    let kod=
        `<div class="card col-lg-4">
            <img class="card-img-top" src="${adat.kep}" alt="${adat.fajnev}">
            <div class="card-body">                    <h4 class="card-title">${adat.fajnev}</h4>
                <p class="card-text">${adat.tipus}</p>
                <p class="card-text">Átlagos élettartam: ${adat.atlagEletartam}</p>
                <p class="card-text">${adat.erdekesseg}</p>
            </div>
        </div>`
    articleElem.innerHTML+=kod
}