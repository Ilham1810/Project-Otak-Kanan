<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Schedule_Detail;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class SDetailController extends Controller
{
    public function index(Request $request)
{
    try {
        // Validate the presence of 'schedule_id' parameter
        $request->validate([
            'schedule_id' => 'required|exists:schedules,id',
        ]);

        // Retrieve the schedule_id from the request
        $scheduleId = $request->input('schedule_id');

        // Fetch the schedule details for the given schedule_id
        $sdetails = Schedule_Detail::where('schedule_id', $scheduleId)->get();

        // Return the fetched records with a 200 status code
        return response()->json($sdetails, 200);
    } catch (ValidationException $ex) {
        Log::error($ex->getMessage());
        return response()->json(['errors' => $ex->errors()], 400);
    } catch (\Exception $e) {
        Log::error('Error fetching sdetails: ' . $e->getMessage());
        return response()->json(['message' => 'Error fetching sdetails: ' . $e->getMessage()], 500);
    }
}

public function store(Request $request)
{
    try {
        // Define validation rules
        $rules = [
            'data' => 'required|array',
            'data.*.schedule_id' => 'required|exists:schedules,id',
            'data.*.status_id' => 'required|exists:shifts,id',
            'data.*.date' => 'required|date',
        ];

        // Validate the request data
        $validatedData = $request->validate($rules);

        // Create schedule details
        $sdetails = [];
        foreach ($validatedData['data'] as $data) {
            $sdetail = Schedule_Detail::create($data);
            $sdetails[] = $sdetail->load('schedule_status'); // Load the relationship
        }

        // Convert array to a collection for mapping
        $sdetailsCollection = collect($sdetails);

        // Return the created records with a 201 status code
        return response()->json($sdetailsCollection->map(function ($sdetail) {
            return [
                'id' => $sdetail->id,
                'schedule_id' => $sdetail->schedule_id,
                'status' => $sdetail->status_name, // Use the accessor for status name
                'date' => $sdetail->date,
            ];
        }), 201);
    } catch (ValidationException $ex) {
        Log::error($ex->getMessage());
        return response()->json(['errors' => $ex->errors()], 400);
    } catch (\Exception $e) {
        Log::error('Error creating sdetails: ' . $e->getMessage());
        return response()->json(['message' => 'Error creating sdetails: ' . $e->getMessage()], 500);
    }
}




}
