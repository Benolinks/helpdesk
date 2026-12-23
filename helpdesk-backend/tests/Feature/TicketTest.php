<?php

use App\Models\Ticket;
use App\Models\User;

test('authenticated users can create an open ticket', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->postJson('/api/tickets', [
        'title' => 'Cannot access the support dashboard',
        'category' => 'Technical',
        'priority' => 'High',
        'description' => 'The support dashboard returns an error after login.',
    ]);

    $response->assertCreated()
        ->assertJsonPath('status', 'Open')
        ->assertJsonPath('createdByRole', 'user')
        ->assertJsonPath('title', 'Cannot access the support dashboard');

    $this->assertDatabaseHas('tickets', [
        'user_id' => $user->id,
        'title' => 'Cannot access the support dashboard',
        'status' => 'Open',
    ]);
});

test('users with an unsupported role cannot create tickets', function () {
    $user = User::factory()->create();
    $user->role = 'support';
    $user->save();

    $this->actingAs($user)->postJson('/api/tickets', [
        'title' => 'Cannot access the support dashboard',
        'category' => 'Technical',
        'priority' => 'High',
        'description' => 'The support dashboard returns an error after login.',
    ])->assertForbidden();
});

test('users only see their own tickets', function () {
    $user = User::factory()->create();
    $otherUser = User::factory()->create();

    foreach ([$user, $otherUser] as $owner) {
        Ticket::create([
            'user_id' => $owner->id,
            'created_by_role' => 'user',
            'title' => 'Dashboard access issue',
            'category' => 'Technical',
            'status' => 'Open',
            'priority' => 'Medium',
            'description' => 'The dashboard does not load for this account.',
        ]);
    }

    $response = $this->actingAs($user)->getJson('/api/tickets');

    $response->assertOk()
        ->assertJsonCount(1)
        ->assertJsonPath('0.title', 'Dashboard access issue');
});
