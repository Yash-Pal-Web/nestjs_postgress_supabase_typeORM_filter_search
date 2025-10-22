import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';
// >nest g pipe common/pipes/uppercase
@Injectable()
export class UppercasePipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if(typeof value === 'string')
    {
      return value.toUpperCase();
    }
    return value;
  }
}
