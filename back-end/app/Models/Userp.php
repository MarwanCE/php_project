<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @method static create(array $array)
 */
class Userp extends Model
{
    use HasFactory;

    protected $table = "user_ps";
    protected $fillable = ["name", "lastName", "email", "password", "type"];

    public function etudiant()
    {
        return $this->hasOne(Etudiant::class, "user_id");
    }

    public function professeur()
    {
        return $this->hasOne(Professeur::class, "user_id");
    }
}
