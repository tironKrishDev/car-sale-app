<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Catergory extends Model
{


    protected $fillable = [
        'name',
        'slug',
        'description',
        'parent_id', // optional, if you want parent-child categories
    ];

    // public function posts()
    // {
    //     return $this->hasMany(Post::class);
    // }
}
