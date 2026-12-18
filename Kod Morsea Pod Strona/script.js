const alfabetMorsea = {
    "a": ".-",
    "b": "-...",
    "c": "-.-.",
    "d": "-..",
    "e": ".",
    "f": "..-.",
    "g": "--.",
    "h": "....",
    "i": "..",
    "j": ".---",
    "k": "-.-",
    "l": ".-..",
    "m": "--",
    "n": "-.",
    "o": "---",
    "p": ".--.",
    "q": "--.-",
    "r": ".-.",
    "s": "...",
    "t": "-",
    "u": "..-",
    "v": "...-",
    "w": ".--",
    "x": "-..-",
    "y": "-.--",
    "z": "--..",
    "1": ".----",
    "2": "..---",
    "3": "...--",
    "4": "....-",
    "5": ".....",
    "6": "-....",
    "7": "--...",
    "8": "---..",
    "9": "----.",
    "0": "-----",
    " ": "/"
}

function getKeyFromDictionary(dictionary, wartosc){
    for(let element in dictionary){
        if(dictionary[element] == wartosc){
            return element;
        }
    }
    return null;
}
console.log(getKeyFromDictionary(alfabetMorsea, "."));
function zmienTekst(){
    if (document.getElementById("kodowanie").checked) {
        kodowanie();
    }
    else{
        odszyfrowanie();
    }
    
}
function odszyfrowanie(){
    let tekst = document.getElementById("tekstMorsea").value;
    slowa = tekst.split("/");
    let temp = "";
    let poprawny = true
    for(let i = 0; i < slowa.length; i++){
        slowa[i] = slowa[i].trim();
        let litery = slowa[i].split(" ")
        console.log(litery);
        for(let j = 0; j < litery.length; j++){
            let znak = getKeyFromDictionary(alfabetMorsea, litery[j]);
            if(znak){
                temp += znak;
            }
            else{
                alert("wprowadzono złą wartość ")
                poprawny = false;
                break
            }
            if(poprawny){
                console.log(temp);
                temp = temp.toUpperCase();
                document.getElementById("tekstNormalny").value = temp;
            }
        }
        temp += " "
    }
}

 function  kodowanie() {
    let tekst = document.getElementById("tekstNormalny").value;
    console.log(tekst);
    let Morse = "";
    console.log(alfabetMorsea["a"])
    tekst = tekst.toLowerCase();
    tekst = tekst.trim();
    for(let i = 0; i < tekst.length; i++){
        console.log(tekst[i]);
        Morse += alfabetMorsea[tekst[i]]
        console.log(alfabetMorsea[tekst[i]]);
        Morse += " "
    };
    document.getElementById("tekstMorsea").value = Morse;
    console.log(Morse);
}
function zmiana(){
    if(document.getElementById("odszyfrowanie").checked){
        document.getElementById("tekstNormalny").disabled = true;
        document.getElementById("tekstMorsea").disabled = false;
    }
    else{
        document.getElementById("tekstNormalny").disabled = false;
        document.getElementById("tekstMorsea").disabled = true;
    }
}