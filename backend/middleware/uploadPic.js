const multer=require('multer');
const path=require('path');
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null, 'uploads/products/');
    },
    filename:(req,file,cb)=>{
        const uniqueSuffix=Date.now()+'-'+Math.round(Math.random*1E9);
        cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`)
    }
});

const fileFilter=(req,file,cb)=>{
    const allowedExtensions=/jpeg|jpg|png|webp/;
    const extname=allowedExtensions.test(path.extname(file.originalname).toLowerCase());
    const mimetype=allowedExtensions.test(file.mimetype);

    if (extname && mimetype){
        return cb(null, true);
    }
    cb(newError('Invalid file type. Only JPEG, JPG, PNG and WEBP formats are allowed.'));
};

const upload = multer({
    storage: storage,
    limits:{fileSize: 5*1024*1024},
    fileFilter: fileFilter
});

const handleCreateProduct = async (req, res)=>{
    try{
        if(!req.file){
            return res.status(400).json({error:'Product image is required.'});
        }

        const {name, price, description}=req.body;
        const imagePath=req.file.path;

        return res.status(201).json({
            success: true,
            message: 'Product uploaded successfully',
            imagePath
        });
    } catch (error){
        return res.status(500).json({error:'Internal server product register error.'})
    }
}

module.exports={
    upload, 
    handleCreateProduct
};