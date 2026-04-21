<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class CompanyPosition extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'positions';

    protected $fillable = [
        'branch_id',
        'position_name',
    ];

    public function branch()
    {
        return $this->belongsTo(CompanyBranch::class, 'branch_id');
    }
}
