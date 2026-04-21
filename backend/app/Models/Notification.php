<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class Notification extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'notifs';
    protected $fillable = [
        'type',
        'message',
    ];

    public function notif()
    {
        return $this->hasMany(Notification_User::class, 'notif_id');
    }
}
