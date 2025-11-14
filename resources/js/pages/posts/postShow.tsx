import MainLayout from '@/layouts/MainLayout';
import { usePage } from '@inertiajs/react';
import PostForm from './postForm';
import CategoryList from '@/pages/features/catergory/CategoryList';

function postShow({posts: post, categories}: any) {
    const { url } = usePage();
    console.log(categories)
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
