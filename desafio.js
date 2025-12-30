let name = "Nome"
console.log ("Digite o nome do seu personagem " + name)
let XP = 3000
console.log ("Seu personagem: " + name + " possui " + XP + " pontos de XP")
if (XP < 1000) {
    console.log ("Seu personagem está no nível Ferro");
}else if (XP > 1000 && XP <= 2000){
    console.log ("Seu personagem está no nível Bronze");
}else if (XP > 2001 && XP <= 5000){
    console.log ("Seu personagem está no nível Prata Ouro");
}else if (XP > 5001 && XP <= 8000){
    console.log ("Seu personagem está no nível Platina Diamante");
}else if (XP > 8001 && XP <= 9000){
    console.log ("Seu personagem está no nível Ascendente");   
}