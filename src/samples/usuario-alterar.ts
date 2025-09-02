import RepositorioUsuario from "../db/repositorio-usuario"
import {faker} from '@faker-js/faker'

async function executar() {
    
    const usuario = {
        id: 1,
        nome: faker.person.fullName(),
        email: faker.internet.email(),
        senha: faker.internet.password()
    }

    const repo = new RepositorioUsuario()
    await repo.salvar(usuario)
    console.log('Usuário salvo com sucesso!')
}

executar()