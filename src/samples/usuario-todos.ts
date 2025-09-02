import RepositorioUsuario from "../db/repositorio-usuario"

async function executar() {
    
    const repo = new RepositorioUsuario()
    const usuarios = await repo.buscarTodosUsuarios()
    console.log(usuarios)
}

executar()