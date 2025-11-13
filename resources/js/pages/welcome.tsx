import MainLayout from '@/layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <MainLayout titleName="home">
            <div className="container">
                <Head title="Welcome"></Head>
                <h1>Hello</h1>
                <Link href="/posts/name">posts link</Link>
            </div>
        </MainLayout>
    );
}
