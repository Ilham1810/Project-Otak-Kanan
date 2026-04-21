<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Notification;
use App\Models\Notification_User;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class NotificationController extends Controller
{
    public function index()
    {
        $notifications = Notification::with('notif.user')->get();
        return response()->json($notifications);
    }

    public function destroy($id)
    {
        try {
            $notification = Notification::findOrFail($id);
            Log::info('Deleting notification with ID: ' . $id);
            $notification->delete();
            return response()->json(['message' => 'notification deleted successfully'], 200);
        } catch (\Exception $e) {
            // Log the exception message
            Log::error('Error deleting notification: ' . $e->getMessage());
            return response()->json(['message' => 'Error deleting notification'], 500);
        }
    }
    
    public function store(Request $request)
    {
        try {
            // Define validation rules
            $rules = [
                'type' => 'nullable|string|max:50|in:announcement,notification',
                'message' => 'required|string',
                'member_id' => 'nullable|string',
            ];

            // Validate the request data
            $data = $request->validate($rules);

            // Create the notification
            $notification = Notification::create($data);

            Log::info("Notif created");

            foreach(explode(',', $data['member_id']) as $id){
                Log::info("Inserting $id");
                Notification_User::create([
                    'notif_id' => $notification->id,
                    'user_id' => $id
                ]);
            }
    
            Log::info("Success All");
            
            // Return a response with the created notification
            return response()->json($notification, 201);
        } catch (ValidationException $ex) {
            Log::error($ex->getMessage());
            return response()->json(['errors' => $ex->errors()], 400);
        } catch (\Exception $e) {
            Log::error('Error creating notif: ' . $e->getMessage());
            return response()->json(['message' => 'Error creating notif: ' . $e->getMessage()], 500);
        }
        
    }
}
