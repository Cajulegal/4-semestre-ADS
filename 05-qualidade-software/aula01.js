function cadastrarAluno(nome, idade) {
    
    if(nome === " "){
        return "Erro: nome obrigatorio";
    }
    if(idade <= 0){
        return "Erro: idade invalida";
    }
    return "Aluno cadastrado com Sucesso!";
    if(idade < 16){
        return "Erro: usuario considerado menos de idade";
    }
}

console.log(cadastrarAluno("Julia", 20));
console.log(cadastrarAluno("", 20));
console.log(cadastrarAluno("Julia", -5));
console.log(cadastrarAluno("Julia", 16));