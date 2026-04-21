<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class Meeting_Participant extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'meeting_participant';
    protected $fillable = [
        'meeting_id',
        'user_id',
    ];

    public function meetings()
    {
        return $this->belongsTo(Meeting::class, 'meeting_id');
    }
    public function participants()
    {
        return $this->belongsTo(User::class, 'user_id');
    }


    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
