class pessoa{
    constructor(nome, idade){
        this.nome = nome;
        this.idade = idade;
    }
    apresentar(){
        console.log("Olá meu nome é " + this.nome);
    } 
}

    let p1 = new pessoa("Ana", 30);
    let p2 = new pessoa("Bia", 40);

    //console.log(p1.nome + " => " + p1.idade);
    p1.apresentar();
    p2.apresentar();