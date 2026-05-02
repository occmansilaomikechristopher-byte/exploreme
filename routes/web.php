<?php

use Illuminate\Support\Facades\Route;

// Render the React-enabled Blade page.
Route::get('/', function () {
	return view('react');
})->withoutMiddleware(['web']);

Route::view('/about', 'react')->withoutMiddleware(['web']);
Route::view('/portfolio', 'react')->withoutMiddleware(['web']);
Route::view('/contact', 'react')->withoutMiddleware(['web']);

