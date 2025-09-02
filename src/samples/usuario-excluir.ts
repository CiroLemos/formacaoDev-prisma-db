import RepositorioUsuario from "../db/repositorio-usuario"

async function executar() {
    
    const repo = new RepositorioUsuario()
    await repo.excluirUsuario(3)
    console.log('Usuário excluído com sucesso!')

    const usuarios = await repo.buscarTodosUsuarios()
    console.log(usuarios)
    
}

executar()