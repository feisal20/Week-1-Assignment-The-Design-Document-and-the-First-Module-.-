import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateCommunityDto } from './dto/create-community.dto';
import { Community } from './community.model';

@Injectable()
export class CommunitiesService {
  // Week 1 storage: data is intentionally lost when the server restarts.
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search?.trim()) {
      return [...this.communities];
    }

    const term = search.trim().toLowerCase();
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(term),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);

    if (!community) {
      throw new NotFoundException(`Community with ID "${id}" was not found`);
    }

    return community;
  }

  create(createCommunityDto: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: createCommunityDto.name.trim(),
      description: createCommunityDto.description.trim(),
      type: createCommunityDto.type.trim(),
      createdAt: new Date(),
    };

    this.communities.push(community);
    return community;
  }
}
