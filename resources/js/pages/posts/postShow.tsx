import MainLayout from '@/layouts/MainLayout';
import { usePage } from '@inertiajs/react';
import PostForm from './postForm';

function postShow({posts: post}: any) {
    const { url } = usePage();
    return (
        <MainLayout titleName="Post create">
            <div className="container">
                <h1 className='my-4'>{url.split('/').join(' ')}</h1>

                <PostForm post={post} />
            </div>
        </MainLayout >
    );
}

export default postShow;
