<?php
namespace App\Http\Controllers;

use App\Models\Schedule_User;
use App\Models\User;
use Illuminate\Http\Request;
use Log;

class SUserController extends Controller
{
    public function index()
    {
        
        $users = User::leftJoin('schedule_users', 'users.id', '=', 'schedule_users.user_id')
                    ->select('users.id', 'schedule_users.schedule_id')
                    ->get();

        $result = $users->map(function($user) {
            return [
                'user_id' => $user->id,
                'schedule_id' => $user->schedule_id
            ];
        });

        return response()->json($result);
    }

    public function destroy($id)
    {
        try {
            $scheUser = Schedule_User::findOrFail($id);
            Log::info('Deleting Schedule_User with ID: ' . $id);
            $scheUser->delete();
            return response()->json(['message' => 'Schedule_User deleted successfully'], 200);
        } catch (\Exception $e) {
            Log::error('Error deleting schedule: ' . $e->getMessage());
            return response()->json(['message' => 'Error deleting schedule'], 500);
        }
    }

    public function update(Request $request, $id)
{
    try {
        $rules = [
            'user_id' => 'required|exists:users,id',
            'schedule_id' => 'required|exists:schedules,id',
        ];

        $validatedData = $request->validate($rules);

        $scheUser = Schedule_User::findOrFail($id);

        $scheUser->user_id = $validatedData['user_id'];
        $scheUser->schedule_id = $validatedData['schedule_id'];

        $scheUser->save();

        return response()->json(['message' => 'Schedule user updated successfully'], 200);
    } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
        return response()->json(['message' => 'Schedule user not found'], 404);
    } catch (\Exception $e) {
        return response()->json(['message' => 'Error updating schedule user: ' . $e->getMessage()], 500);
    }
}


    public function store(Request $request)
    {
        try{
            $rules = [
                'user_id' => 'required|exists:users,id',
                'schedule_id' => 'required|exists:schedules,id',
            ];

            $data = $request->validate($rules);
            $shift = Schedule_User::create($data);
            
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
