<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('sectors', function (Blueprint $table) {
            $table->string('slug')->nullable()->unique()->after('name');
        });

        DB::table('sectors')->get()->each(function ($sector) {
            DB::table('sectors')
                ->where('id', $sector->id)
                ->update(['slug' => Str::slug($sector->name)]);
        });

        Schema::table('cvs', function (Blueprint $table) {
            $table->longText('letter_data')->nullable()->after('data');
        });

        Schema::create('job_postings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('sector_id')->nullable()->constrained()->nullOnDelete();
            $table->string('company');
            $table->string('role');
            $table->string('url')->nullable();
            $table->longText('body');
            $table->date('captured_at')->nullable();
            $table->timestamps();
        });

        Schema::create('cv_job_posting', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cv_id')->constrained()->cascadeOnDelete();
            $table->foreignId('job_posting_id')->constrained()->cascadeOnDelete();
            $table->string('status')->default('draft');
            $table->timestamp('sent_at')->nullable();
            $table->timestamps();
            $table->unique(['cv_id', 'job_posting_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cv_job_posting');
        Schema::dropIfExists('job_postings');

        Schema::table('cvs', function (Blueprint $table) {
            $table->dropColumn('letter_data');
        });

        Schema::table('sectors', function (Blueprint $table) {
            $table->dropUnique(['slug']);
            $table->dropColumn('slug');
        });
    }
};
