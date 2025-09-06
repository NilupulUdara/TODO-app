<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    public function login(Request $request)
{
    $request->validate([
        'email' => 'required|string|email',
        'password' => 'required|string',
    ]);

    if (!Auth::attempt($request->only('email', 'password'))) {
        return response()->json(['message' => 'Invalid login credentials'], 401);
    }

    $user = Auth::user();    

    // $token = $user->createToken('token-name')->plainTextToken;

    // return response()->json(['token' => 'sdsdsfdsds', 'user' => $user], 200);
}

 public function Register(Request $request){
        $user=$request->validate([
            'name'=>["required","string"],
            'email'=>["required","string"],
            'password'=>["required","string"]
        ]);
        User::create($user);
    }

}
