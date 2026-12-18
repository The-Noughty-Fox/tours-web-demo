import { Injectable, OnModuleInit } from '@nestjs/common';

@Injectable()
export class AppService implements OnModuleInit {
  constructor() {}

  async onModuleInit() {
    console.log('AppService has been initialized, key loaded.');
  }
}
