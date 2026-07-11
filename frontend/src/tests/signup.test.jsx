import React from 'react';
import{render, screen, fireEvent, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Signup from '../pages/signup';

describe('Frontend Signup Component Verification', ()=>{
    beforeEach(()=>{
        render(<Signup/>)
    });

    it('Should complete a valid registration and flash a success state message', async()=>{
        await userEvent.type(screen.getByLabelText(/name/i), 'Mariam Fahim');
        await userEvent.type(screen.getByLabelText(/email/i), 'newuser@example.com');
        await userEvent.type(screen.getByLabelText('Password'), 'securePassword123');
        await userEvent.type(screen.getByLabelText(/age/i), '17');

        fireEvent.submit(screen.getByTestId('signup-button'));
        
        expect(await screen.findByText(/user registered successfully/i)).toBeInTheDocument();
        
    });

    it('Should surface a validation warning message when a short password is submitted', async()=>{
        await userEvent.type(screen.getByLabelText(/name/i), 'Mariam Fahim');
        await userEvent.type(screen.getByLabelText(/email/i), 'newuser@example.com');
        await userEvent.type(screen.getByLabelText('Password'), '123');
        await userEvent.type(screen.getByLabelText(/age/i), '17');

        fireEvent.click(screen.getByLabelText(/name/i).closest('form'));

        expect(await screen.findByText(/password must be at least 6 charcters/i)).toBeInTheDocument();
        
    });

    it('Should block user registration if the email submitted conflicts with an existing account', async()=>{
        await userEvent.type(screen.getByLabelText(/name/i), 'Mariam Fahim');
        await userEvent.type(screen.getByLabelText(/email/i), 'existing@example.com');
        await userEvent.type(screen.getByLabelText('Password'), 'securePassword123');
        await userEvent.type(screen.getByLabelText(/age/i), '17');

        fireEvent.click(screen.getByLabelText(/name/i).closest('form'));

        expect(await screen.findByText(/an account with this email already exists/i)).toBeInTheDocument();
    });

    it('Should block user registration if the age is less than 16', async()=>{
        await userEvent.type(screen.getByLabelText(/name/i), 'Mariam Fahim');
        await userEvent.type(screen.getByLabelText(/email/i), 'newuser@example.com');
        await userEvent.type(screen.getByLabelText('Password'), 'securePassword123');
        await userEvent.type(screen.getByLabelText(/age/i), '15');

        fireEvent.click(screen.getByLabelText(/name/i).closest('form'));

        expect(await screen.findByText(/registration blocked: minimum age requiremet not met/i)).toBeInTheDocument();
    });

    it('Should block user registration if the email submitted conflicts with the standard email format', async()=>{
        await userEvent.type(screen.getByLabelText(/name/i), 'Mariam Fahim');
        await userEvent.type(screen.getByLabelText(/email/i), 'not-an-email-format');
        await userEvent.type(screen.getByLabelText('Password'), 'securePassword123');
        await userEvent.type(screen.getByLabelText(/age/i), '17');

        fireEvent.click(screen.getByLabelText(/name/i).closest('form'));
        
        screen.debug();
        expect(await screen.findByText(/invalid email format/i)).toBeInTheDocument();
        
        
    });
});