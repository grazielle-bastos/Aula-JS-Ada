//Muito útil quando sua variável possui valores específicos

const permissoes = "aluno";

switch(permissoes) {
    case "aluno":
        console.log("Você pode visualizar as aulas.");
        break;
    case "professor":
        console.log("Você pode alterar as aulas e edicionar exercicios.");
        break;
    case "admin":
        console.log(" Você pode alterar tudo no sistema.");
        break;
    default:
        console.log(" Você precisa ser aluno, professor ou admin.");
        break;
}