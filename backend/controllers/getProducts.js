const {PrismaClient}=require('@prisma/client');
const prisma = new PrismaClient();

const getProducts = async (req, res)=>{
    try{
        const products = await prisma.product.findMany();
        return res.status(200).json(products);
    }catch(error){
        console.error('Fetch products failure:', error);
        return res.status(500).json({error:'Internal server error while fetching products.'})
    }
};

module.exports={getProducts};