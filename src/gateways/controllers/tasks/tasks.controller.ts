/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Req,
  UnprocessableEntityException,
} from '@nestjs/common';
import { CreateTaskService } from 'src/domain/use-cases/tasks/create-task.service';
import { GetAllTasksService } from 'src/domain/use-cases/tasks/get-all-tasks.service';
import { GetTaskByIdService } from 'src/domain/use-cases/tasks/get-task-by-id.service';
import { CreateTaskDto } from './dtos/create-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(
    private readonly getAllTasksUseCase: GetAllTasksService,
    private readonly getTaskByIdUseCase: GetTaskByIdService,
    private readonly createTaskUseCase: CreateTaskService,
  ) {}

  @Get()
  findAll(@Req() request) {
    console.log('Processando requisição em Tasks');

    try {
      const loggedUser = request.user;

      return this.getAllTasksUseCase.execute({ userId: loggedUser.sub });
    } catch (error) {
      throw new NotFoundException(error);
    }
  }

  @Get(':id')
  findById(@Req() request, @Param('id') taskId: number) {
    console.log('Processando GET em Tasks - get_task_by_id');

    try {
      const loggedUser = request.user;

      return this.getTaskByIdUseCase.execute({
        userId: loggedUser.sub,
        taskId: taskId,
      });
    } catch (error) {
      throw new NotFoundException(error);
    }
  }

  @Post()
  create(@Req() request, @Body() createTaskDto: CreateTaskDto) {
    console.log('Processando POST em Tasks - create_task');

    try {
      const loggedUser = request.user;

      return this.createTaskUseCase.execute({
        task: createTaskDto,
        userId: loggedUser.sub,
        projectId: createTaskDto.projectId,
      });
    } catch (error) {
      throw new UnprocessableEntityException(error);
    }
  }
}
