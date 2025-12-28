<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Professeur extends Model
{
    use HasFactory;

    protected $fillable = ["role", "user_id"];

    public function user()
    {
        return $this->belongsTo(Userp::class, "user_id");
    }

    public function remarque()
    {
        return $this->hasMany(Remarque::class, "prof_id");
    }
}
