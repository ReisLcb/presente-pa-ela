import './style.css'    

if(JSON.parse(localStorage.getItem("opcaoDela")!.toString())){
    alert("Que bom que clicou direto no sim :)")
    alert("O botão de negar era falso")
    alert("Sei que você me ama ;)")
}

let botaoProximo = document.querySelector("#botaoProximo")
let botaoAnterior = document.querySelector("#botaoAnterior")
let p = document.querySelector("p")
let textos:string[] = [
    "Sabemos que muitas pessoas costumam dizer sobre quando perceberam que estavam amando alguém. Eu diria que percebi quando meu coração palpitou no exato momento em que meus olhos encontraram os seus, percebi que amava você quando nosso humor se entrelaçou quando vimos aquele cachorro cagando, assim como nossos lábios se encontraram naquela noite, a noite mais bela que pude presenciar, simplesmente por você estar comigo nela.", 
    "Ter estado com você, ter te abraçado fez minha cabeça silenciar-se, todos os pensamentos que me tiravam a paz foram embora no exato momento que nós nos sintonizamos naquele abraço, tudo sumiu, só havia você em meus pensamentos, havia apenas a gente.", 
    "Para concluir, mesmo que faltem palavras pois o que sinto por você é inefável, tão inefável quanto a imensidão do universo, a única diferença é que, ao olhar o céu vimos milhares de estrelas diferentes, porém, quando se trata de mim, apenas vejo você,EU TE AMO 🤍",
    "<h1 style='text-align: center;' id='obrigado'>MUITO OBRIGADO</h1><img src='../assets/joi.png' width='300px' style='margin-top:-10px; margin-left:30px'>"
    ]
let i = 0

p!.innerHTML = `${textos[i]}`

botaoProximo!.addEventListener("click", () => {
    if(i <= 2) i++
    if(i ==3) rgbEfeito()
    p!.innerHTML = `${textos[i]}`
})

    if(i>=3){
        

    }

botaoAnterior!.addEventListener("click", () => {
    if(i > 0) i--
    p!.innerHTML = `${textos[i]}`
})

function rgbEfeito(){
    setTimeout(()=>{
        let x:number = 0
        let obrigado:HTMLElement|null = document.getElementById("obrigado")
        setInterval(() =>{
            obrigado!.style.color = `hsl(${x}, 100%, 50%)`
            if(x<360) x++
            else x=0
        },1)
        },10)
}