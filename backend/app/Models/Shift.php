<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class Shift extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'shifts';
    protected $fillable = [
        'name',
        'start_hour',
        'end_hour',
    ];

    public function srequests()
    {
        return $this->hasMany(Shift_Request::class, 'shift_id');
    }
}
