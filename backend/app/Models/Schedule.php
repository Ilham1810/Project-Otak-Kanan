<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class Schedule extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'schedules';
    protected $fillable = [
        'name',
        'effective_date',
    ];

    public function Schedule_sdetail()
    {
        return $this->hasMany(Schedule_Detail::class, 'schedule_id');
    }
}