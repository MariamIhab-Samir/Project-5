const {PrismaClient}=require('@prisma/client');
const prisma= new PrismaClient();

async function main(){
    console.log('Starting database seeding sequence...');

    await prisma.user.deleteMany({});
    console.log('Existing user tables cleared');

    const user1=await prisma.user.create({
        data:{
            email:'admin@lionera.com',
            password:'secure_hashed_password',
            name: 'Admin_name',
            age: 17,
            gender: 'female',
            role: 'ADMIN'
        },
    });

    const user2 = await prisma.user.create({
        data:{
            email:'testuser@lionera.com',
            password:'user_password',
            name: 'Tester_name',
            age: 15,
            gender: 'male',
            role: 'USER'
        },
    });

    console.log('Database successfully seeded. Created users:')
    console.log(` - ${user1.email} (${user1.name})`);
    console.log(`  - ${user2.email} (${user2.name})`)
}

main()
    .catch((error)=>{
        console.error(`Critical error encountered during database seed:`, error);
        process.exit(1);
    })
    .finally(async()=>{
        await prisma.$disconnect();
        console.log('Prisma database client connection closed safely')
    })