<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class Shift_Request extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'shift_requests';
    protected $fillable = [
        'approval',
        'user_id',
        'shift_id',
        'reason',
        'is_temporary',
        'start_date',
        'end_date',
    ];

    public function shift()
    {
        return $this->belongsTo(Shift::class, 'shift_id');
    }
}