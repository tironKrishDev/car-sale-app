import Table from '@/components/table/Table';
import Button from '@/components/ui/buttons/primary';
import MainLayout from '@/layouts/MainLayout';
import { Link } from '@inertiajs/react';

function postList({posts}: any) {

    return (
        <MainLayout titleName="Post">
            <div className="container mt-4">
                <h2>Posts</h2>
                <Link href={'/posts/create'} className='btn btn-primary mb-3'>create post</Link>
                <ul>
                    {posts.data.map((list: any) => (
                        <li key={list.id}>
                            <a href="">{list.name} | {list.phone}</a>
                        </li>
                    ))}
                </ul>
            </div>

            <Table data={posts} />

        </MainLayout>
    );
}

export default postList;
