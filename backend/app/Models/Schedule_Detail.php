<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class Schedule_Detail extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'schedule_details';
    protected $fillable = [
        'schedule_id',
        'status_id',
        'date',
    ];

    public function schedule_sdetail()
    {
        return $this->belongsTo(Schedule::class, 'schedule_id');
    }
    public function schedule_status()
    {
        return $this->belongsTo(Shift::class,'status_id');
    }
    public function getStatusNameAttribute()
{
    return $this->schedule_status->name ?? 'Unknown';
}
}
