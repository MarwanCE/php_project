<?php

namespace App\Http\Controllers;

use App\Models\Etudiant;
use App\Models\Professeur;
use App\Models\Rapport;
use App\Models\Userp;
use App\Models\Stage;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class checkController extends Controller
{
    // register part
    public function register(Request $request)
    {
        $request->validate([
            "name" => "required|string",
            "lastName" => "required|string",
            "type" => "required|string",
            "email" => "required|string|unique:user_ps,email",
            "password" => "required|string",
            "filier" => "required|string",
        ]);

        $user = Userp::create([
            "name" => $request->name,
            "lastName" => $request->lastName,
            "email" => $request->email,
            "password" => Hash::make($request->password),
            "type" => $request->type,
        ]);

        $user->etudiant()->create([
            "filier" => $request->filier,
        ]);

        return response()->json([
            "message" => "Student Added",
        ]);
    }

    public function loginS(Request $request)
    {
        $request->validate([
            "email" => "required|string|email",
            "password" => "required|string"
        ]);

        $user = Userp::where('email', $request->email)->first();


        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Check Your Email or Password'
            ], 401);
        }

        return response()->json([
            'message' => 'Login successful',
            'id' => $user->id
        ]);

        // $url = "http://127.0.0.1:8000/js/EspaceProf.html";

        // if ($user->type == "etudiant") {
        //     $url = "http://127.0.0.1:8000/js/espaceEtudient.html";
        // } else if ($user->type == "admin") {
        //     $url = "http://127.0.0.1:8000/js/index.html";
        // }

        // return response()->json([
        //     "redirect" => $url
        // ]);
    }

    public function loginP(Request $request)
    {
        $request->validate([
            "name" => "required|string",
            "password" => "required|string"
        ]);

        $user = Userp::where('name', $request->name)->first();

        if (!$user || !$pass = ($request->password === $user->password)) {
            return response()->json([
                'message' => 'Check Your Name or Password'
            ], 401);
        }

        return response()->json([
            'message' => 'Login successful',
            'type' => $user->type
        ]);

        // $url = "http://127.0.0.1:8000/js/EspaceProf.html";

        // if ($user->type == "etudiant") {
        //     $url = "http://127.0.0.1:8000/js/espaceEtudient.html";
        // } else if ($user->type == "admin") {
        //     $url = "http://127.0.0.1:8000/js/index.html";
        // }

        // return response()->json([
        //     "redirect" => $url
        // ]);
    }

    public function find(Request $req)
    {
        $user = Userp::where('id', $req->id)->first();

        if (!$user) {
            return response()->json([
                'message' => 'This id does not exists'
            ], 401);
        }

        return response()->json([
            'message' => 'Found successfully',
            'user' => $user,
            'filier' => $user->etudiant->filier
        ]);
    }

    public function upload(Request $req)
    {
        $req->validate([
            'stage' => 'required|file|mimes:pdf',
            'rapport' => 'required|file|mimes:pdf',
            'id' => 'required|exists:etudiants,id'
        ]);

        $etud = Etudiant::where('id', $req->id)->first();

        $stagePath = $req->file('stage')->store('stages');
        $rapportPath = $req->file('rapport')->store('rapports');

        Stage::create([
            'file_path' => $stagePath,
            'etudiant_id' => $etud->id
        ]);

        Rapport::create([
            'filer' => $rapportPath,
            'etudiant_id' => $etud->id
        ]);

        return response()->json([
            'message' => 'uploaded successfully',
        ]);
    }

    public function result(Request $req)
    {
        $req->validate([
            'id' => 'required|exists:professeurs,id'
        ]);

        $prof = Professeur::find($req->id);
        $remarque = $prof->remarque->pluck('remarque');

        return response()->json([
            'message' => 'uploaded successfully',
            'remarque' => $remarque
        ]);
    }
}
