import CategoryList from '@/pages/features/catergory/CategoryList';
import { Form } from '@inertiajs/react';
import { useEffect } from 'react';

function PostForm({ post = null }) {
    return (
        <>
            <Form action="/posts" method="post">
                {({
                    errors,
                    hasErrors,
                    processing,
                    progress,
                    wasSuccessful,
                    recentlySuccessful,
                    setError,
                    clearErrors,
                    resetAndClearErrors,
                    defaults,
                    isDirty,
                    reset,
                    submit,
                }) => {
                    useEffect(() => {
                        if (wasSuccessful) {
                            reset();
                        }
                    }, [wasSuccessful]);

                    return (
                        <>
                            <div className="mb-3">
                                <input type="text" name="name" />
                                {errors.name && <div>{errors.name}</div>}
                            </div>

                            <div className="mb-3">
                                <input type="text" name="phone" />
                                {errors.phone && <div>{errors.phone}</div>}
                            </div>

                            <div className="mb-3">
                                <input type="text" name="email" />
                                {errors.email && <div>{errors.email}</div>}
                            </div>

                            <div className="mb-3">
                                <CategoryList />
                            </div>

                            <button type="submit" disabled={processing}>
                                {processing ? 'Creating...' : 'Create User'}
                            </button>

                            {recentlySuccessful && <div>User created successfully!</div>}
                        </>
                    );
                }}
            </Form>
        </>
    );
}

export default PostForm;
