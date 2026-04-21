<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class Project extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'projects';
    protected $fillable = [
        'project_name',
        'project_description',
        'deadline',
        'point',
        'status',
        'author_id',
    ];

    public function meetings()
    {
        return $this->hasMany(Meeting::class, 'project_meeting');
    }

    public function project_user()
    {
        return $this->hasMany(Project::class, 'project_id');
    }
}
