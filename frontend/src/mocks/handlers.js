import{http, HttpResponse} from 'msw';
export const handlers=[
    http.post('/api/signup', async({request})=>{
        const{email, password}= await request.json();

        if(password.length<6){
            return HttpResponse.json({error:'Password must be at least 6 characters long'}, {status: 400});
        }
        if(email==='existing@example.com'){
            return HttpResponse.json({error:'An account with this email already exists'}, {status:400});
        }
        return HttpResponse.json({success:true, message:'User registered successfully'},{status:200});
    }),

    http.post('/api/auth/login', async({request})=>{
        const {email}=await request.json();
        if(email==='wrong@user.com'){
            return HttpResponse.json({error:'Invalid email or password combination.'}, {status:401});
        }
        return HttpResponse.json({token:'mock-jwt-token-xyz', role:'ADMIN'}, {status:200})
    }),

    http.post('/api/cart', async({request})=>{
        const{productId, color}=await request.json();
        const productaWithVariants=['101'];

        if(productsWithVariants.includes(productId)&&!color){
            return HttpResponse.json(
                {error:'This item requires you to specify a color variation'},
                {status:400}
            );
        }

        return HttpResponse.json(
            {success: true, message:'Item added to cart successfully'},
            {status:200}
        )
    }),

    http.post('/api/admin/products', async({request})=>{
        const authHeader=request.headers.get('Authorization');

        if(authHeader==='Bearer standard-user-token'){
            return HttpResponse.json({error:'Product image file asset is missing'}, {status:201});
        }
        return HttpResponse.json({success: true, message:'Product created'},{status:201})
    }),

    http.put('/api/admin/products/:id', async({request})=>{
        const authHeader=request.headers.get('Authorization');

        if(authHeader==='Bearer standard-user-token'){
            return HttpResponse.json({error:'Product name cannot be blank'}, {status:400})
        }

        const formData=await request.formData();
        if(!formData.get('productImage')){
            return HttpResponse.json({error:'Product image file asset is missing'}, {status:400});
        }
        return HttpResponse.json({success:true, message:'Product created'}, {status:201});
    }),

    http.put('/api/admin/products/:id', async({request})=>{
        const authHeader=request.headers.get('Authorization');

        if(authHeader==='Bearer standard-user-token'){
            return HttpResponse.json({error:'Access denied: Administrative priveleges required.'}, {status:403});
        }

        const {name}=await request.json();
        if(!name){
            return HttpResponse.json({error:'Product name cannot be blank'}, {status:400});
        }
        
        return HttpResponse.json({success:true, message:'Product updated successfully'}, {status:200});
    }),

    http.delete('/api/admin/products/:id', ({request})=>{
        const authHeader=request.headers.get('Authorization');

        if(authHeader==='Bearer standard-user-token'){
            return HttpResponse.json({error: 'Action Forbidden: Unauthorized deletion attempt'}, {status:403});
        }

        return HttpResponse.json({success:true, message:'Product deleted from database'}, {status:200})
    })
]