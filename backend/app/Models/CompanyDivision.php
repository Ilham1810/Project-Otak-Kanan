<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class CompanyDivision extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'divisions';

    protected $fillable = [
        'branch_id',
        'division_name',
    ];

    public function branch()
    {
        return $this->belongsTo(CompanyBranch::class, 'branch_id');
    }
}
