import { redirect } from 'next/navigation';

type SocialCallbackPageProps = {
    searchParams: Promise<{
        success?: string;
        message?: string;
    }>;
};

export default async function SocialCallbackPage({ searchParams }: SocialCallbackPageProps) {
    const { success, message } = await searchParams;

    if (success === 'true') {
        redirect('/');
    }

    const errorMessage = message || 'Google authentication failed';
    redirect(`/auth/sign-in?error=${encodeURIComponent(errorMessage)}`);
}
