import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { User } from './user.types.js';

/** Users "database": a JSON array of users stored in a file. */
@Injectable()
export class UserRepository {
  private readonly filePath: string;

  constructor(config: ConfigService) {
    this.filePath = resolve(
      config.get<string>('USERS_DB_PATH', 'data/users.json'),
    );
  }

  async findAll(): Promise<User[]> {
    const raw = await readFile(this.filePath, 'utf8');
    return JSON.parse(raw) as User[];
  }

  async findById(id: string): Promise<User | undefined> {
    const users = await this.findAll();
    return users.find((u) => u.id === id);
  }

  async findByEmail(email: string): Promise<User | undefined> {
    const normalized = email.trim().toLowerCase();
    const users = await this.findAll();
    return users.find((u) => u.email.toLowerCase() === normalized);
  }
}
