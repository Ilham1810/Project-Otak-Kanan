<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Project;
use App\Models\Project_User;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::all();
        return response()->json($projects);
    }

    public function destroy($id)
    {
        try {
            $project = Project::findOrFail($id);
            Log::info('Deleting project with ID: ' . $id);
            $project->delete();
            return response()->json(['message' => 'Project deleted successfully'], 200);
        } catch (\Exception $e) {
            // Log the exception message
            Log::error('Error deleting user: ' . $e->getMessage());
            return response()->json(['message' => 'Error deleting user'], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $project = Project::findOrFail($id);

            $rules = [
                'project_name' => 'required|string|max:255',
                'project_description' => 'nullable|string',
                'deadline' => 'required|date',
                'point' => 'required|integer',
                'status' => 'required|string|in:planing,ongoing,done',
                'author_id' => 'required|exists:users,id',
                'member_id' => 'nullable|string'
            ];

            $data = $request->validate($rules);

            $project->project_name = $data['project_name'];
            $project->project_description = $data['project_description'];
            $project->deadline = $data['deadline'];
            $project->point = $data['point'];
            $project->status = $data['status'];
            $project->author_id = $data['author_id'];
            $project->save();

            // Handle project members
            if (!empty($data['member_id'])) {
                // Convert member_id string back to an array
                $memberIds = explode(',', $data['member_id']);
                
                // Delete existing project-user relationships
                Project_User::where('project_id', $project->id)->delete();

                // Create new project-user relationships
                foreach ($memberIds as $memberId) {
                    Project_User::create([
                        'project_id' => $project->id,
                        'user_id' => $memberId
                    ]);
                }
            }

            return response()->json(['message' => 'Project updated successfully'], 200);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json(['message' => 'Project not found'], 404);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->errors()], 400);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error updating project: ' . $e->getMessage()], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            $rules = [
                'project_name' => 'required|string|max:255',
                'project_description' => 'nullable|string',
                'deadline' => 'nullable|date',
                'point' => 'nullable|integer',
                'status' => 'required|string|in:planing,ongoing,done',
                'author_id' => 'required|exists:users,id',
                'member_id' => 'required|string'
            ];
    
            // Validate the request data
            $data = $request->validate($rules);
    
            Log::info("Success validate");
            // Create the project
            $project = Project::create($data);

            Log::info("Project created");
    
            foreach(explode(',', $data['member_id']) as $id){
                Log::info("Inserting $id");
                Project_User::create([
                    'project_id' => $project->id,
                    'user_id' => $id
                ]);
            }
    
            Log::info("Success All");
            // Return a response with the created project
            return response()->json($project, 201);
        } catch (ValidationException $ex) {
            Log::error($ex->getMessage());
            return response()->json(['errors' => $ex->errors()], 400);
        } catch (\Exception $e) {
            Log::error('Error creating project: ' . $e->getMessage());
            return response()->json(['message' => 'Error creating project: ' . $e->getMessage()], 500);
        }
    }
}
