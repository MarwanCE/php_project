<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Stage extends Model
{
    use HasFactory;

    protected $fillable = ["file_path", "etudiant_id"];

    public function etud()
    {
        return $this->belongsTo(Etudiant::class, "etudiant_id");
    }
}
