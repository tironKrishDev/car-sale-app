<?php

namespace App\Http\Controllers;

use App\Http\Requests\PostRequest;
use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::orderBy("created_at", "desc")->paginate(10);

        // $name = Post::all()->first();
        // $name = Post::find(22);
        // $name = Post::findOrFail(22);

        // dd($name);

        return Inertia::render('posts/postList', [
            'posts' => $posts
        ]);
    }

    public function create(Post $post)
    {

        return Inertia::render('posts/postShow');
    }


    public function store(PostRequest $request)
    {
        $post = Post::create($request->validated());
        return redirect()->back();
    }
}
