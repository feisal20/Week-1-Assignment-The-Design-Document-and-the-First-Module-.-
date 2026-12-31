import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(() => {
    service = new CommunitiesService();
  });

  it('creates and returns a community with generated fields', () => {
    const created = service.create({
      name: 'Dagahaley Youth',
      description: 'A youth community',
      type: 'youth',
    });

    expect(created.id).toBeDefined();
    expect(created.name).toBe('Dagahaley Youth');
    expect(created.createdAt).toBeInstanceOf(Date);
  });

  it('returns all communities', () => {
    service.create({ name: 'Readers', description: 'Book group', type: 'social' });
    service.create({ name: 'Sports', description: 'Sports group', type: 'sports' });

    expect(service.findAll()).toHaveLength(2);
  });

  it('filters by community name without case sensitivity', () => {
    service.create({ name: 'Dagahaley Youth', description: 'Youth group', type: 'youth' });
    service.create({ name: 'Book Readers', description: 'Reading group', type: 'social' });

    expect(service.findAll('DAG')).toHaveLength(1);
    expect(service.findAll('DAG')[0].name).toBe('Dagahaley Youth');
  });

  it('throws NotFoundException when an ID does not exist', () => {
    expect(() => service.findOne('missing-id')).toThrow(NotFoundException);
  });
});
