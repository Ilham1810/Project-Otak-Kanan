<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class UserController extends Controller
{
    public function index()
    {
        $users = User::all();
        return response()->json($users);
    }

    public function count()
    {
        $userCount = User::count();
        return response()->json(['count' => $userCount]);
    }

    public function destroy($id)
    {
        try {
            $user = User::findOrFail($id);
            Log::info('Deleting user with ID: ' . $id); // Log user ID
            $user->delete();
            return response()->json(['message' => 'User deleted successfully'], 200);
        } catch (ModelNotFoundException $e) {
            Log::error('User not found: ' . $e->getMessage());
            return response()->json(['message' => 'User not found'], 404);
        } catch (\Exception $e) {
            Log::error('Error deleting user: ' . $e->getMessage());
            return response()->json(['message' => 'Error deleting user'], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $user = User::findOrFail($id);

            $data = $request->validate([
                'name' => 'required|string',
                'role' => 'required|in:super_admin,admin,client',
                'email' => 'required|email',
                'password' => 'nullable|string',
                'full_name' => 'required|string',
                'birth_date' => 'required|date',
                'join_date' => 'required|date',
                'points' => 'required|integer',
                'gender' => 'required|in:man,woman',
                'phone' => 'required|string',
                'religion' => 'required|string',
            ]);

            if (isset($data['password'])) {
                $data['password'] = Hash::make($data['password']);
            }

            $user->update($data);

            return response()->json(['message' => 'User updated successfully'], 200);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->errors()], 422);
        } catch (ModelNotFoundException $e) {
            return response()->json(['message' => 'User not found'], 404);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error updating user: ' . $e->getMessage()], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            $data = $request->validate([
                'name' => 'required|string',
                'role' => 'required|in:super_admin,admin,client',
                'email' => 'required|email|unique:users',
                'password' => 'required|string',
                'full_name' => 'required|string',
                'birth_date' => 'required|date',
                'join_date' => 'required|date',
                'points' => 'required|integer',
                'gender' => 'required|in:man,woman',
                'phone' => 'required|string',
                'religion' => 'required|string',
            ]);

            $data['password'] = Hash::make($data['password']);

            $user = User::create($data);
            return response()->json($user, 201);
        } catch (ValidationException $e) {
            return response()->json(['errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error creating user: ' . $e->getMessage()], 500);
        }
    }
}
