import Navbar from '@/navigation/Navbar';
import { Head } from '@inertiajs/react';
import { ReactNode } from 'react';

interface MainLayoutProps {
    titleName: string;
    children: ReactNode;
}

const MainLayout = ({ titleName="Welcome", children }: MainLayoutProps) => {
    return (
        <main>
            <Head title={titleName}></Head>
            <Navbar />
            {children}
        </main>
    );
};

export default MainLayout;
