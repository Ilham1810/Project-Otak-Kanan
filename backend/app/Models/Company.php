<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;

class Company extends Model
{
    use HasFactory, Notifiable;

    protected $table = 'companies';

    protected $fillable = [
        'company_name',
    ];

    public function branches()
    {
        return $this->hasMany(CompanyBranch::class, 'company_id');
    }
}
