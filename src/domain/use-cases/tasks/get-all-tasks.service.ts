import { Injectable } from '@nestjs/common';
import { TasksRepositoryService } from 'src/infrastructure/database/repositories/tasks.repository.service';
import { UsersRepositoryService } from 'src/infrastructure/database/repositories/users.repository.service';
import { BaseUseCase } from '../base-use-case';
import { ITask } from 'src/domain/interfaces/task.interface';

@Injectable()
export class GetAllTasksService implements BaseUseCase {
  constructor(
    private readonly tasksRepository: TasksRepositoryService,
    private readonly usersRepository: UsersRepositoryService,
  ) {}

  async execute(payload: { userId: number }): Promise<ITask[]> {
    const userData = await this.usersRepository.findById(payload.userId);

    const tasks = await this.tasksRepository.findAll(userData.id);

    if (!tasks) {
      throw new Error('Erro ao listar tarefas');
    }

    return tasks;
  }
}
