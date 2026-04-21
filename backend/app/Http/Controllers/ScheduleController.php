<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Schedule;
use Illuminate\Support\Facades\Log;

class ScheduleController extends Controller
{
    public function index()
    {
        $schedules = Schedule::all();
        return response()->json($schedules);
    }

    public function destroy($id)
    {
        try {
            $schedule = Schedule::findOrFail($id);
            Log::info('Deleting Schedule with ID: ' . $id);
            $schedule->delete();
            return response()->json(['message' => 'Schedule deleted successfully'], 200);
        } catch (\Exception $e) {
            Log::error('Error deleting Schedule: ' . $e->getMessage());
            return response()->json(['message' => 'Error deleting Schedule'], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $schedule = Schedule::findOrFail($id);

            $schedule->name = $request->input('name');
            $schedule->effective_date = $request->input('effective_date');

            $schedule->save();

            return response()->json(['message' => 'Project updated successfully'], 200);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json(['message' => 'Project not found'], 404);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error updating project: ' . $e->getMessage()], 500);
        }
    }
    
    public function store(Request $request)
    {
        try{
        $rules = [
            'name' => 'required|string|max:255',
            'effective_date' => 'required|date_format:Y-m-d',
        ];

        $data = $request->validate($rules);
        $schedule = Schedule::create($data);
        
        return response()->json($schedule, 201);
    } catch (ValidationException $ex) {
        Log::error($ex->getMessage());
        return response()->json(['errors' => $ex->errors()], 400);
    } catch (\Exception $e) {
        Log::error('Error creating project: ' . $e->getMessage());
        return response()->json(['message' => 'Error creating project: ' . $e->getMessage()], 500);
    }
    }
}
