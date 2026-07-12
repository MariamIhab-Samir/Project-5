const { PrismaClient } = require('@prisma/client');
const activityLogModel = require('../config/activityLog');

const prisma = new PrismaClient();

// Internal verification to cross-check security token role assignments
const verifyAdminRole = (req, res) => {
  if (!req.user || req.user.role !== 'ADMIN') {
    res.status(403).json({ error: 'Forbidden. Administrative authorization required.' });
    return false;
  }
  return true;
};

const adminAddProduct = async (req, res) => {
  try {
    if (!verifyAdminRole(req, res)) return;

    const { name, description, price, stock } = req.body;
    if (!name || price === undefined || stock === undefined) {
      return res.status(400).json({ error: 'Missing required parameters: name, price, and stock.' });
    }
    if(!req.file){
      return res.statu(400).json({error: 'Product image is required.'})
    }

    const newProduct = await prisma.product.create({
      data: { name,
        description: description || null, 
        price: parseFloat(price), 
        stock: parseInt(stock, 10),
        category: category || undefined,
        discount: discount !== undefined ? parseInt(discount, 10): undefined,
        image: req.file.path
      }
    });

    activityLogModel.create({
      action: 'ADMIN_PRODUCT_CREATED',
      status: 'SUCCESS',
      details: { adminId: req.user.userId, productId: newProduct.id }
    }).catch(err => console.error('Log bypass:', err));

    return res.status(201).json({ success: true, product: newProduct });
  } catch (error) {
    console.error('Admin add product error:', error);
    return res.status(500).json({ error: 'Internal server error while creating product.' });
  }
};

const adminEditProduct = async (req, res) => {
  try {

    const id=parseInt(req.params.id, 10);

    const targetProduct = await prisma.product.findUnique({
      where:{id}
    });

    if (!verifyAdminRole(req, res)) return;

    const { name, description, price, stock, category, discount } = req.body;
    if (!targetProduct) {
      return res.status(404).json({ error: 'Target product not found.' });
    }

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name: name || undefined,
        description: description !== undefined ? description : undefined,
        price: price !== undefined ? parseFloat(price) : undefined,
        stock: stock !== undefined ? parseInt(stock, 10) : undefined,
        category: category || undefined,
        discount: discount !== undefined ? parseInt(discount, 10): undefined,
        image: req.file ? req.file.path : undefined
      }
    });

    activityLogModel.create({
      action: 'ADMIN_PRODUCT_UPDATED',
      status: 'SUCCESS',
      details: { adminId: req.user.userId, productId: id }
    }).catch(err => console.error('Log bypass:', err));

    return res.status(200).json({ success: true, product: updatedProduct });
  } catch (error) {
    console.error('Admin edit product error:', error);
    return res.status(500).json({ error: 'Internal server error while modifying product.' });
  }
};

const adminDeleteProduct = async (req, res) => {
  try {

    if (!verifyAdminRole(req, res)) return;

    const id=parseInt(req.params.id, 10);

    const targetProduct = await prisma.product.findUnique({ where: { id } });
    if (!targetProduct) {
      return res.status(404).json({ error: 'Target product not found.' });
    }

    await prisma.product.delete({ where: { id } });

    activityLogModel.create({
      action: 'ADMIN_PRODUCT_DELETED',
      status: 'SUCCESS',
      details: { adminId: req.user.userId, productId: id }
    }).catch(err => console.error('Log bypass:', err));

    return res.status(200).json({ success: true, message: 'Product deleted successfully.' });
  } catch (error) {
    console.error('Admin delete product error:', error);
    return res.status(500).json({ error: 'Internal server error while deleting product.' });
  }
};

module.exports={
  adminAddProduct,
  adminEditProduct,
  adminDeleteProduct
}