<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class CompanyBranch extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'company_branches';

    protected $fillable = [
        'company_id',
        'branch_name',
    ];

    public function company()
    {
        return $this->belongsTo(Company::class, 'company_id');
    }

    public function positions()
    {
        return $this->hasMany(CompanyPosition::class, 'branch_id');
    }

    public function divisions()
    {
        return $this->hasMany(CompanyDivision::class, 'branch_id');
    }
}
