<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Shift_Request;
use Illuminate\Support\Facades\Log;

class SRequestController extends Controller
{
    public function index()
    {
        $srequests = Shift_Request::all();
        return response()->json($srequests);
    }

    public function destroy($id)
    {
        try {
            $srequest = Shift_Request::findOrFail($id);
            Log::info('Deleting Request with ID: ' . $id);
            $srequest->delete();
            return response()->json(['message' => 'Request deleted successfully'], 200);
        } catch (\Exception $e) {
            Log::error('Error deleting Shift: ' . $e->getMessage());
            return response()->json(['message' => 'Error deleting Request'], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $srequest = Shift_Request::findOrFail($id);

            $srequest->approval = $request->input('approval');
            $srequest->user_id = $request->input('user_id');
            $srequest->shift_id = $request->input('shift_id');
            $srequest->reason = $request->input('reason');
            $srequest->is_temporary = $request->input('is_temporary');
            $srequest->start_date = $request->input('start_date');
            $srequest->end_date = $request->input('end_date');

            $srequest->save();

            return response()->json(['message' => 'SRequest updated successfully'], 200);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json(['message' => 'Srequest not found'], 404);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error SRequest: ' . $e->getMessage()], 500);
        }
    }
    
    public function store(Request $request)
    {
        try{
        $rules = [
            'approval' => 'required|string|in:pending,approved,rejected',
            'user_id' => 'required|exists:users,id',
            'shift_id' => 'required|exists:shifts,id',
            'reason'=> 'required|string|max:255',
            'is_temporary'=> 'required|string',
            'start_date'=> 'required|date',
            'end_date'=> 'required|date',
        ];

        $data = $request->validate($rules);
        $srequest = Shift_Request::create($data);
        
        return response()->json($srequest, 201);
    } catch (ValidationException $ex) {
        Log::error($ex->getMessage());
        return response()->json(['errors' => $ex->errors()], 400);
    } catch (\Exception $e) {
        Log::error('Error creating srequest: ' . $e->getMessage());
        return response()->json(['message' => 'Error creating srequest: ' . $e->getMessage()], 500);
    }
    }
}
