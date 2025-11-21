<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ApiController extends Controller
{
    //add new employee
    public function addEmployee(Request $request){

        $validator = $this->checkValidation($request);

        // If validation fails, return 422 with errors
        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        $employee = Employee::create($request->all());

        // Return success response
        return response()->json([
            'message' => 'Employee added successfully!',
            'employee' => $employee
        ], 201);
    }

    //get employee data
    public function getEmployeedata(){
        $employeeData = Employee::get();

        return response()->json([
            "status" => "success",
            "employee" => $employeeData
        ]);
    }

    public function removeEmployee($id){
        logger($id);

        Employee::where("id",$id)->delete();

        return response()->json([
            "status" => "success",
            "message" => "Employee removed successfully!"
        ]);
    }

    public function editData($id){
        $employee = Employee::find($id);

        if (!$employee) {
            return response()->json(['message' => 'Employee not found'], 404);
        }

        return response()->json(['employee' => $employee]);
    }

    public function updateData(Request $request,$id){
        $validator = $this->checkValidation($request);

        // If validation fails, return 422 with errors
        if($validator->fails()){
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        Employee::where('id',$id)->update([
            'name' => $request->name,
            'email' => $request->email,
            'position' => $request->position,
            'salary' => $request->salary
        ]);

        return response()->json([
            'message' => 'Employee updated successfully',
    ], 200);
    }

    //check validation
    private function checkValidation($request, $id = null){
        return Validator::make($request->all(), [
        'name' => 'required|string|max:255',
        'email' => 'required|email',
        'position' => 'required|string|max:255',
        'salary' => 'required|numeric'
        ]);
    }
}
