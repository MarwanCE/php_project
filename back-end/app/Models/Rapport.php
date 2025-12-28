<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Rapport extends Model
{
    use HasFactory;

    protected $fillable = ["filer", "etudiant_id"];

    public function etud()
    {
        return $this->belongsTo(Etudiant::class, "etudiant_id");
    }
}
