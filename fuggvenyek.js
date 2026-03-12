import { kartyakMegjelenit } from "./kartyak.js"

export function rendezesek(lista){
let gombElemek=document.querySelectorAll("section")
for (let index = 0; index < gombElemek.length; index++) {
    gombElemek[index].addEventListener("click", function(event){
        console.log(event.target.id)
        switch (event.target.id) {
            case "kor_no":
                lista.sort(function(a,b){

                    return a.atlagEletkor-b.atlagEletkor
                })
                kartyakMegjelenit(lista)
                console.log(lista)
                break;
            case "kor_csokk":
                lista.sort(function(a,b){

                    return b.atlagEletkor-a.atlagEletkor
                })
                kartyakMegjelenit(lista)
                console.log(lista)
                break;
            case "nev_no":
                lista.sort(function(a,b){
                    /*if (a.fajnev>b.fajnev){
                        return 1
                    } else{*/
                        return a.fajnev > b.fajnev ? 1 : -1
                    //}
                })
            case "nev_csokk":
                lista.sort(function(a,b){
                        return a.fajnev > b.fajnev ? 1 : -1
                })
                kartyakMegjelenit(lista)
                console.log(lista)
                break;

            default:
                break;
        }
    }) 
}
} 

export function szuresek(lista){

    const szuresGombELEMEK=document.querySelectorAll(".szures button")
    szuresGombELEMEK.forEach(function(button) {

        button.addEventListener("click", function(event){
            console.log(event.target.innerText)
            let szurt=event.target.innerText

            const szurtLISTA=lista.filter(function(a){
                return a.tipus===szurt;
            })

            console.log(szurtLISTA)
            kartyakMegjelenit(szurtLISTA)
        })
    })
}