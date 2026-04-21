<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class Meeting extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'meetings';
    protected $fillable = [
        'title',
        'description',
        'date',
        'project_meeting',
        'type',
        'url',
        'place',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_meeting');
    }
    public function participants()
    {
        return $this->hasMany(Meeting_Participant::class, 'meeting_id');
    }
}
