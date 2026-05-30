// TODO: Complete o exercício

// 1. Crie o erro personalizado CadastroError aqui:
class CadastroErrorError{
    constructor(erros){
        this.erros = erros;
    }
}


function validarCadastro(dados) {
    // 2. Implemente a validação aqui:
    let erros = []
    // - nome: obrigatório, mínimo 3 caracteres
    if (!dados.nome || dados.nome.length <3){
       erros.push({ campo: "nome", mensagem: "Nome invalido" });
    }
    // - email: obrigatório, deve conter @
    if (!dados.email || dados.email.includes("@")){
        erros.push({ campo: "email", mensagem: "Email inválido" });
    }
    // - senha: obrigatória, mínimo 6 caracteres
    if (!dados.senha || dados.senha.length < 6) {
        erros.push({ campo: "senha", mensagem: "Senha invalida" });
    }
    // - idade: obrigatória, >= 18
    if (dados.idade === undefined || dados.idade < 18) {
       erros.push({ campo: "idade", mensagem: "Deve ter 18 anos ou mais" })
    }
    // Lance CadastroError se houver erros
    if (erros.length > 0) {
        throw new CadastroError(erros);
    }

    return true;
}

function processarCadastro(dados) {
    try {
        validarCadastro(dados);

        return {
            sucesso: true,
            dados: dados
        };
    } catch (erro) {
        return {
            sucesso: false,
            erros: erro.erros
        };
    }
}

// Teste suas funções:
// Dados válidos
console.log(processarCadastro({
    nome: "João Silva",
    email: "joao@email.com",
    senha: "123456",
    idade: 20
}));

// Dados inválidos
console.log(processarCadastro({
    nome: "Jo",
    email: "email-invalido",
    senha: "123",
    idade: 16
}));