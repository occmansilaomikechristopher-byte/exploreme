u<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AnimalsController;
use App\Http\Controllers\TypesController;
use App\Models\types;

Route::apiResource('animals',AnimalsController::class)->only(['index',
  'store'
]);

Route::apiResource('types',TypesController::class)->only(['index',
  'store'
]);