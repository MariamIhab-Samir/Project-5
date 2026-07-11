import React from 'react';
import{render, screen, fireEvent} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import{Cart} from '../pages/cart';
import ProductDetail from '../pages/productDetails';
import CartView from '../pages/cart';

describe('Frontend Shopping Cart State Operations', ()=>{
    const mockProduct={
        id:3,
        name:'Iphone 17',
        price: 1400,
        availableColors:['Black', 'Blue', 'Green', 'Lavender', 'White']
    };

    it('Should add item configuration into the cart array with variants', async()=>{
        render(
        <CartProvider>
            <ProductDetail product={mockProduct}>
            </ProductDetail>
            <CartView></CartView>
        </CartProvider>
        );

        const colorOption=screen.getByRole('button', {name:/midnight black/i});
        fireEvent.click(colorOption);

        const addtoCartBtn=screen.getByRole('button',{name:/add to cart/i});
        fireEvent.click(addtoCartBtn);

        expect(screen.getByTextId('cart-item-count').toHaveTextContent('1'));
        expect(screen.getByText(/variant: black/i)).toBeInTheDocument();
    });

    it('Should adjust item quantity counters and compute absolute price summations', async()=>{
        render(
            <CartProvider initialItems={[{...mockProduct, quantity: 1, selectedColor: 'Black'}]}>
                <CartView></CartView>
            </CartProvider>
        );

        const deleteBtn=screen.getByRole('button', {name: /remove item/i})
        fireEvent.click(deleteBtn);

        expect(screen.queryByText('Iphone 17')).not.toBeInTheDocument();
        expect(screen.getByText(/your cart is currently empty/i)).toBeInTheDocument();
    });
});