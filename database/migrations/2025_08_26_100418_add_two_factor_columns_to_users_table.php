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
    Schema::create('incidents', function (Blueprint $table) {
        // Primary ID
        $table->id();
        
        // Who reported it (links to users table)
        $table->foreignId('user_id')->constrained()->onDelete('cascade');
        
        // Who is assigned to handle it (optional, admin assigns)
        $table->foreignId('assigned_to')->nullable()->constrained('users')->onDelete('set null');
        
        // Basic incident info
        $table->string('title');
        $table->text('description');
        
        // Category: Fire, Security, Equipment, etc.
        $table->string('category');
        
        // Where it happened
        $table->string('location');
        
        // Priority level
        $table->enum('priority', ['low', 'medium', 'high'])->default('medium');
        
        // Current status
        $table->enum('status', ['pending', 'in_progress', 'resolved'])->default('pending');
        
        // Optional photo
        $table->string('photo_path')->nullable();
        
        // When it was resolved
        $table->timestamp('resolved_at')->nullable();
        
        // Created and updated timestamps
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'two_factor_secret',
                'two_factor_recovery_codes',
                'two_factor_confirmed_at',
            ]);
        });
    }
};
