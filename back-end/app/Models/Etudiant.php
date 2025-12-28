<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Etudiant extends Model
{
    use HasFactory;

    protected $fillable = ["filier", "user_id"];

    public function user()
    {
        return $this->belongsTo(Userp::class, "user_id");
    }

    public function stage()
    {
        return $this->hasOne(Stage::class, "etudiant_id");
    }

    public function rapport()
    {
        return $this->hasOne(Rapport::class, "etudiant_id");
    }
}
