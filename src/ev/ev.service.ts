import { Injectable } from '@nestjs/common';
import { ConfigService} from '@nestjs/config'
// nest g service ev
@Injectable()
export class EvService {
  constructor(private configureService:ConfigService){}
   getDbUrl(){
    return this.configureService.get<string>('DATABASE_URl')
   }
}
