import prisma from "."
import CreateAdminService from "../services/AdminServices/CreateAdminService"
import { AdminRole } from "@prisma/client";


async function main() {
    await CreateAdminService({
        email: "root@spin.com",
        name: "root",
        role: AdminRole.ADMIN,
        password: "rootuseratm"
    })
}


main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        await prisma.$disconnect()
        process.exit(1)
    })