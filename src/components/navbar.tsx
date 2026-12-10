import { NavbarClient } from './navbar-client';
import { getCurrentCustomer } from '@/actions/auth/auth';
import { LogoutButton } from './logout-button';

export async function Navbar() {
    const customer = await getCurrentCustomer();

    return (
        <NavbarClient customer={customer} />
    );
}
