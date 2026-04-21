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
        Schema::create('notif_user', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('notif_id');
            $table->unsignedBigInteger('user_id');
            $table->timestamps();

            // Set foreign key constraints
            $table->foreign('notif_id')->references('id')->on('notifs')->onDelete('cascade');
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('notif_user', function (Blueprint $table) {
            $table->dropForeign(['notif_id']);
            $table->dropForeign(['user_id']);
        });

        Schema::dropIfExists('notif_user');
    }
};
