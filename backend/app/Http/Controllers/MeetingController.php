<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Meeting;
use App\Models\Meeting_Participant;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class MeetingController extends Controller
{
    public function index()
    {
        $meetings = Meeting::with(['project', 'participants.user'])->get();
        return response()->json($meetings);
    }

    public function destroy($id)
    {
        try {
            $meeting = Meeting::findOrFail($id);
            Log::info('Deleting meeting with ID: ' . $id);
            $meeting->delete();
            return response()->json(['message' => 'Meeting deleted successfully'], 200);
        } catch (\Exception $e) {
            // Log the exception message
            Log::error('Error deleting user: ' . $e->getMessage());
            return response()->json(['message' => 'Error deleting user'], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $meeting = Meeting::findOrFail($id);

            $meeting->title = $request->input('title');
            $meeting->description = $request->input('description');
            $meeting->date = $request->input('date');
            $meeting->project_meeting = $request->input('project_meeting');
            $meeting->type = $request->input('type');
            $meeting->url = $request->input('url');
            $meeting->place = $request->input('place');

            $meeting->save();

            return response()->json(['message' => 'User updated successfully'], 200);
        } catch (ModelNotFoundException $e) {
            return response()->json(['message' => 'User not found'], 404);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error updating user: ' . $e->getMessage()], 500);
        }
    }
    
    public function store(Request $request)
    {   
        try{
            $rules = [
                'title' => 'required|string|max:255',
                'description' => 'nullable|string',
                'date' => 'required|date',
                'project_meeting' => 'nullable|exists:projects,id',
                'type' => 'required|string|in:offline,online',
                'url' => 'nullable|string',
                'place' => 'nullable|string',
                'participant_id' => 'required|string',
            ];
    
            $data = $request->validate($rules);
            Log::info("Success validate");
    
            $meeting = Meeting::create($data);
            Log::info("Project created");
    
            foreach(explode(',', $data['participant_id']) as $id){
                Log::info("Inserting $id");
                Meeting_Participant::create([
                    'meeting_id' => $meeting->id,
                    'user_id' => $id
                ]);
            }
    
            Log::info("Success All");
            return response()->json($meeting, 201);
        }
        catch (ValidationException $ex) {
            Log::error($ex->getMessage());
            return response()->json(['errors' => $ex->errors()], 400);
        } catch (\Exception $e) {
            Log::error('Error creating meeting: ' . $e->getMessage());
            return response()->json(['message' => 'Error creating meeting: ' . $e->getMessage()], 500);
        }
    }
}
