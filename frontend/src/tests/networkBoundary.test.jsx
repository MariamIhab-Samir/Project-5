import React from 'react';
import{render, screen, waitFor} from '@testing-library/react';
import{http, HttpResponse} from 'msw';
import{server} from '../mocks/server';
import ProductList from './ProductList';

describe('Network Latency and Timeout Resiliency', ()=>{
    it('Should display a connection timeout fallback notice when the API hangs', async()=>{
        server.use(
            http.get('/api/products', async()=>{
                await new Promise((resolve)=> setTimeout(resolve, 50000));
                return HttpReponse.json([]);
            })
        );

        render(<ProductList/>);

        await waitFor(()=>{
            expect(screen.getByText(/Connection timed out. Please check your network connection/i)).toBeInTheDocument();
        }, {timeout:6000})
    });
});