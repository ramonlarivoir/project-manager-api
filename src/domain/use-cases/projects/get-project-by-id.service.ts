import { Injectable } from '@nestjs/common';
import { ProjectsRepositoryService } from 'src/infrastructure/database/repositories/projects.repository.service';
import { UsersRepositoryService } from 'src/infrastructure/database/repositories/users.repository.service';
import { BaseUseCase } from '../base-use-case';
import { IProject } from 'src/domain/interfaces/project.interface';

@Injectable()
export class GetProjectByIdService implements BaseUseCase {
  constructor(
    private readonly projectsRepository: ProjectsRepositoryService,
    private readonly usersRepository: UsersRepositoryService,
  ) {}

  async execute(payload: {
    userId: number;
    projectId: number;
  }): Promise<IProject> {
    const userData = await this.usersRepository.findById(payload.userId);

    const project = await this.projectsRepository.findById(
      userData.id,
      payload.projectId,
    );

    if (!project) {
      throw new Error('Erro ao buscar projeto');
    }

    return project;
  }
}
