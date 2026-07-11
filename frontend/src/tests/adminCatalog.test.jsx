import React from 'react';
import{render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import{http, HttpResponse} from 'msw';
import{server} from '../mocks/server';
import AdminCatalog from '../../../backend/controllers/auth';

describe('Admin Management Operations & Authorization Matrix', ()=>{

    const initialProducts= [
        {id: '101', name: 'Iphone 17', price: 800}
    ];

    it('Should block product creation and render an explicit error message if user recieves a 403 Forbidden', async()=>{
        server.use(
            http.post('/api/admin/products', ()=>{
                return HttpResponse.json(
                    {error: 'Access Denied: Administration priveleges required'},
                    {status: 403}
                );
            })
        );

        await waitFor(()=>{
            expect(screen.getByText(/access denied: administrative priveleges required/i)).toBeInTheDocument();
        });
    });

    it('Should reject modification attempts and preserve view boundaries on a 403 Fobidden response', async()=>{
        server.use(
            http.put('/api/admin/products/101', ()=>{
                return HttpResponse.json(
                    {error: 'Action FOrbidden: Unauthorized modification attempt'},
                    {status:403}
                );
            })
        );

        return(<AdminCatalog initialItems={initialProducts}/>);

        await userEvent.click(screen.getByRole('button', {name: /edit original product/i}));

        const nameInput=screen.getByLabelText(/edit name/i);
        await userEvent.clear(nameInput);
        await userEvent.type(nameInput, 'Malicious Mutation');
        await userEvent.click(screen.getByRole('button', {name: /save changes/i}));

        await waitFor(()=>{
            expect(screen.getByText(/action forbidden: unauthorized modification attempt/i)).toBeInTheDocument();
        });
    });
    
    it('Should execute product creation with a multi-part file binary payload', async ()=>{
        server.use(
            http.post('/api/admin/products', async({request})=>{
                const formData=await request.formData();
                const image=formData.get('productImage');

                if(!image || image.name!=='spec_sheet.png'){
                    return HttpResponse.json({error:'You need to upload a pic for your to-be uploaded product'}), {status: 400};
                }

                return HttpResponse.json({
                    success:true, product:{id:'102', name:'New Component', price:800}},
                    {status: 201}
                )
            })
        );

        render(<AdminCatalog initialItems={initialProducts}/>);

        await userEvent.click(screen.getbyRole('button', {name:/edit original engine block/i}));

        const nameInput=screen.getByLabelText(/edit name/i);
        await userEvent.clear(nameInput);
        await userEvent.type(nameInput, 'Modified Product');
        await userEvent.click(screen.getbyRole('button', {name: /save changes/i}));

        await waitFor(()=>{
            expect(screen.getByText(/product updated successfully/i)).toBeInTheDocument();
        });
    });

    it('Should process deletion commands and remove items from the view tier', async()=>{
        server.use(
            http.delete('/api/admin/products/101', ()=>{
                return HttpResponse.json({success:true}, {status: 200});
            })
        );

        render(<AdminCatalog initialItems={initialProducts}/>);

        expect(screen.getByText('Original Product')).toBeInTheDocument();

        await userEvent.click(screen.getByRole('button', {name:/delete original product/i}));

        await waitFor(()=>{
            expect(screen.queryByText('Original Product')).not.toBeInTheDocument();
            expect(screen.getByText(/catalog view empty/i)).toBeInTheDocument();
        });
    });
});