<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Remarque extends Model
{
    use HasFactory;
    protected $fillable = ["remarque", "prof_id"];

    public function prof()
    {
        return $this->belongsTo(Professeur::class, "prof_id");
    }
}
