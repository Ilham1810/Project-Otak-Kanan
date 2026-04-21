<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class Project_User extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'project_user';
    protected $fillable = [
        'project_id',
        'user_id',
    ];

    public function project_project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }
    public function project_user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
