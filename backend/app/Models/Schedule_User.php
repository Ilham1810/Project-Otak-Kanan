<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class Schedule_User extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'schedule_users';
    protected $fillable = [
        'schedule_id',
        'user_id',
    ];

    public function schedule()
    {
        return $this->belongsTo(Schedule::class, 'schedule_id');
    }
    public function schedule_user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
