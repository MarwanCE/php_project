<?php

namespace App\Http\Controllers;

use Illuminate\Contracts\View\View;

// use Illuminate\Http\Request;

class testController extends Controller
{
    public function showPage(): View
    {
        return view("view");
    }
}
