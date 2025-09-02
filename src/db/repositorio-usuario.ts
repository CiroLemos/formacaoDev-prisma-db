import { PrismaClient } from "@prisma/client";

export default class RepositorioUsuario {
    private db: PrismaClient

    constructor() {
        this.db = new PrismaClient()
    }

    async salvar(usuario: any): Promise<any> {
        return this.db.usuario.upsert({
            where: { id: usuario.id ?? -1  },
            update: usuario,
            create: usuario
        })
    }

    async buscarPorId(id: number): Promise<any> {
        return this.db.usuario.findUnique({
            where: {id}
        })
    }

    async buscarTodosUsuarios(): Promise<any> {
        return this.db.usuario.findMany()
    }

    async excluirUsuario(id: number): Promise<any> {
        return this.db.usuario.delete({
            where: {id}
        })
    }
}