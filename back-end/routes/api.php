<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\checkController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post("/register", [checkController::class, "register"]); // adding students to the database
// Route::post("/logina", [checkController::class, "loginA"]); // i check admins locally
Route::post("/logins", [checkController::class, "loginS"]); // route to check if students exists in the data base
Route::post("/loginp", [checkController::class, "loginP"]); // route to check professors name and pass if they exists in the database
Route::post("/find", [checkController::class, "find"]); // find the user
Route::post("/upload", [checkController::class, "upload"]); // uploading the files
Route::post("/result", [checkController::class, "result"]); // uploading the files



// note
// req failed can be a result of a typo, be carefull
