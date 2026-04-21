<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\MeetingController;
use App\Http\Controllers\LocationController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\ShiftController;
use App\Http\Controllers\SRequestController;
use App\Http\Controllers\ScheduleController;
use App\Http\Controllers\SDetailController;
use App\Http\Controllers\SUserController;

Route::get("/check", function (Request $request) {
    return "OK";
});

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);


Route::middleware('auth:sanctum')->group(function () {
    Route::delete('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    Route::get('/users/count', [UserController::class, 'count']);

    // User
    Route::get('/users/datas', [UserController::class, 'index']);
    Route::delete('/users/{id}', [UserController::class, 'destroy']);
    Route::put('/users/{id}', [UserController::class, 'update']);
    Route::post('/users', [UserController::class, 'store']);

    //Project
    Route::get('/projects/datas', [ProjectController::class, 'index']);
    Route::delete('/projects/{id}', [ProjectController::class, 'destroy']);
    Route::put('/projects/{id}', [ProjectController::class, 'update']);
    Route::post('/projects', [ProjectController::class, 'store']);

    //Meeting
    Route::get('/meetings/datas', [MeetingController::class, 'index']);
    Route::delete('/meetings/{id}', [MeetingController::class, 'destroy']);
    Route::put('/meetings/{id}', [MeetingController::class, 'update']);
    Route::post('/meetings', [MeetingController::class, 'store']);

    //Location
    Route::get('/locations/datas', [LocationController::class, 'index']);
    Route::delete('/locations/{id}', [LocationController::class, 'destroy']);
    Route::put('/locations/{id}', [LocationController::class, 'update']);
    Route::post('/locations', [LocationController::class, 'store']);

    //Notification
    Route::get('/notifications/datas', [NotificationController::class, 'index']);
    Route::delete('/notifications/{id}', [NotificationController::class, 'destroy']);
    Route::put('/notifications/{id}', [NotificationController::class, 'update']);
    Route::post('/notifications', [NotificationController::class, 'store']);

    //Shift
    Route::get('/shifts/datas', [ShiftController::class, 'index']);
    Route::delete('/shifts/{id}', [ShiftController::class, 'destroy']);
    Route::put('/shifts/{id}', [ShiftController::class, 'update']);
    Route::post('/shifts', [ShiftController::class, 'store']);

    //SRequest
    Route::get('/srequests/datas', [SRequestController::class, 'index']);
    Route::delete('/srequests/{id}', [SRequestController::class, 'destroy']);
    Route::put('/srequests/{id}', [SRequestController::class, 'update']);
    Route::post('/srequests', [SRequestController::class, 'store']);

    //Schedule
    Route::get('/schedules/datas', [ScheduleController::class, 'index']);
    Route::delete('/schedules/{id}', [ScheduleController::class, 'destroy']);
    Route::put('/schedules/{id}', [ScheduleController::class, 'update']);
    Route::post('/schedules', [ScheduleController::class, 'store']);

    //Schedule User
    Route::get('/susers/datas', [SUserController::class, 'index']);
    Route::delete('/susers/{id}', [SUserController::class, 'destroy']);
    Route::put('/susers/{id}', [SUserController::class, 'update']);
    Route::post('/susers', [SUserController::class, 'store']);

    //SDetail
    Route::get('/sdetails', [SDetailController::class, 'index']);
    Route::post('/sdetails', [SDetailController::class,'store']);
    
});