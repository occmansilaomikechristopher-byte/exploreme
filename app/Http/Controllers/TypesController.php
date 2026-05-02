<?php

namespace App\Http\Controllers;

use App\Models\types;
use Illuminate\Http\Request;
use Nette\Utils\Type;

class TypesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response() -> json(Types::latest()->get(),200);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
         $validated =$request ->validate([
            'name' =>['required','string','mxa:255'],
            'description' =>['required','string','max:255'],

        ]);
        $types = Types::created($validated);
       
        return response()->json($types,201);
    }

    /**
     * Display the specified resource.
     */
    public function show(types $types)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(types $types)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, types $types)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(types $types)
    {
        //
    }
}
