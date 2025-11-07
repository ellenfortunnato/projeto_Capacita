class retangulo{
    constructor(nome, largura, altura){
        this.nome = nome;
        this.largura = largura;
        this.altura = altura;
    }
    obterNome(){
        console.log("Retangulo " + this.nome);
    } 
    calcularPerimetro(){
        console.log(2 * (this.largura + this.altura ));
    } 
    calcularArea(){
        console.log( this.largura * this.altura);
    } 
    AtualizarLargfura(){
        console.log("Retangulo " + this.nome);
    } 
}