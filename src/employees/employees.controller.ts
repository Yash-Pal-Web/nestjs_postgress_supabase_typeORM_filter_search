import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query, UseGuards } from '@nestjs/common';

import { Employee } from './employees.entity';
import { EmployeesService } from './employees.service';
import { SupabaseAuthGuard } from 'src/auth/supabase-auth/supabase-auth.guard';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeeService: EmployeesService){}

   @Post()
     async createEmployee(@Body() body:Partial<Employee>): Promise<Employee>{
        return this.employeeService.create(body)
     }
     @UseGuards(SupabaseAuthGuard)
     @Get()
     async findAll(): Promise<Employee[]>{
        return this.employeeService.findAll();
     }
     @Get('search')
     async searchEmployee(
       @Query('name') name?: string,
       @Query('department') department?: string
          ): Promise<Employee[]> {
      console.log('Search filters:', { name, department });
      const result = await this.employeeService.search({ name, department });
      console.log('Search result:', result);
      return result;
}


     @Get(':id')
     async findOne(@Param('id') id:number): Promise<Employee>{
        return  this.employeeService.findOne(id);
     }
     @Put(':id')
     async updateEmployee(@Param('id') id: number, @Body() body: Partial<Employee>): Promise<Employee>{
         return this.employeeService.update(id, body);
     }
    
    @Delete(':id')
    async deleteEmployee(@Param('id') id: number): Promise<{ message: string }> {
    return this.employeeService.delete(id);
     }


}
