<?php

use Illuminate\Support\Facades\Artisan;

Artisan::command('servicedesk:about', function () { $this->info('ServiceDesk 360 is ready for configuration.'); });
