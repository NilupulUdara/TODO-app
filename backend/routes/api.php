<?php

use App\Http\Controllers\PostController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::resource('/posts', PostController::class);
Route::post('/register',[ UserController::class, 'Register']);
Route::post('/login',[ UserController::class, 'login']);