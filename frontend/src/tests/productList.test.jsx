import React from 'react';
import{render,screen,waitFor} from '@testing-library/react';
import{http, HttpResponse} from 'msw';
import{server} from '../mocks/server';
import ProductList from './ProductList';

describe('Frontend Product Catalog Lifecycle', ()=>{
    it('Should map product collection arrays directly into the interface layout', async()=>{
        render(<ProductList/>);

        const itemAlpha=await screen.findByText(/product alpha/i);
        const itemBeta=await screen.findByText(/no product available right now/i).not.toBeInTheDocument();
    });

    it('Should render a fallback empty container state if the catalog array is empty', async()=>{
        server.use(
            http.get('/api/products', ()=>{
                return HttpResponse.json([], {status:200});
            })
        );

        render(<ProductList/>);

        await waitFor(()=>{
            expect(screen.getByText(/no products available right now/i)).toBeInTheDocument();
        });
    });

    it('Should render a graceful error notification during backend service failure', async()=>{
        server.use(
            http.get('/api/products', ()=>{
                return new HttpResponse(null,{status:500});
            })
        );
        render(<ProductList/>);

        await waitFor(()=>{
            expect(screen.getByText(/failed to load product catalog/i)).toBeInTheDocument();
        })
    })
})