<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('meetings', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('description')->nullable();
            $table->date('date');
            $table->unsignedBigInteger('project_meeting')->nullable();
            $table->string('type')->default('Online');
            $table->string('url')->nullable();
            $table->string('place')->nullable();
            $table->timestamps();

            $table->foreign('project_meeting')->references('id')->on('projects')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('meetings', function (Blueprint $table) {
            $table->dropForeign(['project_meeting']);
        });

        Schema::dropIfExists('meetings');
    }
};
