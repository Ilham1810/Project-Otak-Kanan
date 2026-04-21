<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Location;
use Illuminate\Support\Facades\Log;

class LocationController extends Controller
{
    public function index()
    {
        $loactions = Location::all();
        return response()->json($loactions);
    }

    public function destroy($id)
    {
        try {
            $location = location::findOrFail($id);
            Log::info('Deleting location with ID: ' . $id);
            $location->delete();
            return response()->json(['message' => 'location deleted successfully'], 200);
        } catch (\Exception $e) {
            Log::error('Error deleting location: ' . $e->getMessage());
            return response()->json(['message' => 'Error deleting Location'], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $location = location::findOrFail($id);

            $location->office_name = $request->input('office_name');
            $location->latitude = $request->input('latitude');
            $location->longtitude = $request->input('longtitude');

            $location->save();

            return response()->json(['message' => 'Location updated successfully'], 200);
        } catch (ModelNotFoundException $e) {
            return response()->json(['message' => 'Location not found'], 404);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error updating Location: ' . $e->getMessage()], 500);
        }
    }
    
    public function store(Request $request)
    {
        $rules = [
            'office_name' => 'required|string|max:255',
            'latitude' => 'required|string|max:255',
            'longtitude' => 'required|string|max:255',
        ];

        $data = $request->validate($rules);
        $location = location::create($data);
        return response()->json($location, 201);
    }
}
