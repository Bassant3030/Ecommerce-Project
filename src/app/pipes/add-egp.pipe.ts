import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'addEGP'
})
export class AddEGPSkipTestsPipe implements PipeTransform {

  transform(value: number | undefined) {
    return `${value} EGP`;
  }

}
