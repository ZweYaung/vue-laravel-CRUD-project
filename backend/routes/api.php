<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ApiController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::middleware("auth:sanctum")->group(function(){
    Route::post("employee/add",[ApiController::class,"addEmployee"]);
    Route::get("employee/get",[ApiController::class,"getEmployeeData"]);
    Route::delete("employee/delete/{id}",[ApiController::class,"removeEmployee"]);
    Route::get("employee/edit/{id}",[ApiController::class,"editData"]);
    Route::post("employee/update/{id}",[ApiController::class,"updateData"]);
});
