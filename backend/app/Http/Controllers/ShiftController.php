<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Shift;
use Illuminate\Support\Facades\Log;

class ShiftController extends Controller
{
    public function index()
    {
        $shifts = Shift::all();
        return response()->json($shifts);
    }

    public function destroy($id)
    {
        try {
            $shift = Shift::findOrFail($id);
            Log::info('Deleting Shift with ID: ' . $id);
            $shift->delete();
            return response()->json(['message' => 'Shift deleted successfully'], 200);
        } catch (\Exception $e) {
            Log::error('Error deleting Shift: ' . $e->getMessage());
            return response()->json(['message' => 'Error deleting Shift'], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $shift = Shift::findOrFail($id);

            $shift->name = $request->input('name');
            $shift->start_hour = $request->input('start_hour');
            $shift->end_hour = $request->input('end_hour');

            $shift->save();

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
            'start_hour' => 'required|date_format:H:i:s',
            'end_hour' => 'required|date_format:H:i:s',
        ];

        $data = $request->validate($rules);
        $shift = Shift::create($data);
        
        return response()->json($shift, 201);
    } catch (ValidationException $ex) {
        Log::error($ex->getMessage());
        return response()->json(['errors' => $ex->errors()], 400);
    } catch (\Exception $e) {
        Log::error('Error creating project: ' . $e->getMessage());
        return response()->json(['message' => 'Error creating project: ' . $e->getMessage()], 500);
    }
    }
}
