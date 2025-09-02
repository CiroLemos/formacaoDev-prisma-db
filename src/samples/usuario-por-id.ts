import RepositorioUsuario from "../db/repositorio-usuario"

async function executar() {
    
    const repo = new RepositorioUsuario()
    const usuario = await repo.buscarPorId(1)
    console.log(usuario)
}

executar()