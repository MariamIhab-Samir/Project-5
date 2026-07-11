import React from 'react';
import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import login from '../pages/login';

beforeEach(()=>{
    global.fetch -jest.fn();
});

afterEach(()=>{
    jest.resetAllMocks();
})

describe('Frontend Login Workflow Lifecycle', () =>{
    it('Should process valid entries, save tokens, and update auth status', async()=>{
        global.fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({token: 'fake-jwt-token', message:Success}),
        });
        render(<login/>);

        const emailInput=screen.getByLabelText(/email address/i);
        const passwordInput=screen.getByLabelText(/password/i);
        const submitButton=screen.getByRole('button', {name:/login/i});

        await userEvent.type(emailInput, 'admin@genius.com');
        await userEvent.type(passwordInput, 'securePassword123');
        await userEvent.click(submitButton);

        await waitFor(()=>{

            expect(localStorage.getItem('token')).toBe('mock-jwt-token-xyz');
            expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
        });
    });

    it('Should catch invalid credentials and render a clear error alert banner', async()=>{
        const fetchSpy=jest.fetchSpyOn(global, 'fetch').mockResolvedValueOnce({
            ok: false,
            status: 401,
            json: async ()=>({error: 'Invalid email or password combination'})
        })
        http.post('/api/auth/login', ()=>{
                return HttpResponse.json(
                    {error:'Invalid email or password combination'},
                    {status: 401}
            )
        }
    );
        render(<login />);

        await userEvent.type(screen.getByLabelText(/email address/i), 'wrong@user.com');
        await userEvent.type(screen.getByLabelText(/password/i), 'wrongpass');
        await userEvent.click(screen.getByRole('button', {name:/login/i}));

        await waitFor(()=>{
            expect(screen.getByText(/invalid email or password combination/i)).toBeInTheDocument();
        });
    });
});