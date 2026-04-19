import './style.css'

let botaoSim = document.getElementById("sim")
let botaoNao = document.getElementById("nao")
let elaFoiDiretoNoSim = true

botaoNao!.addEventListener("click", () =>{
  botaoNao!.remove()
  alert("O botão é falso :D")
  alert("Vai ser minha sim")
  elaFoiDiretoNoSim = false
})

botaoSim!.addEventListener("click", () => {
  concordar(elaFoiDiretoNoSim)
})

function concordar(elaFoiDiretoNoSim: boolean){
  localStorage.setItem("opcaoDela", JSON.stringify(elaFoiDiretoNoSim))
}